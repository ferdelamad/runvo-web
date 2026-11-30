import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button";
import { DotList } from "@/components/ui/dot-list";
import { Mascot } from "@/components/ui/mascot";
import type { Dictionary } from "@/lib/dictionary";
import { HeroDemo } from "./hero-demo";

/**
 * Short headline, one line of what it does, then the product itself on an ink
 * stage. On a phone the stage starts inside the first screen: the visitor
 * sees a booking happen before they read anything else.
 */
export function Hero({ dict }: { dict: Dictionary }) {
  const { hero, frontDesk, features } = dict;

  return (
    <section id="top" className="px-3 pt-3 pb-12 sm:px-6 sm:pt-8 lg:pb-20">
      <div className="mx-auto max-w-[880px] px-2 text-center">
        <Reveal className="text-ink-700 border-cream-400 mb-5 hidden items-center gap-2 rounded-full border bg-white/70 py-1.5 pr-3.5 pl-2.5 text-[13px] font-medium sm:inline-flex">
          <span aria-hidden className="relative flex h-2 w-2">
            <span className="bg-sage-400 rv-animated absolute inline-flex h-full w-full animate-ping rounded-full opacity-60" />
            <span className="bg-sage-500 relative inline-flex h-2 w-2 rounded-full" />
          </span>
          {hero.badge}
        </Reveal>

        <h1 className="m-0 text-[42px] leading-[1.02] font-semibold tracking-[-0.045em] text-balance sm:text-[64px] lg:text-[84px]">
          <span>{hero.titleLead} </span>
          <span className="relative mx-[0.06em] inline-block h-[0.82em] w-[0.82em] translate-y-[0.08em] align-baseline">
            <Mascot role="desk" bare pokeable className="h-full w-full" />
          </span>{" "}
          <span>{hero.titleRest}</span>
        </h1>

        <Reveal
          as="p"
          delay={80}
          className="text-ink-700 mx-auto mt-4 mb-5 max-w-[34em] text-[16.5px] leading-[1.45] text-pretty sm:mt-6 sm:mb-8 sm:text-[20px]"
        >
          <strong className="text-clay-600 font-semibold">{hero.ledeLead}</strong> {hero.lede}
        </Reveal>

        <Reveal delay={140} className="flex flex-wrap justify-center gap-2.5 sm:gap-3">
          <ButtonLink href="#waitlist" size="md" className="sm:px-7 sm:py-3.5 sm:text-[16px]">
            {hero.ctaPrimary}
          </ButtonLink>
          <ButtonLink
            href="#how"
            variant="outline"
            size="md"
            className="sm:px-7 sm:py-3.5 sm:text-[16px]"
          >
            {hero.ctaSecondary}
          </ButtonLink>
        </Reveal>
      </div>

      <Reveal delay={120} className="mt-6 sm:mt-12">
        <div className="bg-ink-950 relative mx-auto max-w-[1240px] overflow-hidden rounded-[30px] px-3 pt-5 pb-6 sm:rounded-[40px] sm:pt-12 sm:pb-10 lg:py-14">
          {/* A low clay glow behind the phone, the only decoration on the stage. */}
          <div
            aria-hidden
            className="pointer-events-none absolute top-[38%] left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full opacity-40 blur-[90px]"
            style={{ background: "radial-gradient(circle, var(--color-clay-500), transparent 65%)" }}
          />
          <div className="relative">
            <HeroDemo chat={frontDesk} square={features.square} />
          </div>
        </div>
      </Reveal>

      <Reveal delay={200} className="mt-6 flex justify-center">
        <DotList items={hero.proofPoints} className="text-ink-700 justify-center text-[14px] font-medium" />
      </Reveal>
    </section>
  );
}
