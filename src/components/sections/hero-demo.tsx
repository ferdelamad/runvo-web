"use client";

import { AnimatePresence, motion } from "motion/react";
import { useRef } from "react";

import { ChatBubble, MessageBody, TypingIndicator, clientBubble } from "@/components/ui/chat-bubble";
import { ChatHeader, Phone } from "@/components/ui/phone";
import { Mascot, type MascotState } from "@/components/ui/mascot";
import { SquareDay } from "@/components/ui/square-day";
import { useBeats } from "@/hooks/use-beats";
import { cn } from "@/lib/cn";
import type { Dictionary } from "@/lib/dictionary";

/**
 * The whole booking in one loop, from the owner's side of the glass:
 *
 *  1–2  Ana sends two messages in a row
 *  3    Runvo waits for her to finish
 *  4–5  the intro voice note in Yaz's voice
 *  6–7  real openings and the real price
 *  8    "4:30 please"
 *  9–10 booked, with the Square deposit link
 *  11   the deposit is paid
 *
 * `beats[i]` is the wait before step i + 1.
 */
const BEATS = [700, 900, 700, 1500, 700, 2000, 700, 1500, 800, 700, 1700] as const;

/** The step at which each message in the thread appears. */
const SHOW_AT = [1, 2, 5, 7, 8, 10];
const TYPING_AT = [4, 6, 9];
const WAITING_AT = 3;
const BOOKED_AT = 10;
const PAID_AT = 11;

