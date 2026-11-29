import type { ReactNode } from "react";

import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Dictionary } from "@/lib/dictionary";
import {
  CampaignDemo,
  DepositDemo,
  LanguageDemo,
  ReturningDemo,
  SquareDemo,
  VoiceDemo,
} from "./feature-demos";

/**
 * "How it works": six things the Front Desk does, each a card with its own
 * small demo on ink. A swipeable row on a phone, a bento grid from tablet up.
 */
export function Features({ dict }: { dict: Dictionary }) {
  const { features } = dict;

  const cards: { title: string; body: string; demo: ReactNode }[] = [
    { ...features.voice, demo: <VoiceDemo copy={features.voice} /> },
    { ...features.returning, demo: <ReturningDemo copy={features.returning} /> },
    { ...features.deposit, demo: <DepositDemo copy={features.deposit} /> },
    { ...features.campaign, demo: <CampaignDemo copy={features.campaign} /> },
    { ...features.square, demo: <SquareDemo copy={features.square} /> },
    { ...features.language, demo: <LanguageDemo copy={features.language} /> },
  ];

  return (
    <section id="how" className="py-16 lg:py-28">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <SectionHeading
          eyebrow={features.eyebrow}
          title={features.title}
          lede={features.lede}
          align="center"
        />
      </div>

      {/* One reveal for the whole row: per-card reveals would keep the cards
          still off to the right invisible, and the peek is what says "swipe". */}
      <Reveal
        as="ul"
        className="rv-no-scrollbar mx-auto mt-10 flex max-w-[1180px] snap-x snap-mandatory list-none gap-3 overflow-x-auto scroll-px-5 px-5 pb-2 sm:px-8 md:grid md:grid-cols-2 md:gap-4 md:overflow-visible lg:mt-14 lg:grid-cols-3"
      >
        {cards.map((card) => (
          <li
            key={card.title}
            className="w-[84vw] max-w-[380px] flex-none snap-start md:w-auto md:max-w-none"
          >
            <article className="border-cream-300 flex h-full flex-col gap-5 rounded-[28px] border bg-white p-2.5 shadow-[0_1px_2px_rgba(46,43,37,0.05)]">
              <div className="px-3.5 pt-4">
                <h3 className="m-0 text-[20px] leading-tight font-semibold tracking-[-0.02em]">
                  {card.title}
                </h3>
                <p className="text-ink-700 mt-2 mb-0 text-[15px] leading-[1.5] text-pretty">
                  {card.body}
                </p>
              </div>
              <div className="mt-auto">{card.demo}</div>
            </article>
          </li>
        ))}
      </Reveal>
    </section>
  );
}
