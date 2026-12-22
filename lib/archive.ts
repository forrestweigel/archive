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
    "Archive aims to make games more varied and faster, weaken decks that rely on one plan, raise power levels and narrow gaps, help with mana flood and starvation, and keep deck changes small.",
    "/about",
  ],
  [
    "Can I use my Commander deck?",
    `Yes, if it’s a legal Commander deck that includes Sol Ring. If it’s missing Sol Ring, swap out a card for it so your deck stays at ${archiveFormat.deckSize} cards, including your commander or commanders.`,
  ],
  [
    "Where does Sol Ring start?",
    "Every player puts their deck’s Sol Ring onto the battlefield before shuffling. You still draw seven cards from your Library.",
  ],
  [
    "Can I choose which cards go into my Library?",
    `No. After shuffling, take the top ${archiveFormat.librarySize} cards without looking. The rest go face down in your Archive.`,
  ],
  [
    `Does the Archive always start with ${archiveFormat.standardArchiveSize} cards?`,
    `No. The Library always gets the top ${archiveFormat.librarySize} cards. With one commander, the remaining ${archiveFormat.standardArchiveSize} cards form your Archive. With more commanders, fewer cards remain.`,
  ],
  [
    "Do I shuffle my Archive back in when I mulligan?",
    `Yes. Each time, shuffle your hand, Library and Archive together. Take the top ${archiveFormat.librarySize} cards as your new Library and put the rest face down as your Archive. Draw seven again. Sol Ring stays on the battlefield and your commanders stay in the command zone.`,
  ],
  [
    "Is the first mulligan free?",
    "Yes, in multiplayer. You draw seven each time. Once you keep, put one card from your hand on the bottom of your Library for each mulligan that counted. For example, after two multiplayer mulligans, put one card back and keep six.",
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
    "Normal Commander rules still apply, including commander damage, commander tax, the command zone and color identity.",
  ],
];
