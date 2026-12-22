import { archiveFormat } from "@/lib/format.mjs";
import { createPageMetadata } from "@/lib/metadata";
import Markdown from "react-markdown";
import Image from "next/image";
import Link from "next/link";
import { getRules } from "@/lib/archive";
import { PageIntro } from "@/components/page-intro";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { ReferenceCard } from "@/components/reference-card";
import spirit from "@/app/artwork/spirit.jpg";
export const metadata = createPageMetadata({
  title: "Rules & reference",
  description: `Read the complete Archive ${archiveFormat.release} rules and print or save the reference card for your table.`,
  path: "/rules",
});
export default function Rules() {
  return (
    <>
      <PageIntro
        artwork={spirit}
        artworkPosition="center 42%"
        title="Rules & reference"
        description="Unless these rules say otherwise, normal Commander rules apply."
      />
      <div className="no-print shell section-pad grid gap-12 lg:grid-cols-[230px_1fr]">
        <aside>
          <p className="eyebrow mb-6">ARCHIVE {archiveFormat.release.toUpperCase()}</p>
          <Button asChild variant="outline">
            <Link href="#reference-card">Get the reference card</Link>
          </Button>
          <p className="mt-7 text-sm">
            <Link href="#gameplay-examples" className="underline underline-offset-4">
              See gameplay examples
            </Link>
          </p>
          <p className="mt-7 text-xs leading-6 text-muted-foreground">
            <Link href="/faq" className="underline">
              Frequently asked questions
            </Link>
          </p>
        </aside>
        <div className="min-w-0">
          <article className="prose-rules">
            <Markdown components={{ h1: () => null }}>{getRules()}</Markdown>
          </article>
        </div>
      </div>
      <section id="gameplay-examples" aria-labelledby="examples-title" className="no-print shell section-pad border-t border-border">
        <h2 id="examples-title" className="text-3xl">GAMEPLAY EXAMPLES</h2>
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>A one-land opening hand</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm leading-7 text-muted-foreground">
              <p>
                Your opening seven include just one land. Sol Ring is already on
                the battlefield, but you need colored mana. You keep your hand
                and use Exchange in your first main phase with the stack empty.
              </p>
              <p>
                Put the top card of your Archive into your hand. If it’s a land
                you need, keep it and put an expensive spell on the bottom of your
                Archive. If the new card doesn’t help, you can put it back on the
                bottom and try again on your next turn.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Exchange: Commander&apos;s Sphere</CardTitle>
            </CardHeader>
            <CardContent className="grid items-start gap-6 sm:grid-cols-[180px_1fr]">
              <Image
                src="/cards/commanders-sphere.webp"
                alt="Commander’s Sphere Magic card"
                width={672}
                height={936}
                sizes="(max-width: 639px) 240px, 180px"
                className="mx-auto h-auto w-full max-w-60 sm:max-w-none"
              />
              <div className="space-y-4 text-sm leading-7 text-muted-foreground">
                <p>
                  You have Commander&apos;s Sphere in hand and plenty of mana. During
                  your main phase with the stack empty, use Exchange. Put the
                  top card of your Archive into your hand.
                </p>
                <p>
                  If it’s a removal spell you need, put the Sphere on the bottom
                  of your Archive. If it’s another land, you can put that land
                  back on the bottom instead.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
      <ReferenceCard />
    </>
  );
}
