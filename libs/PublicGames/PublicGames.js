/**
 *  @filename    PublicGames.js
 *  @desc        What D2BotPublicLead.dbj adds to Kolbot's own leader: random game numbers, the channel op D2Masters,
 *               messages above the head at the star, in the throne room and before the game ends, and one line per public game for
 *               d2-public-games-reader. Games with a password are never written to the file and get no messages.
 *
 */
(function (module, require) {
  const PublicGamesConfig = require("./PublicGamesConfig");
  const NAME_LENGTH = 15; // Battle.net's limit
  const cfg = {};
  Object.assign(cfg, PublicGamesConfig.defaults, PublicGamesConfig.profiles[me.profile] || {});

  const recent = [];
  let written = "";
  let spokenIn = "";
  let spoken = {};
  let lastMsg = -1;

  /** A number that was not used in the last games, because a name stays taken for a while. */
  const randomName = function (prefix) {
    const top = Math.min(cfg.highestNumber, Math.pow(10, NAME_LENGTH - prefix.length) - 1);
    if (top < 1) return prefix.substring(0, NAME_LENGTH);
    let number = rand(1, top);
    for (let i = 0; i < 50 && recent.indexOf(number) > -1; i++) {
      number = rand(1, top);
    }
    recent.push(number);
    if (recent.length > 30) recent.shift();
    return prefix + number;
  };

  const realmName = function () {
    const realm = String(me.realm).toLowerCase();
    return realm === "useast" ? "east" : realm === "uswest" ? "west" : realm;
  };

  /** Call once before the first game. */
  const install = function () {
    if (cfg.channel) {
      Starter.Config.JoinChannel = cfg.channel;
      Starter.Config.AnnounceGames = cfg.announceGames;
    }
    if (!cfg.randomGameNumber) return;

    const createGame = ControlAction.createGame;
    ControlAction.createGame = function (name, pass, diff, wait) {
      const prefix = Starter.gameInfo.gameName;
      // Mule, torch and hand-over games bring their own names and keep them.
      const own = !!prefix && prefix !== "?" && name === prefix + Starter.gameCount;
      return createGame.call(ControlAction, own ? randomName(prefix) : name, pass, diff, wait);
    };
  };

  /** Call once per game, when the character is in it: a game that could not be created is never listed. */
  const record = function () {
    if (!cfg.gamesFile || !me.gamename || me.gamename === written) return;
    written = me.gamename;
    if (me.gamepassword) return;
    const parts = me.gamename.match(/^(.*?)(\d*)$/);
    // Battle.net changes capitals (HellChaos-91 becomes Hellchaos-91), and the site keeps one game per spelling.
    const prefix = String(Starter.gameInfo.gameName);
    if (prefix.toLowerCase() === parts[1].toLowerCase()) parts[1] = prefix;
    FileTools.appendText(cfg.gamesFile, [
      parts[1], parts[2], Date.now(), !!me.ladder, realmName(), me.gametype === 1, me.playertype ? "hc" : "sc",
      ["norm", "nm", "hell"][me.diff]
    ].join("||") + "\n");
  };

  // Overhead text fades after a few seconds, so it waits until there is somebody to read it.
  const STAR = { x: 7791, y: 5293, range: 30 };
  const THRONE = { x: 15095, y: 5029, range: 30 };
  const THRONE_WAIT = 45000; // the others come through the portal and stand by during the waves
  let throneSince = 0;
  let baalSeen = false;

  const near = (place) => Math.abs(me.x - place.x) <= place.range && Math.abs(me.y - place.y) <= place.range;
  const isDead = unit => unit.mode === sdk.monsters.mode.Death || unit.mode === sdk.monsters.mode.Dead;
  const anyMessage = function () {
    let i = rand(0, cfg.headMsg.length - 1);
    if (i === lastMsg) i = (i + 1) % cfg.headMsg.length;
    lastMsg = i;
    return cfg.headMsg[i];
  };

  /** Which message is due now: "chaos", "throne", "end" or "". */
  const due = function () {
    // A game whose name has no "baal" in it ends with Diablo, the others with Baal.
    const endsWithBaal = /baal/i.test(String(Starter.gameInfo.gameName));
    if (me.area === sdk.areas.ChaosSanctuary) {
      const diablo = getUnit(sdk.unittype.Monster, sdk.monsters.Diablo);
      if (!diablo) return "";
      if (!isDead(diablo)) return near(STAR) ? "chaos" : "";
      return endsWithBaal ? "" : "end";
    }
    if (me.area === sdk.areas.ThroneofDestruction && near(THRONE)) {
      throneSince = throneSince || getTickCount();
      return getTickCount() - throneSince >= THRONE_WAIT ? "throne" : "";
    }
    if (me.area === sdk.areas.WorldstoneChamber) {
      const baal = getUnit(sdk.unittype.Monster, sdk.monsters.Baal);
      if (baal && !isDead(baal)) baalSeen = true;
      else if (baalSeen) return "end";
    }
    return "";
  };

  /**
   * Call about once a second while in the game. "!" shows the text above the head, for everybody nearby.
   * One message per place and game: repeated messages count as spam and can cost the account.
   */
  const overhead = function () {
    if (me.gamepassword || me.dead) return;
    if (spokenIn !== me.gamename) {
      spokenIn = me.gamename;
      spoken = {};
      throneSince = 0;
      baalSeen = false;
    }
    const place = due();
    if (!place || spoken[place]) return;
    // The goodbye points to the channel, where the next game is only said when announceGames is on.
    const text = place === "end"
      ? (cfg.channel && cfg.announceGames ? cfg.endMsg : "")
      : (cfg.headMsg.length ? anyMessage() : "");
    spoken[place] = true;
    if (!text) return;
    say("!" + text);
    console.log("PublicGames: overhead text (" + place + ") in " + me.gamename);
  };

  module.exports = {
    install: install,
    record: record,
    overhead: overhead
  };
})(module, require);
