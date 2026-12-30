/**
 *  @filename    PublicGames.js
 *  @desc        What D2BotPublicLead.dbj adds to Kolbot's own leader: random game numbers, messages above the head,
 *               the channel op D2Masters and one line per public game for d2-public-games-reader.
 *               Games with a password are never written to the file and get no messages.
 *
 */
(function (module, require) {
  const PublicGamesConfig = require("./PublicGamesConfig");
  const NAME_LENGTH = 15; // Battle.net's limit
  const cfg = {};
  Object.assign(cfg, PublicGamesConfig.defaults, PublicGamesConfig.profiles[me.profile] || {});

  const recent = [];
  let written = "";
  let nextMsgAt = 0;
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

  /** Call about once a second while in the game. "!" shows the text above the head, for everybody nearby. */
  const overhead = function () {
    if (!cfg.headMsg.length || me.gamepassword || me.dead || getTickCount() < nextMsgAt) return;
    nextMsgAt = getTickCount() + cfg.headMsgSeconds * 1000 + rand(0, 1500);
    let i = rand(0, cfg.headMsg.length - 1);
    if (i === lastMsg) i = (i + 1) % cfg.headMsg.length;
    lastMsg = i;
    say("!" + cfg.headMsg[i]);
  };

  module.exports = {
    install: install,
    record: record,
    overhead: overhead
  };
})(module, require);
