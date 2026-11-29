import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button";
import { Mascot } from "@/components/ui/mascot";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/cn";
import type { Dictionary } from "@/lib/dictionary";

/** Three plain cards; the pair hired together is the ink one. */
export function Pricing({ dict }: { dict: Dictionary }) {
  const { pricing } = dict;

  return (
    <section id="pricing" className="mx-auto max-w-[1180px] px-5 py-16 sm:px-8 lg:py-28">
      <SectionHeading eyebrow={pricing.eyebrow} title={pricing.title} align="center" />

      <div className="mt-10 grid gap-3 md:grid-cols-3 md:gap-4 lg:mt-14">
        {pricing.tiers.map((tier, index) => (
          <Reveal
            key={tier.name}
            delay={index * 70}
            className={cn(
              "flex flex-col rounded-[28px] p-6 sm:p-7",
              tier.featured
                ? "bg-ink-950 text-cream-50"
                : "border-cream-300 border bg-white",
            )}
          >
            <div className="flex items-center justify-between">
              <span className={cn("text-[15px] font-medium", tier.featured ? "text-cream-300" : "text-ink-700")}>
                {tier.name}
              </span>
              <span className="flex -space-x-1.5">
                {tier.roles.map((role) => (
                  <Mascot key={role} role={role} size={36} />
                ))}
              </span>
            </div>

            <div className="mt-5 flex items-baseline gap-1">
              <span className="text-[44px] leading-none font-semibold tracking-[-0.045em] md:text-[34px] lg:text-[52px]">
                {tier.price}
              </span>
              <span className={cn("text-[16px]", tier.featured ? "text-cream-400" : "text-ink-600")}>
                {pricing.perMonth}
              </span>
            </div>

            <p
              className={cn(
                "mt-3 mb-7 text-[15px] leading-[1.5] text-pretty",
                tier.featured ? "text-cream-400" : "text-ink-700",
              )}
            >
              {tier.note}
            </p>

            <ButtonLink
              href="#waitlist"
              variant={tier.featured ? "primary" : "outline"}
              className="mt-auto w-full"
            >
              {pricing.cta}
            </ButtonLink>
          </Reveal>
        ))}
      </div>

      <Reveal
        as="p"
        className="text-ink-700 mx-auto mt-10 mb-0 max-w-[40em] text-center text-[16.5px] leading-[1.55] text-pretty sm:text-[18px]"
      >
        {pricing.closer}
      </Reveal>
      <Reveal as="p" delay={60} className="text-ink-600 mt-3 mb-0 text-center text-[14px]">
        {pricing.fine}
      </Reveal>
    </section>
  );
}