export function HeroDemo({
  chat,
  square,
}: {
  chat: Dictionary["frontDesk"];
  square: Dictionary["features"]["square"];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const step = useBeats(ref, BEATS, { hold: 4200, threshold: 0.2 });

  const booked = step >= BOOKED_AT;
  // The mascot in the chat header acts out the turn as it plays.
  const mood: MascotState = booked
    ? "booked"
    : TYPING_AT.includes(step)
      ? "thinking"
      : step <= WAITING_AT
        ? "listening"
        : "idle";
  const paid = step >= PAID_AT;
  const clientTyping = step < 2;

  return (
    <div ref={ref} className="relative">
      {/* Desktop: the calendar and the owner's Telegram flank the phone. */}
      <div
        aria-hidden
        className="absolute top-[18%] left-1 hidden w-[210px] md:block lg:left-[2%] lg:w-[280px] xl:left-[5%] xl:w-[300px]"
      >
        <StageLabel>{chat.calendarHeader}</StageLabel>
        <SquareDay
          day={square.day}
          slots={square.slots}
          newLabel={square.newLabel}
          booked={booked}
          badge={paid ? "$15 ✓" : undefined}
          className="shadow-[0_20px_40px_-20px_rgba(0,0,0,0.5)]"
        />
      </div>

      <div className="absolute top-[30%] right-1 hidden w-[210px] md:block lg:right-[2%] lg:w-[280px] xl:right-[5%] xl:w-[300px]">
        <StageLabel>{chat.notices.header}</StageLabel>
        <div className="flex flex-col gap-2.5">
          <Notice visible={booked} title={chat.notices.booked.title} body={chat.notices.booked.body} time={chat.notices.time} />
          <Notice visible={paid} title={chat.notices.paid.title} body={chat.notices.paid.body} time={chat.notices.time} />
        </div>
      </div>

      {/* On a phone the frame shrinks to whatever is left of the first screen
          under the headline, so the whole conversation is visible on arrival. */}
      <Phone className="relative mx-auto h-[clamp(420px,calc(100svh-360px),600px)] w-full max-w-[330px] sm:h-[600px] sm:max-w-[350px]">
        <ChatHeader
          initials={chat.initials}
          name={chat.contact}
          status={clientTyping ? chat.typing : chat.channel}
          aside={
            <span className="text-sage-600 bg-sage-100 flex items-center gap-1.5 rounded-full py-1 pr-2.5 pl-1 text-[11px] font-semibold">
              <Mascot role="desk" state={mood} size={20} />
              Runvo
            </span>
          }
        />

        {/* The owner's notification drops over the chat on a phone, where
            the side cards don't fit. */}
        <AnimatePresence>
          {paid && (
            <motion.div
              key="toast"
              className="absolute inset-x-2.5 top-2 z-30 md:hidden"
              initial={{ y: -80, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -80, opacity: 0 }}
              transition={{ type: "spring", stiffness: 380, damping: 30 }}
            >
              <div className="bg-ink-900 text-cream-50 flex items-start gap-2.5 rounded-[22px] p-3 shadow-lg">
                <Mascot role="desk" state="booked" size={30} track={false} />
                <div className="min-w-0 flex-1 text-[12.5px] leading-snug">
                  <div className="flex justify-between gap-2">
                    <strong className="font-semibold">{chat.notices.paid.title}</strong>
                    <span className="text-cream-500">{chat.notices.time}</span>
                  </div>
                  <div className="text-cream-300 truncate">{chat.notices.paid.body}</div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex min-h-0 flex-1 flex-col justify-end gap-2 overflow-hidden px-3 pb-4">
          {chat.thread.map((message, index) => {
            const at = SHOW_AT[index] ?? 0;
            return (
              <ChatBubble
                key={index}
                visible={step >= at}
                collapse
                className={clientBubble[message.side]}
              >
                <MessageBody
                  message={message}
                  voiceLabel={chat.voiceLabel}
                  playing={message.voice !== undefined && (step === 5 || step === 6)}
                />
              </ChatBubble>
            );
          })}

          <div
            className={cn(
              "bg-ink-950/75 text-cream-100 self-center rounded-full px-3 py-1 text-[11.5px] font-medium transition-opacity duration-300",
              step === WAITING_AT ? "opacity-100" : "hidden opacity-0",
            )}
          >
            {chat.waiting}
          </div>

          <TypingIndicator visible={TYPING_AT.includes(step)} />

          <div
            className={cn(
              "bg-sage-100 text-sage-700 flex items-center gap-2.5 rounded-[16px] px-3.5 py-2.5 text-[13px] leading-snug transition-[opacity,transform] duration-500",
              paid ? "translate-y-0 opacity-100" : "rv-js translate-y-2 opacity-0",
            )}
            hidden={!paid}
          >
            <span aria-hidden className="bg-sage-500 flex h-5 w-5 flex-none items-center justify-center rounded-full text-[11px] text-white">
              ✓
            </span>
            <span>
              <strong className="font-semibold">{chat.paidTitle}</strong>
              <br />
              {chat.paidDetail}
            </span>
          </div>
        </div>
      </Phone>

      <p className="text-cream-400 mx-auto mt-5 mb-0 max-w-[330px] text-center text-[13px]">
        {chat.footnote}
      </p>
    </div>
  );
}

function StageLabel({ children }: { children: string }) {
  return (
    <div className="text-cream-500 mb-2.5 flex items-center gap-2 text-[12px] font-medium tracking-[0.04em] uppercase">
      <span aria-hidden className="bg-sage-400 block h-1.5 w-1.5 rounded-full" />
      {children}
    </div>
  );
}

function Notice({
  visible,
  title,
  body,
  time,
}: {
  visible: boolean;
  title: string;
  body: string;
  time: string;
}) {
  return (
    <div
      className={cn(
        "bg-ink-800 text-cream-50 flex items-start gap-3 rounded-[18px] p-3.5 transition-[opacity,transform] duration-500 ease-[var(--ease-out-snap)]",
        visible ? "translate-x-0 opacity-100" : "rv-js translate-x-4 opacity-0",
      )}
    >
      <Mascot role="desk" state="booked" size={30} />
      <div className="min-w-0 flex-1 text-[13px] leading-snug">
        <div className="flex justify-between gap-2">
          <strong className="font-semibold">{title}</strong>
          <span className="text-cream-500">{time}</span>
        </div>
        <div className="text-cream-300">{body}</div>
      </div>
    </div>
  );
}
