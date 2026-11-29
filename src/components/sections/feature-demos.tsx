"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { ChatBubble, LinkPreview, TypingIndicator, VoiceNote, clientBubble } from "@/components/ui/chat-bubble";
import { Mascot } from "@/components/ui/mascot";
import { SquareDay } from "@/components/ui/square-day";
import { useBeats } from "@/hooks/use-beats";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/cn";
import type { Dictionary } from "@/lib/dictionary";

type Features = Dictionary["features"];

/** The ink well every bento demo plays in; the thread hangs off its bottom. */
function Well({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "bg-ink-950 relative flex h-[248px] flex-col justify-end gap-2 overflow-hidden rounded-[20px] p-4",
        className,
      )}
    >
      {children}
    </div>
  );
}

function Pill({ visible, children, className }: { visible: boolean; children: ReactNode; className?: string }) {
  return (
    <div
      hidden={!visible}
      className={cn(
        "rv-js w-fit items-center gap-2 rounded-full px-3 py-1 text-[12px] font-medium",
        visible && "flex",
        className,
      )}
    >
      {children}
    </div>
  );
}

/** A client arrives from an ad; the reply carries that ad's offer. */
export function CampaignDemo({ copy }: { copy: Features["campaign"] }) {
  const ref = useRef<HTMLDivElement>(null);
  const step = useBeats(ref, [400, 600, 600, 1100]);

  return (
    <div ref={ref}>
      <Well>
        <Pill visible={step >= 1} className="bg-butter-300 text-ink-950 self-start">
          <span aria-hidden>📣</span>
          {copy.tag}
        </Pill>
        <ChatBubble visible={step >= 2} className={clientBubble.in}>
          {copy.ask}
        </ChatBubble>
        <TypingIndicator visible={step === 3} />
        <ChatBubble visible={step >= 4} collapse className={clientBubble.out}>
          {copy.reply}
        </ChatBubble>
      </Well>
    </div>
  );
}

/** A first-timer's question, answered with the owner's recorded voice note. */
export function VoiceDemo({ copy }: { copy: Features["voice"] }) {
  const ref = useRef<HTMLDivElement>(null);
  const step = useBeats(ref, [500, 900, 700, 3400]);

  return (
    <div ref={ref}>
      <Well>
        <ChatBubble visible={step >= 1} collapse className={clientBubble.in}>
          {copy.ask}
        </ChatBubble>
        <div
          className={cn(
            "text-cream-400 mt-1 flex items-center gap-2 self-end text-[12px] transition-opacity duration-300",
            step >= 2 ? "opacity-100" : "opacity-0",
          )}
        >
          <span
            aria-hidden
            className="bg-clay-200 text-clay-900 flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-semibold"
          >
            {copy.from.slice(0, 1)}
          </span>
          {copy.from}
        </div>
        <ChatBubble visible={step >= 2} collapse className={cn(clientBubble.out, "max-w-[92%]")}>
          <VoiceNote duration={copy.duration} caption={copy.caption} playing={step === 3} />
        </ChatBubble>
      </Well>
    </div>
  );
}

/** A Square link goes out; a moment later it's paid. */
export function DepositDemo({ copy }: { copy: Features["deposit"] }) {
  const ref = useRef<HTMLDivElement>(null);
  const step = useBeats(ref, [500, 1900, 900]);
  const paid = step >= 2;

  return (
    <div ref={ref}>
      <Well>
        <ChatBubble visible={step >= 1} className={clientBubble.out}>
          {copy.message}
          <LinkPreview title={copy.linkTitle} url={copy.url} />
        </ChatBubble>

        <div
          className={cn(
            "flex items-center gap-2 self-end rounded-full px-3 py-1 text-[12px] font-medium transition-colors duration-500",
            paid ? "bg-sage-200 text-sage-700" : "bg-ink-800 text-cream-400",
          )}
        >
          <span
            aria-hidden
            className={cn(
              "block h-2 w-2 rounded-full transition-colors duration-500",
              paid ? "bg-sage-500" : "bg-butter-300",
            )}
          />
          {paid ? copy.paid : copy.pending}
        </div>

        <AnimatePresence>
          {step >= 3 && (
            <motion.div
              key="notice"
              className="bg-ink-800 text-cream-50 absolute inset-x-3 top-3 flex items-center gap-2.5 rounded-[16px] p-2.5 text-[12.5px]"
              initial={{ y: -60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -60, opacity: 0 }}
              transition={{ type: "spring", stiffness: 380, damping: 30 }}
            >
              <Mascot role="desk" state="booked" size={24} />
              💳 {copy.notice}
            </motion.div>
          )}
        </AnimatePresence>
      </Well>
    </div>
  );
}

/**
 * The one demo a visitor drives: flip the language and the same question is
 * answered in it. It flips itself every few seconds until someone touches it.
 */
export function LanguageDemo({ copy }: { copy: Features["language"] }) {
  const [index, setIndex] = useState(0);
  const [touched, setTouched] = useState(false);
  const reduced = useReducedMotion();
  const thread = copy.threads[index];

  useEffect(() => {
    if (touched || reduced) return;
    const timer = setInterval(() => setIndex((current) => (current === 0 ? 1 : 0)), 4200);
    return () => clearInterval(timer);
  }, [touched, reduced]);

  return (
    <Well className="justify-between">
      <div
        role="radiogroup"
        aria-label={copy.label}
        className="bg-ink-800 flex self-center rounded-full p-1"
      >
        {copy.options.map((option, optionIndex) => {
          const selected = optionIndex === index;
          return (
            <button
              key={option}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => {
                setTouched(true);
                setIndex(optionIndex);
              }}
              className={cn(
                "cursor-pointer rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors duration-300",
                selected ? "bg-cream-50 text-ink-950" : "text-cream-400 hover:text-cream-50",
              )}
            >
              {option}
            </button>
          );
        })}
      </div>

      <div className="flex flex-col gap-2" key={index}>
        <motion.div
          className={cn("px-3.5 py-2.5 text-[14.5px] leading-[1.4]", clientBubble.in)}
          initial={reduced ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          {thread.ask}
        </motion.div>
        <motion.div
          className={cn("flex flex-col px-3.5 py-2.5 text-[14.5px] leading-[1.4]", clientBubble.out)}
          initial={reduced ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.45 }}
        >
          {thread.reply}
        </motion.div>
      </div>
    </Well>
  );
}

/** A regular writes; it greets her by name and knows her usual. */
export function ReturningDemo({ copy }: { copy: Features["returning"] }) {
  const ref = useRef<HTMLDivElement>(null);
  const step = useBeats(ref, [400, 600, 1100]);

  return (
    <div ref={ref}>
      <Well>
        <Pill visible={step >= 1} className="bg-sage-200 text-sage-700 self-start">
          <span aria-hidden>↺</span>
          {copy.tag}
        </Pill>
        <ChatBubble visible={step >= 2} className={clientBubble.in}>
          {copy.ask}
        </ChatBubble>
        <ChatBubble visible={step >= 3} className={clientBubble.out}>
          {copy.reply}
        </ChatBubble>
      </Well>
    </div>
  );
}

/** Thursday in Square, before and after the booking lands. */
export function SquareDemo({ copy }: { copy: Features["square"] }) {
  const ref = useRef<HTMLDivElement>(null);
  const step = useBeats(ref, [1300]);

  return (
    <div ref={ref}>
      <Well className="justify-center">
        <SquareDay day={copy.day} slots={copy.slots} newLabel={copy.newLabel} booked={step >= 1} />
      </Well>
    </div>
  );
}
