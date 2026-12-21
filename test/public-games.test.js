// Run with: node --test
const test = require("node:test");
const assert = require("node:assert");
const PublicGames = require("../PublicGames");
const Config = require("../PublicGamesConfig");

const me = { ladder: 1, realm: "USEast", classic: false, hardcore: false, diff: 2 };
const fields = (game) => PublicGames.formatGame("Chaos-", 7, Object.assign({}, me, game)).split("||");

test("every configured profile is usable", () => {
  for (const [profile, game] of Object.entries(Config.PublicGames)) {
    assert.strictEqual(PublicGames.validate(game), "", profile);
  }
});

test("bad entries are explained", () => {
  assert.match(PublicGames.validate(undefined), /no entry/);
  assert.match(PublicGames.validate({}), /missing/);
  assert.match(PublicGames.validate({ gameName: "123456789012345" }), /longer/);
});

test("run numbers never push the name past 15 characters", () => {
  assert.strictEqual(PublicGames.maxGameCount("DiaBaal-", 999), 999);
  assert.strictEqual(PublicGames.maxGameCount("DiaBaal-Norm-", 999), 99);
  assert.strictEqual(PublicGames.maxGameCount("DiaBaal-Norm-", 0), 99);
});

test("hosted game is recognised when the client changes letter case", () => {
  assert.ok(PublicGames.isHostedGame("Diabaal-12", "DiaBaal-", 12));
  assert.ok(!PublicGames.isHostedGame("Diabaal-13", "DiaBaal-", 12));
  assert.ok(!PublicGames.isHostedGame("", "DiaBaal-", 12));
});

test("games list line keeps the field order the reader expects", () => {
  const line = fields({});
  assert.strictEqual(line.length, 8);
  assert.ok(Number(line[2]) > 0);
  line.splice(2, 1);
  assert.deepStrictEqual(line, ["Chaos-", "7", "true", "east", "true", "sc", "hell"]);
});

test("games list line describes the game that is running", () => {
  assert.deepStrictEqual(
    fields({ ladder: 0, realm: "Europe", classic: true, hardcore: true, diff: 1 }).slice(3),
    ["false", "europe", "false", "hc", "nm"]
  );
});
