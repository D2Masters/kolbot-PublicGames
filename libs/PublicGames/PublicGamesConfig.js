/**
 *  @filename    PublicGamesConfig.js
 *  @desc        Settings of D2BotPublicLead.dbj. The game name prefix, the password and the difficulty come from the
 *               D2Bot# profile, everything else about the game is read from the game itself.
 *
 */
(function (module) {
  module.exports = {
    // Used by every profile that has no own entry below.
    defaults: {
      randomGameNumber: true, // DiaBaal-417, then DiaBaal-52, instead of counting up
      highestNumber: 999,
      channel: "op D2Masters", // joined between games, "" to stay out of it
      announceGames: true, // says the next game in that channel
      headMsgSeconds: 4, // pause between two messages above the head
      headMsg: [
        "Hello everyone!",
        "Thanks for joining my game!",
        "Let's smash them!",
        "Join channel: op D2Masters for more games.",
        "================ d2masters.com ================",
        "================ More games on channel: op D2Masters ================"
      ],
      gamesFile: "public-games/games.txt" // read by d2-public-games-reader, "" writes nothing
    },
    // Only what differs, for example: "My-Leader": { randomGameNumber: false, headMsg: ["Hi!"] }
    profiles: {
    }
  };
})(module);
