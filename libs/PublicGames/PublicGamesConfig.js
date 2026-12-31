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
      // Shown above the head while Diablo is up and after a while in the Throne of Destruction, one of them each time.
      headMsg: [
        "Thanks for joining! More games in channel: op D2Masters",
        "More games in channel: op D2Masters",
        "More games: d2masters.com"
      ],
      // Shown above the head once when the last boss is dead, "" says nothing.
      endMsg: "Next game number will be in channel: op D2Masters",
      gamesFile: "public-games/games.txt" // read by d2-public-games-reader, "" writes nothing
    },
    // Only what differs, for example: "My-Leader": { randomGameNumber: false, headMsg: ["Hi!"] }
    profiles: {
    }
  };
})(module);
