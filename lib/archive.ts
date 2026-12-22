import { archiveFormat } from "@/lib/format.mjs";
import fs from "node:fs";
import path from "node:path";

export function getChangelog() {
  return fs.readFileSync(path.join(process.cwd(), "CHANGELOG.md"), "utf8");
}

export function getRules() {
  return fs.readFileSync(path.join(process.cwd(), "RULES.md"), "utf8");
}
export function getRuleSection(number: number) {
  return (
    getRules()
      .split(new RegExp(`## ${number}\\. [^\\n]+\\n`))[1]
      ?.split(/\n## /)[0]
      .trim() ?? ""
  );
}
export const faqs = [
  [
    "Why was Archive created?",
    "Archive aims to increase variety, weaken decks that rely on a single plan, speed up games, raise power levels and narrow gaps, and help with mana flood and starvation, all using your existing Commander decks without rebuilding.",
    "/about",
  ],
  [
    "Do I need to build a new deck?",
    `No. Bring an existing legal Commander deck of ${archiveFormat.deckSize} cards, including your commander or commanders. Archive does not require you to rebuild or modify it.`,
  ],
  [
    "Can I start with Sol Ring on the battlefield?",
    "Yes, if Sol Ring is in your deck. Put it onto the battlefield before you shuffle, or leave it in your deck and shuffle it in. If your deck doesn’t include Sol Ring, you don’t get one.",
  ],
  [
    "Can I choose which cards go into my Library?",
    `No. After shuffling, take the top ${archiveFormat.librarySize} cards without looking. The rest go face down in your Archive.`,
  ],
  [
    `Does the Archive always start with ${archiveFormat.standardArchiveSize} cards?`,
    `No. Your Library always gets the top ${archiveFormat.librarySize} cards. With one commander, that leaves ${archiveFormat.standardArchiveSize} cards in your Archive, or ${archiveFormat.solRingArchiveSize} if you put Sol Ring onto the battlefield before shuffling.`,
  ],
  [
    "Does Sol Ring count toward my opening hand?",
    "No. If you start with Sol Ring on the battlefield, you still draw seven cards from your Library.",
  ],
  [
    "Can I take a mulligan?",
    "No. Everyone keeps their opening seven. There’s no free multiplayer mulligan in Archive.",
  ],
  [
    "Can I search or look through my Archive?",
    "You cannot search or browse your Archive. Ordinary Magic effects cannot access its cards. A search that finds nothing has no special effect.",
  ],
  [
    "How does Exchange work?",
    "Once during each of your turns, as a sorcery, you may put the top card of your Archive into your hand. Then choose a card in your hand and put it on the bottom of your Archive.",
  ],
  [
    "Can I put back the card I just received?",
    "Yes. You see it before choosing. Even with an empty hand you can use Exchange, in which case you put that same card on the bottom.",
  ],
  [
    "Does Exchange count as drawing a card?",
    "No. Neither step counts as drawing, discarding or exiling a card.",
  ],
  [
    "Does the Archive refill an empty Library?",
    "No. The Archive is not a backup Library. Normal rules for drawing from an empty Library apply, and cards do not automatically move into your Library.",
  ],
  [
    "What about commander damage and commander tax?",
    "Normal Commander rules still apply, including commander damage, commander tax, the command zone, color identity, and deck construction.",
  ],
];
