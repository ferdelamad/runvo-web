import { cn } from "@/lib/cn";
import type { Dictionary } from "@/lib/dictionary";

type Square = Dictionary["features"]["square"];

/**
 * One day of the owner's Square calendar. The slot Runvo booked (`isNew`)
 * slides in when `booked` turns true, so the same card can play the moment
 * the appointment lands.
 */
export function SquareDay({
  day,
  slots,
  newLabel,
  booked,
  badge,
  className,
}: Pick<Square, "day" | "slots" | "newLabel"> & {
  booked: boolean;
  /** A line under the new slot, e.g. that its deposit is paid. */
  badge?: string;
  className?: string;
}) {
  return (
    <div className={cn("bg-white text-ink-950 rounded-[20px] p-4", className)}>
      <div className="mb-3 flex items-center justify-between">
        <span className="flex items-center gap-2 text-[13px] font-semibold">
          <span aria-hidden className="bg-ink-950 block h-4 w-4 rounded-[4px] border-[3px] border-white outline-2 outline-ink-950" />
          Square
        </span>
        <span className="text-ink-600 text-[12.5px] font-medium">{day}</span>
      </div>

      <ul className="m-0 flex list-none flex-col gap-1.5 p-0">
        {slots.map((slot) => {
          const fresh = Boolean(slot.isNew);
          const shown = !fresh || booked;

          return (
            <li
              key={slot.time}
              className={cn(
                "flex items-center gap-3 rounded-[12px] px-3 py-2 text-[13px] transition-[opacity,transform,background-color] duration-500 ease-[var(--ease-out-snap)]",
                fresh ? "bg-sage-100" : "bg-cream-100",
                shown ? "translate-y-0 opacity-100" : "rv-js translate-y-1.5 opacity-0",
              )}
            >
              <span className="text-ink-600 w-10 flex-none tabular-nums">{slot.time}</span>
              <span className="min-w-0 flex-1">
                <span className="block truncate font-medium">{slot.label}</span>
                {fresh && (
                  <span className="text-sage-600 block text-[11.5px] font-semibold">
                    {newLabel}
                    {badge && ` · ${badge}`}
                  </span>
                )}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
