import { Reveal } from "@/components/motion/reveal";
import { WordReveal } from "@/components/motion/word-reveal";
import { DotList } from "@/components/ui/dot-list";
import { Mascot } from "@/components/ui/mascot";
import type { Dictionary } from "@/lib/dictionary";
import { WaitlistForm } from "./waitlist-form";

/** The closer: one block of clay, the team waiting along its top, one field. */
export function Waitlist({ dict }: { dict: Dictionary }) {
  const { waitlist } = dict;

  return (
    <section
      id="waitlist"
      className="bg-clay-500 relative mx-3 overflow-hidden rounded-[32px] px-5 pt-16 pb-16 text-white sm:mx-6 sm:px-8 lg:rounded-[44px] lg:py-28"
    >
      {/* The three of them, waiting to be hired. A clay dot would vanish on
          clay, so the Front Desk is drawn light here. */}
      <div aria-hidden className="absolute -top-3 right-6 flex items-end gap-1 sm:right-16 lg:top-auto lg:right-20 lg:bottom-[-18px]">
        <Mascot role="assistant" size={72} pokeable />
        <Mascot role="desk" size={92} fill="var(--color-clay-100)" pokeable />
        <Mascot role="marketer" size={64} pokeable />
      </div>

      <div className="relative z-1 mx-auto grid max-w-[1180px] items-center gap-10 pt-10 lg:grid-cols-[1fr_1fr] lg:gap-16 lg:pt-0">
        <div>
          <WordReveal
            text={waitlist.title}
            className="mt-0 mb-5 text-[56px] leading-[0.95] font-semibold tracking-[-0.05em] sm:text-[84px] lg:text-[108px]"
          />
          <Reveal
            as="p"
            delay={70}
            className="text-clay-50 mt-0 mb-0 max-w-[26em] text-[17px] leading-[1.5] text-pretty sm:text-[20px]"
          >
            {waitlist.lede}
          </Reveal>
        </div>

        <Reveal delay={120} className="lg:pb-16">
          <WaitlistForm copy={waitlist} />
          <DotList items={waitlist.promises} className="text-clay-50 text-[14.5px] font-medium" />
        </Reveal>
      </div>
    </section>
  );
}
