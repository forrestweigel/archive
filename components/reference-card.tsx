import Image from "next/image";
import Markdown from "react-markdown";
import { getRuleSection } from "@/lib/archive";
import { archiveFormat } from "@/lib/format.mjs";
import { DeckSplit } from "@/components/deck-split";
import { MechanicDiagram } from "@/components/mechanic-diagram";
import { PrintButton } from "@/components/print-button";
import { SetupSteps } from "@/components/setup-steps";

export function ReferenceCard() {
  return (
    <section id="reference-card" aria-labelledby="reference-title" className="shell section-pad print-area">
      <div className="no-print mb-9 flex flex-wrap items-center justify-between gap-6">
        <div>
          <h2 id="reference-title" className="text-3xl">REFERENCE CARD</h2>
          <p className="mt-3 text-muted-foreground">Print both panels or save them as a PDF.</p>
        </div>
        <PrintButton />
      </div>
      <div className="reference-grid grid gap-6 lg:grid-cols-2">
        <section className="reference-sheet">
          <div className="flex items-center justify-between gap-3">
            <Image src="/brand/full-no-background.png" alt="Archive: Shuffle. Split. Play." width={1305} height={242} className="h-auto w-2/3 max-w-64" />
            <p className="eyebrow text-primary">{archiveFormat.release}</p>
          </div>
          <div className="reference-setup-heading flex flex-wrap items-center justify-between gap-2">
            <h3>Set up your game</h3>
            <strong className="font-heading text-xl text-primary">{archiveFormat.startingLife} starting life</strong>
          </div>
          <SetupSteps />
          <DeckSplit />
          <p className="reference-footer flex flex-wrap justify-between gap-x-3">
            All other Commander rules apply.
            <a href="https://playarchivemtg.com" className="underline underline-offset-4">https://playarchivemtg.com</a>
          </p>
        </section>
        <section className="reference-sheet">
          <h3>The Archive</h3>
          <div className="prose-rules">
            <Markdown>{getRuleSection(3)}</Markdown>
          </div>
          <h3 className="reference-mechanic-heading">Exchange</h3>
          <MechanicDiagram />
          <div className="prose-rules">
            <Markdown>{getRuleSection(4)}</Markdown>
          </div>
          <h3 className="reference-mechanic-heading">Empty Library</h3>
          <div className="prose-rules">
            <Markdown>{getRuleSection(5)}</Markdown>
          </div>
          <p className="reference-footer">
            <a href="https://playarchivemtg.com" className="underline underline-offset-4">https://playarchivemtg.com</a>
          </p>
        </section>
      </div>
    </section>
  );
}
