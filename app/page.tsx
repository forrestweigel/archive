import { archiveFormat } from "@/lib/format.mjs";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Circle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { DeckSplit } from "@/components/deck-split";
import { SetupSteps } from "@/components/setup-steps";
import { MechanicDiagram } from "@/components/mechanic-diagram";
import forest from "@/app/artwork/forest.jpg";
import spirit from "@/app/artwork/spirit.jpg";
import goblet from "@/app/artwork/goblet.jpg";
import animalBand from "@/app/artwork/animal_band.jpg";
import troop from "@/app/artwork/troop.jpg";
export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-art" aria-hidden="true">
          <Image
            src={forest}
            alt=""
            fill
            preload
            sizes="100vw"
            placeholder="blur"
            className="hero-image"
          />
        </div>
        <div className="shell hero-content">
          <p className="eyebrow">
            <Circle className="status-dot" fill="currentColor" aria-hidden="true" /> ARCHIVE {archiveFormat.release.toUpperCase()} · A COMMANDER VARIANT
          </p>
          <h1>
            SHUFFLE.
            <br />SPLIT.
            <br />
            PLAY.
          </h1>
          <p className="hero-description">
            Bring a legal Commander deck with Sol Ring. Archive aims for more
            varied games, faster finishes, and closer competition. Exchange
            helps you play through too many lands or too few.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="#how-to-play">
                Learn to play <ArrowRight />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-white/60 text-white hover:bg-white/10"
            >
              <Link href="/about">Why Archive?</Link>
            </Button>
          </div>
        </div>
      </section>
      <section id="how-to-play" className="section-paper section-pad">
        <div className="shell">
          <div className="mb-9 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6">
            <h2>SET UP YOUR GAME</h2>
            <p className="eyebrow flex items-center gap-3">
              <strong className="font-heading text-4xl font-black tracking-tight text-primary sm:text-5xl">{archiveFormat.startingLife}</strong>
              Starting life
            </p>
          </div>
          <div className="grid items-center gap-10 lg:grid-cols-[5fr_6fr] lg:gap-16">
            <SetupSteps />
            <DeckSplit />
          </div>
        </div>
      </section>
      <section className="section-dark section-pad" aria-labelledby="using-archive">
        <div className="shell grid gap-8 lg:grid-cols-[5fr_6fr] lg:gap-x-16">
          <div className="lg:self-end">
            <h2 id="using-archive" className="text-balance">USING YOUR ARCHIVE</h2>
            <p className="mt-5 max-w-prose leading-7 text-white/80">
              Keep your Archive face down and separate from your Library.
              Exchange is the only way to access its cards. Your Archive
              won’t refill an empty Library.
            </p>
          </div>
          <Card className="mechanic-card lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
            <CardHeader>
              <CardTitle>Exchange</CardTitle>
            </CardHeader>
            <CardContent>
              <p>
                <strong>Once during each of your turns, as a sorcery,</strong>{" "}
                you may put the top card of your Archive into your hand. Then choose
                any card in your hand and put it on the bottom of your Archive.
              </p>
              <MechanicDiagram />
              <p>You can put back the card you just received.</p>
            </CardContent>
          </Card>
          <div className="lg:self-start">
            <h3 className="text-2xl">Why no mulligans?</h3>
            <p className="mt-2 max-w-prose leading-7 text-white/80">
              Exchange lets you work on a rough opening hand from your first turn.
              Short on lands? If the top card of your Archive is a land you need,
              keep it and put an expensive spell on the bottom.
            </p>
            <Link href="/rules" className="text-link mt-6">
              Read the complete rules <ArrowUpRight />
            </Link>
          </div>
        </div>
      </section>
      <section className="section-paper section-pad">
        <div className="shell">
          <div className="section-heading">
            <div>
              <h2>EXPLORE ARCHIVE</h2>
            </div>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {[
              {
                artwork: spirit,
                position: "center 42%",
                title: "Rules & reference",
                text: "Read the complete rules and print a reference card for your table.",
                href: "/rules",
                cta: "Read the rules",
              },
              {
                artwork: goblet,
                position: "center 40%",
                title: "About Archive",
                text: "The six design goals behind Archive and the Commander problems they address.",
                href: "/about",
                cta: "Why Archive?",
              },
              {
                artwork: animalBand,
                position: "center 60%",
                title: "Frequently asked questions",
                text: "Sol Ring, opening hands, Exchange and an empty Library.",
                href: "/faq",
                cta: "Read the FAQ",
              },
            ].map(({ artwork, position, ...item }) => (
              <Link key={item.href} href={item.href} className="resource-card-link" aria-label={item.cta}>
                <Card className="resource-card h-full">
                  <div className="resource-art" aria-hidden="true">
                    <Image
                      src={artwork}
                      alt=""
                      fill
                      sizes="(max-width: 767px) 100vw, (max-width: 1280px) 33vw, 380px"
                      placeholder="blur"
                      style={{ objectPosition: position }}
                    />
                  </div>
                  <CardHeader>
                    <CardTitle>{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-1 flex-col">
                    <p className="mb-8 text-sm leading-7 text-muted-foreground">
                      {item.text}
                    </p>
                    <span className="text-link mt-auto">
                      {item.cta}
                      <ArrowUpRight />
                    </span>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="playtest-banner">
        <div className="playtest-art" aria-hidden="true">
          <Image src={troop} alt="" fill sizes="100vw" placeholder="blur" />
        </div>
        <div className="shell playtest-content flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <h2>PLAYTEST FEEDBACK</h2>
            <p className="mt-4 max-w-xl">
              Share game length, Archive use, and rules questions with Archive.
            </p>
          </div>
          <Button asChild size="lg">
            <Link href="/feedback">
              Share feedback <ArrowUpRight />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
