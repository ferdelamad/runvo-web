"use client";

import { Children, useEffect, useRef, useState, type ReactNode } from "react";

import { cn } from "@/lib/cn";

/**
 * The feature cards: a swipeable, snapping row on a phone with a dot per card
 * underneath (so it's clear there are six), and a plain grid from tablet up,
 * where the dots hide.
 */
export function FeaturesRail({ label, children }: { label: string; children: ReactNode }) {
  const rowRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const count = Children.count(children);

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;

    let frame = 0;
    const measure = () => {
      frame = 0;
      const cards = Array.from(row.children) as HTMLElement[];
      const left = row.scrollLeft;
      // The card whose left edge is closest to where the row is scrolled.
      let best = 0;
      cards.forEach((card, index) => {
        const distance = Math.abs(card.offsetLeft - row.offsetLeft - left);
        const bestDistance = Math.abs(cards[best].offsetLeft - row.offsetLeft - left);
        if (distance < bestDistance) best = index;
      });
      // At the very end the last card can't snap to the left edge.
      if (left + row.clientWidth >= row.scrollWidth - 4) best = cards.length - 1;
      setActive(best);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    row.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      row.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const goTo = (index: number) => {
    const row = rowRef.current;
    const card = row?.children[index] as HTMLElement | undefined;
    if (!row || !card) return;
    row.scrollTo({ left: card.offsetLeft - row.offsetLeft - parseFloat(getComputedStyle(row).paddingLeft), behavior: "smooth" });
  };

  return (
    <>
      <ul
        ref={rowRef}
        aria-label={label}
        className="rv-no-scrollbar mx-auto mt-10 flex max-w-[1180px] snap-x snap-mandatory list-none gap-3 overflow-x-auto scroll-px-5 px-5 pb-2 sm:px-8 md:grid md:grid-cols-2 md:gap-4 md:overflow-visible lg:mt-14 lg:grid-cols-3"
      >
        {children}
      </ul>

      <div className="mt-5 flex justify-center gap-2 md:hidden">
        {Array.from({ length: count }, (_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => goTo(index)}
            aria-label={`${index + 1} / ${count}`}
            aria-current={index === active ? "true" : undefined}
            className="flex h-6 cursor-pointer items-center justify-center px-0.5"
          >
            <span
              className={cn(
                "block h-2 rounded-full transition-[width,background-color] duration-300",
                index === active ? "bg-ink-950 w-6" : "bg-cream-400 w-2",
              )}
            />
          </button>
        ))}
      </div>
    </>
  );
}
