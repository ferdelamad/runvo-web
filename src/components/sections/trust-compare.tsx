"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

import { clientBubble } from "@/components/ui/chat-bubble";
import { useInView } from "@/hooks/use-in-view";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/cn";
import type { Dictionary } from "@/lib/dictionary";
import { HandoffDemo } from "./handoff-demo";

type Trust = Dictionary["trust"];
type Mode = "guess" | "runvo";

/**
 * The same awkward question, answered two ways. It opens on the bot that
 * guesses, then flips to Runvo by itself once, unless the visitor gets
 * there first. After that the switch is theirs.
 */
export function TrustCompare({ trust }: { trust: Trust }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { threshold: 0.5 });
  const reduced = useReducedMotion();
  const [mode, setMode] = useState<Mode>("guess");
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    if (!inView || touched || reduced) return;
    const timer = setTimeout(() => setMode("runvo"), 3600);
    return () => clearTimeout(timer);
  }, [inView, touched, reduced]);

  const shown: Mode = reduced && !touched ? "runvo" : mode;
  const options: { value: Mode; label: string }[] = [
    { value: "guess", label: trust.toggle.guess },
    { value: "runvo", label: trust.toggle.runvo },
  ];

  return (
    <div ref={ref} className="bg-sage-300 rounded-[32px] p-4 sm:p-6">
      <div
        role="radiogroup"
        aria-label={trust.toggle.label}
        className="bg-sage-200/70 mx-auto mb-5 flex w-fit rounded-full p-1"
      >
        {options.map((option) => {
          const selected = option.value === shown;
          return (
            <button
              key={option.value}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => {
                setTouched(true);
                setMode(option.value);
              }}
              className={cn(
                "cursor-pointer rounded-full px-4 py-2 text-[13.5px] font-medium transition-colors duration-300",
                selected ? "bg-ink-950 text-cream-50" : "text-sage-700 hover:text-ink-950",
              )}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      <div className="min-h-[400px]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={shown}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.25 }}
          >
            {shown === "guess" ? <Guess copy={trust.guess} /> : <HandoffDemo demo={trust.demo} />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function Guess({ copy }: { copy: Trust["guess"] }) {
  return (
    <div className="flex flex-col gap-4">
      <div className="bg-cream-50 text-ink-950 rounded-[24px] p-5 shadow-[0_12px_32px_rgba(32,30,29,0.18)]">
        <div className="text-ink-600 mb-4 flex items-center gap-2.5 text-[12.5px] font-semibold tracking-[0.06em] uppercase">
          <span aria-hidden className="bg-ink-500 block h-2 w-2 rounded-full" />
          {copy.header}
        </div>
        <div className="flex flex-col gap-2.5">
          <div className={cn("px-3.5 py-2.5 text-[15px] leading-[1.4]", clientBubble.in, "border-cream-300 border")}>
            {copy.ask}
          </div>
          <div className="bg-ink-600 self-end max-w-[86%] rounded-[18px_18px_6px_18px] px-3.5 py-2.5 text-[15px] leading-[1.4] text-white">
            {copy.reply}
          </div>
        </div>
      </div>

      <p className="bg-cream-50/80 text-clay-900 m-0 flex items-start gap-2.5 rounded-[18px] px-4 py-3 text-[15px] leading-[1.45] font-medium">
        <span
          aria-hidden
          className="bg-clay-600 mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full text-[11px] text-white"
        >
          ✕
        </span>
        {copy.verdict}
      </p>
    </div>
  );
}
