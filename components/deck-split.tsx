import { ArrowRight, Layers, Plus, Shuffle } from "lucide-react";
import { archiveFormat } from "@/lib/format.mjs";

const splits = [
  {
    label: "Standard",
    shuffled: archiveFormat.standardDeckSize,
    archive: archiveFormat.standardArchiveSize,
  },
  {
    label: "Sol Ring in play",
    shuffled: archiveFormat.solRingDeckSize,
    archive: archiveFormat.solRingArchiveSize,
  },
];

export function DeckSplit() {
  return (
    <div className="deck-split">
      <table>
        <caption>Deck split with one commander</caption>
        <thead>
          <tr>
            <th scope="col"><span className="sr-only">Setup</span></th>
            <th scope="col"><Shuffle aria-hidden="true" />Shuffled</th>
            <th scope="col"><Layers aria-hidden="true" />Library</th>
            <th scope="col"><Layers aria-hidden="true" />Archive</th>
          </tr>
        </thead>
        <tbody>
          {splits.map(({ label, shuffled, archive }) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              <td>{shuffled}<ArrowRight aria-hidden="true" /></td>
              <td>{archiveFormat.librarySize}<Plus aria-hidden="true" /></td>
              <td>{archive}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
