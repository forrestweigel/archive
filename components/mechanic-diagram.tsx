import { ArrowRight, GalleryHorizontalEnd, Layers } from "lucide-react";

function CardMovement({
  from,
  instruction,
}: {
  from: "hand" | "archive";
  instruction: string;
}) {
  const fromHand = from === "hand";
  const Source = fromHand ? GalleryHorizontalEnd : Layers;
  const Destination = fromHand ? Layers : GalleryHorizontalEnd;

  return (
    <div className="card-movement">
      <span className="movement-instruction">{instruction}</span>
      <div className="movement-icons">
        <div className="movement-endpoint">
          <Source strokeWidth={1.5} aria-hidden="true" />
          <span>{fromHand ? "Hand" : "Archive"}</span>
        </div>
        <ArrowRight className="movement-arrow" strokeWidth={1.5} aria-hidden="true" />
        <div className="movement-endpoint">
          <Destination strokeWidth={1.5} aria-hidden="true" />
          <span>{fromHand ? "Archive" : "Hand"}</span>
        </div>
      </div>
    </div>
  );
}

export function MechanicDiagram() {
  return (
    <div className="mechanic-diagram">
      <ol className="exchange-steps" aria-label="Exchange steps">
        <li><CardMovement from="archive" instruction="1 · Put the top card of your Archive into your hand" /></li>
        <li><CardMovement from="hand" instruction="2 · Choose a card from your hand for the bottom of your Archive" /></li>
      </ol>
    </div>
  );
}
