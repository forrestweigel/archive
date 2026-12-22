import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { archiveFormat } from "../lib/format.mjs";
import { renderShareCard } from "../scripts/generate-share-card.mjs";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");

test("presentation values agree with the canonical rules", () => {
  const rules = read("../RULES.md");
  const capture = (pattern) => {
    const match = rules.match(pattern);
    assert.ok(match, `Cannot find canonical format value: ${pattern}`);
    return match[1];
  };
  assert.equal(capture(/\*\*Release:\*\* (\S+)/), archiveFormat.release);
  assert.equal(Number(capture(/deck of (\d+) cards/)), archiveFormat.deckSize);
  assert.equal(Number(capture(/top (\d+) cards as your \*\*Library\*\*/)), archiveFormat.librarySize);
  assert.equal(Number(capture(/begins the game with \*\*(\d+) life\*\*/)), archiveFormat.startingLife);
  assert.equal(Number(capture(/you shuffle (\d+) cards/)), archiveFormat.standardDeckSize);
  assert.equal(Number(capture(/your Archive starts with (\d+) cards\./)), archiveFormat.standardArchiveSize);
  assert.equal(archiveFormat.standardDeckSize, archiveFormat.deckSize - 2);
  assert.match(rules, /put the top card of your Archive into your hand, then choose a card from your hand and put it on the bottom of your Archive/);
  assert.equal(archiveFormat.librarySize + archiveFormat.standardArchiveSize, archiveFormat.standardDeckSize);
});

test("every deck includes Sol Ring and puts it into play before the split", () => {
  const rules = read("../RULES.md");
  assert.match(rules, /Every deck must include Sol Ring/);
  const setup = rules.split("## 2. Setup")[1].split("## 3.")[0];
  const steps = setup.trim().split(/^\d+\. /m).slice(1);
  assert.equal(steps.length, 5);
  assert.match(steps[0], /command zone and your deck’s Sol Ring onto the battlefield/);
  assert.match(steps[1], /Shuffle all remaining cards/);
  assert.match(steps[2], /Library.*face down as your \*\*Archive/);
  assert.match(steps[3], /Draw seven cards from your Library/);
});

test("mulligans repeat the split and reduce the kept hand only after free mulligans", () => {
  const rules = read("../RULES.md");
  assert.match(rules, /Each time you mulligan, shuffle your hand, Library and Archive together\. Repeat the split and draw seven again/);
  assert.match(rules, /Sol Ring stays on the battlefield/);
  assert.match(rules, /In multiplayer, your first mulligan is free/);
  assert.equal(archiveFormat.freeMultiplayerMulligans, 1);
  assert.match(rules, /For each mulligan that wasn’t free, put one card from your kept hand on the bottom of your Library/);
});

test("generated share-card HTML is current", () => {
  assert.equal(read("../scripts/share-card.html"), renderShareCard(read("../scripts/share-card.template.html")),
    "Run npm run share-card:html after changing format values or the template.");
});

test("share-card rendering uses supplied format values and escapes release labels", () => {
  const html = renderShareCard(read("../scripts/share-card.template.html"), {
    ...archiveFormat, librarySize: 51, freeMultiplayerMulligans: 2, startingLife: 31, release: "Test <release>",
  });
  for (const number of [51, 2, 31]) assert.ok(html.includes(`<strong>${number}</strong>`));
  assert.ok(html.includes("ARCHIVE TEST &lt;RELEASE&gt;"));
  assert.throws(() => renderShareCard("{{unknown}}"), /Unknown share-card field/);
});
