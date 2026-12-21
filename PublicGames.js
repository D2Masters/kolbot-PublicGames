/**
*  @filename    PublicGames.js
*  @desc        Helpers for D2BotPublicLead.dbj: game naming and the public games list
*
*/

(function (module) {
  const MAX_NAME_LENGTH = 15; // Battle.net game name limit
  const DIFFICULTIES = ["norm", "nm", "hell"];

  /**
   * @param {{ gameName?: string } | undefined} game - PublicGames entry for the profile
   * @returns {string} what is wrong with the entry, or "" if it can be used
   */
  const validate = function (game) {
    if (!game) return "no entry in PublicGamesConfig.js";
    if (typeof game.gameName !== "string" || !game.gameName) return "gameName is missing";
    if (game.gameName.length >= MAX_NAME_LENGTH) return "gameName is longer than 14 characters";
    return "";
  };

  /**
   * Highest run number that still fits in the game name.
   * @param {string} prefix
   * @param {number} resetCount - configured ResetCount, 0 = no limit
   * @returns {number}
   */
  const maxGameCount = function (prefix, resetCount) {
    const fits = Math.pow(10, MAX_NAME_LENGTH - prefix.length) - 1;
    return resetCount ? Math.min(resetCount, fits) : fits;
  };

  /**
   * The client can change the letter case of a game name, so case is ignored.
   * @param {string} current - me.gamename
   * @param {string} prefix
   * @param {number} number
   * @returns {boolean}
   */
  const isHostedGame = function (current, prefix, number) {
    return String(current).toLowerCase() === (prefix + number).toLowerCase();
  };

  /**
   * Line format read by d2-public-games-reader:
   * prefix||number||created||ladder||realm||expansion||mode||difficulty
   * @param {string} prefix
   * @param {number} number
   * @param {{ ladder: number | boolean, realm: string, classic: boolean, hardcore: boolean, diff: number }} game - `me`
   * @returns {string}
   */
  const formatGame = function (prefix, number, game) {
    return [
      prefix,
      number,
      Date.now(),
      !!game.ladder,
      String(game.realm).toLowerCase().replace(/^us/, ""), // USEast -> east
      !game.classic,
      game.hardcore ? "hc" : "sc",
      DIFFICULTIES[game.diff],
    ].join("||");
  };

  module.exports = {
    validate: validate,
    maxGameCount: maxGameCount,
    isHostedGame: isHostedGame,
    formatGame: formatGame,
  };
})(module);
