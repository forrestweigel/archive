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
    "Can I choose which cards go into my Library?",
    `No. Put your commander or commanders in the command zone, optionally set aside Sol Ring if present, shuffle the remaining cards, then take the top ${archiveFormat.librarySize} as your Library without looking at or choosing cards. All remaining cards become your face-down Archive.`,
  ],
  [
    `Does the Archive always start with ${archiveFormat.standardArchiveSize} cards?`,
    `Not necessarily. Take the top ${archiveFormat.librarySize} cards of your shuffled deck for your Library, then put the rest into your Archive. That will usually be ${archiveFormat.standardArchiveSize} cards.`,
  ],
  [
    "Can I search or look through my Archive?",
    "You cannot search or browse your Archive. Ordinary Magic effects cannot access its cards. A search that finds nothing has no special effect.",
  ],
  [
    "Can I start with Sol Ring?",
    "Only if it’s in your deck. You may set it aside before shuffling and splitting. Take it into hand and draw six from your Library. Otherwise, draw seven.",
  ],
  [
    "Can I change my mind on a mulligan?",
    "Yes. Each time, combine your hand, Library and Archive, choose again about Sol Ring, shuffle and repeat the split. Your first multiplayer mulligan is free. For each additional one, put a card from your kept hand on the bottom of your Library. Sol Ring is eligible.",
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
