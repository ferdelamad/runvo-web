import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Dictionary } from "@/lib/dictionary";
import { TrustCompare } from "./trust-compare";

/**
 * A solo owner's fear isn't "will it work", it's "will it embarrass me in
 * front of a client", so this is written as facts about the product, next
 * to the moment it doesn't know something.
 */
export function Trust({ dict }: { dict: Dictionary }) {
  const { trust } = dict;

  return (
    <section id="trust" className="mx-auto max-w-[1180px] px-5 py-16 sm:px-8 lg:py-28">
      <div className="grid items-start gap-10 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <div>
          <SectionHeading eyebrow={trust.eyebrow} title={trust.title} lede={trust.body} />

          <ul className="m-0 mt-10 grid list-none gap-x-8 gap-y-5 p-0 sm:grid-cols-2">
            {trust.rules.map((rule, index) => (
              <Reveal as="li" key={rule.lead} delay={60 + index * 50} className="flex gap-3">
                <span
                  aria-hidden
                  className="bg-sage-200 text-sage-700 mt-0.5 flex h-[22px] w-[22px] flex-none items-center justify-center rounded-full text-[12px] font-bold"
                >
                  ✓
                </span>
                <p className="m-0 text-[15.5px] leading-[1.5] text-pretty">
                  <strong className="font-semibold">{rule.lead}</strong>{" "}
                  <span className="text-ink-700">{rule.rest}</span>
                </p>
              </Reveal>
            ))}
          </ul>
        </div>

        <Reveal delay={120} className="lg:sticky lg:top-24">
          <TrustCompare trust={trust} />
        </Reveal>
      </div>
    </section>
  );
}
