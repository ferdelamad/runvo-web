import { Reveal } from "@/components/motion/reveal";
import { ScrollStatement } from "@/components/motion/scroll-statement";
import { Eyebrow } from "@/components/motion/word-reveal";
import type { Dictionary } from "@/lib/dictionary";
import { ResponseBars } from "./response-bars";

/**
 * The problem as one sentence that lights up as you read it, then the same
 * 9pm message timed twice: once with a phone on silent, once with Runvo.
 */
export function Problem({ dict }: { dict: Dictionary }) {
  const { problem } = dict;
  const { statement } = problem;

  return (
    <section className="mx-auto max-w-[1180px] px-5 py-16 sm:px-8 lg:py-28">
      <Reveal>
        <Eyebrow className="text-clay-700">{problem.eyebrow}</Eyebrow>
      </Reveal>

      <ScrollStatement
        parts={[
          { text: statement.plain },
          { text: statement.accent, accent: true },
          { text: statement.rest },
        ]}
        className="max-w-[24em] text-[27px] leading-[1.18] font-semibold tracking-[-0.03em] text-pretty sm:text-[40px] lg:text-[50px]"
      />

      <div className="mt-12 grid items-stretch gap-4 lg:mt-20 lg:grid-cols-[1.2fr_0.8fr]">
        <Reveal className="bg-ink-950 rounded-[28px] p-3 sm:p-4">
          <ResponseBars bars={problem.bars} />
        </Reveal>

        <Reveal
          delay={100}
          className="bg-clay-100 flex flex-col justify-between gap-6 rounded-[28px] p-6 sm:p-8"
        >
          <p className="text-ink-950 m-0 text-[22px] leading-[1.2] font-semibold tracking-[-0.02em] text-balance sm:text-[26px]">
            {problem.roi.line}
          </p>
          <p className="text-clay-900 m-0 text-[15.5px] leading-[1.5]">{problem.roi.sum}</p>
        </Reveal>
      </div>
    </section>
  );
}
