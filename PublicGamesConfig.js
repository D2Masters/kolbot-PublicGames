/**
*  @filename    PublicGamesConfig.js
*  @desc        Settings for D2BotPublicLead.dbj. Edit this file, not the entry script.
*
*/

(function (module) {
  /**
   * Overrides for libs/starter/StarterConfig.js while hosting public games.
   * libs/starter/AdvancedConfig.js still wins for a single profile.
   */
  const StarterConfig = {
    MinGameTime: 120, // Minimum game length in seconds
    FTJDelay: 10, // Seconds to wait after failing to create a game
    JoinChannel: "op D2Masters", // Channel to join and announce in. Can be an array of channels
    AnnounceGames: true, // Say the next game name in the channel
  };

  const HeadMsgInterval = 60; // Seconds between overhead messages in game. 0 = disable

  /** Overhead messages for profiles without their own headMsg list. */
  const HeadMsg = [
    "Hello everyone!",
    "Thanks for joining my game!",
    "Welcome to D2Masters. More games on channel: op D2Masters",
    "DISCORD: http://discord.link/d2m Join our community!",
    "www.D2Masters.com",
  ];

  /**
   * One entry per hosting profile. The key is the D2Bot# profile name (window title).
   *
   *  gameName - game name prefix, 1 to 14 characters. The run number is added to it.
   *             It replaces the game name set in D2Bot#.
   *  headMsg  - optional, overhead messages for this profile. [] = none
   *
   * Realm, ladder, classic/expansion, hardcore and difficulty are read from the running game,
   * so they are not set here. Pick the difficulty in D2Bot#.
   */
  const PublicGames = {
    "oooARHooo": { gameName: "DiaBaal-" },
    "q_p": { gameName: "DIA-BAAL-" },
    "EUSCL-DBH-Sorc": { gameName: "Chaos-" },
    "ESCL-DBH-Sorc": { gameName: "ARH-DiaBaal-" },
    "EUSCL-W-010": { gameName: "DiaBaal-" },
    "EUSCL-DBH-Pal": { gameName: "DiaBaal-" },
    "EUSCL-DB-NM": { gameName: "DiaBaal-NM-" },
    "EUSCL-DB-N": { gameName: "DiaBaal-Norm-" },
    "ESCL-DBH-Pal": { gameName: "DiaBaal-" },
    "EUSCL-DH-AMA": { gameName: "Chaos-" },
  };

  module.exports = {
    StarterConfig: StarterConfig,
    HeadMsgInterval: HeadMsgInterval,
    HeadMsg: HeadMsg,
    PublicGames: PublicGames,
  };
})(module);
