import { ArrowRight, Layers, Plus, Shuffle } from "lucide-react";
import { archiveFormat } from "@/lib/format.mjs";

export function DeckSplit() {
  return (
    <div className="deck-split">
      <table>
        <caption>Deck split with one commander</caption>
        <thead>
          <tr>
            <th scope="col"><Shuffle aria-hidden="true" />Shuffled</th>
            <th scope="col"><Layers aria-hidden="true" />Library</th>
            <th scope="col"><Layers aria-hidden="true" />Archive</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>{archiveFormat.standardDeckSize}<ArrowRight aria-hidden="true" /></td>
            <td>{archiveFormat.librarySize}<Plus aria-hidden="true" /></td>
            <td>{archiveFormat.standardArchiveSize}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
