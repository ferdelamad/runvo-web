import { Reveal } from "@/components/motion/reveal";
import { Mascot } from "@/components/ui/mascot";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Dictionary } from "@/lib/dictionary";
import { RolesSwitcher } from "./roles-switcher";

/**
 * The team: three characters with their prices, then every job they do as a
 * chip that plays on a phone. The Marketer sleeps because it isn't built yet;
 * poke any of them.
 */
export function Roles({ dict }: { dict: Dictionary }) {
  const { roles } = dict;

  return (
    <section id="roles" className="bg-cream-100 mx-3 rounded-[32px] px-5 py-16 sm:mx-6 sm:px-8 lg:rounded-[44px] lg:py-28">
      <div className="mx-auto max-w-[1180px]">
        <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <SectionHeading eyebrow={roles.eyebrow} title={roles.title} lede={roles.lede} />

          <ul className="m-0 grid list-none grid-cols-3 gap-3 p-0 sm:gap-5">
            {roles.items.map((role, index) => (
              <Reveal as="li" key={role.key} delay={index * 90} className="flex flex-col items-center text-center">
                <Mascot role={role.key} size={84} bare={false} pokeable />
                <span className="mt-3 text-[15px] font-semibold">{role.name}</span>
                <span className="text-ink-600 text-[13px]">
                  {role.price ?? roles.badges.soon}
                </span>
              </Reveal>
            ))}
          </ul>
        </div>

        <Reveal delay={100} className="mt-12 lg:mt-16">
          <RolesSwitcher roles={roles} />
        </Reveal>

        <p className="text-ink-600 mt-10 mb-0 text-[14px]">{roles.integrations}</p>
      </div>
    </section>
  );
}
