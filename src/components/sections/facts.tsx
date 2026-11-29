import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Dictionary } from "@/lib/dictionary";

/**
 * What studios running it report, as big numerals. Each gets a small mark
 * above it, the way the reference sites punctuate a grid, and an asterisk
 * pointing at the footnote, the way a reference would.
 */
const marks = [
  <span key="dot" className="bg-clay-500 block h-6 w-6 rounded-full" />,
  <span key="square" className="bg-sage-300 block h-6 w-6 rounded-[6px]" />,
  <span
    key="tri"
    className="bg-butter-300 block h-6 w-6"
    style={{ clipPath: "polygon(0 100%, 0 0, 100% 100%)" }}
  />,
  <span key="grid" className="grid grid-cols-3 gap-[3px]">
    {Array.from({ length: 9 }, (_, index) => (
      <span key={index} className="bg-clay-200 block h-1.5 w-1.5 rounded-full" />
    ))}
  </span>,
];

export function Facts({ dict }: { dict: Dictionary }) {
  const { facts } = dict;

  return (
    <section className="bg-ink-950 text-cream-50 mx-3 rounded-[32px] px-5 py-16 sm:mx-6 sm:px-8 lg:rounded-[44px] lg:py-24">
      <div className="mx-auto max-w-[1180px]">
        <SectionHeading tone="dark" eyebrow={facts.eyebrow} title={facts.title} />

        <p className="text-cream-500 mt-12 mb-0 font-mono text-[12px] tracking-[0.06em] uppercase lg:mt-16">
          {facts.results.label}
        </p>
        <ul className="m-0 mt-6 grid list-none gap-x-6 gap-y-10 p-0 sm:grid-cols-3">
          {facts.results.items.map((item, index) => (
            <Reveal as="li" key={item.label} delay={index * 80}>
              <span aria-hidden className="mb-5 flex h-6 items-center">
                {marks[index % marks.length]}
              </span>
              <div className="text-[64px] leading-[0.9] font-medium tracking-[-0.05em] sm:text-[80px] lg:text-[104px]">
                {item.value}
              </div>
              <p className="text-cream-400 mt-3 mb-0 max-w-[17em] text-[15px] leading-[1.4]">
                {item.label}
                <span className="text-clay-300 relative -top-[0.2em] ml-0.5">*</span>
              </p>
            </Reveal>
          ))}
        </ul>
        <p className="text-cream-500 mt-10 mb-0 text-[13px]">
          <span aria-hidden className="text-clay-300">* </span>
          {facts.results.footnote}
        </p>
      </div>
    </section>
  );
}
