import type { ReactNode } from "react";

import { cn } from "@/lib/cn";
import type { ChatMessage } from "@/lib/dictionary";

/** A client's WhatsApp thread: the client on the left, the Front Desk in clay. */
export const clientBubble = {
  in: "bg-white text-ink-950 self-start max-w-[84%] rounded-[18px_18px_18px_6px] shadow-[0_1px_1px_rgba(46,43,37,0.08)]",
  out: "bg-clay-500 text-white self-end max-w-[86%] rounded-[18px_18px_6px_18px]",
} as const;

type ChatBubbleProps = {
  visible: boolean;
  /**
   * Take no space until shown, so a thread anchored to the bottom grows
   * upwards like a real chat. Uses the `hidden` attribute, which the no-JS
   * stylesheet undoes via `rv-jsb`.
   */
  collapse?: boolean;
  className?: string;
  children: ReactNode;
};

/**
 * A message bubble that pops in when the thread's playback reaches it. While
 * hidden it carries `rv-js`, which the no-JS stylesheet in the root layout
 * overrides so a reader without JavaScript sees the finished thread.
 */
export function ChatBubble({ visible, collapse = false, className, children }: ChatBubbleProps) {
  return (
    <div
      hidden={collapse && !visible}
      className={cn(
        collapse && "rv-jsb",
        "px-3.5 py-2.5 text-[14.5px] leading-[1.4] transition-[opacity,transform] duration-[450ms] ease-[cubic-bezier(0.2,0.8,0.2,1)]",
        visible
          ? "translate-y-0 scale-100 opacity-100"
          : "rv-js pointer-events-none translate-y-[10px] scale-[0.98] opacity-0",
        className,
      )}
    >
      {children}
    </div>
  );
}

/**
 * The body of one client-thread message: plain text, a voice note, or text
 * carrying a payment link. Shared by the hero phone and the roles switcher.
 */
export function MessageBody({
  message,
  voiceLabel,
  playing = false,
}: {
  message: ChatMessage;
  voiceLabel?: string;
  playing?: boolean;
}) {
  if (message.voice) {
    return <VoiceNote duration={message.voice} caption={message.text} label={voiceLabel} playing={playing} />;
  }

  return (
    <>
      {message.text}
      {message.link && <LinkPreview title={message.link.title} url={message.link.url} />}
    </>
  );
}

/** Heights of the waveform bars, fixed so server and client agree. */
const WAVE = [5, 9, 14, 8, 17, 11, 6, 13, 18, 10, 7, 15, 12, 8, 16, 9, 5, 11, 14, 7, 10, 6];

/**
 * A WhatsApp voice note: play button, waveform, length. The caption under it
 * is what the note says, so the demo reads without sound.
 */
export function VoiceNote({
  duration,
  caption,
  label,
  playing = false,
  tone = "clay",
}: {
  duration: string;
  caption: string;
  label?: string;
  playing?: boolean;
  tone?: "clay" | "ink";
}) {
  const onClay = tone === "clay";

  return (
    <div className="flex min-w-[200px] flex-col gap-1.5">
      <div className="flex items-center gap-2.5">
        <span
          aria-hidden
          className={cn(
            "flex h-8 w-8 flex-none items-center justify-center rounded-full",
            onClay ? "bg-white/90" : "bg-clay-500",
          )}
        >
          {playing ? (
            <span className="flex gap-[3px]">
              <span className={cn("block h-2.5 w-[3px] rounded-full", onClay ? "bg-clay-600" : "bg-white")} />
              <span className={cn("block h-2.5 w-[3px] rounded-full", onClay ? "bg-clay-600" : "bg-white")} />
            </span>
          ) : (
            <span
              className={cn(
                "ml-0.5 block h-0 w-0 border-y-[6px] border-l-[9px] border-y-transparent",
                onClay ? "border-l-clay-600" : "border-l-white",
              )}
            />
          )}
        </span>

        <span aria-hidden className="flex h-[22px] flex-1 items-center gap-[2px]">
          {WAVE.map((height, index) => (
            <span
              key={index}
              className={cn(
                "block w-[3px] flex-none rounded-full",
                onClay ? "bg-white/80" : "bg-cream-400",
                playing && "rv-animated",
              )}
              style={{
                height,
                animation: playing ? `rv-wave 0.9s ${index * 45}ms ease-in-out infinite` : undefined,
              }}
            />
          ))}
        </span>

        <span className={cn("text-[12px] tabular-nums", onClay ? "text-white/80" : "text-ink-600")}>
          {duration}
        </span>
      </div>

      <span className={cn("text-[12.5px] leading-[1.35] italic", onClay ? "text-white/90" : "text-ink-700")}>
        {caption}
      </span>
      {label && (
        <span className={cn("text-[11px] font-semibold", onClay ? "text-clay-100" : "text-ink-600")}>
          🎙 {label}
        </span>
      )}
    </div>
  );
}

/** WhatsApp's preview card for the Square payment link. */
export function LinkPreview({ title, url }: { title: string; url: string }) {
  return (
    <span className="mt-2 flex items-center gap-2.5 overflow-hidden rounded-[12px] bg-white/95 p-2 text-left">
      <span
        aria-hidden
        className="bg-ink-950 flex h-9 w-9 flex-none items-center justify-center rounded-[8px]"
      >
        <span className="block h-3.5 w-3.5 rounded-[3px] border-2 border-white" />
      </span>
      <span className="flex min-w-0 flex-col">
        <span className="text-ink-950 truncate text-[13px] font-semibold">{title}</span>
        <span className="text-ink-600 truncate text-[12px]">{url}</span>
      </span>
    </span>
  );
}

/** The three bouncing dots shown while someone composes a message. */
export function TypingIndicator({
  visible,
  side = "out",
}: {
  visible: boolean;
  side?: "in" | "out";
}) {
  return (
    <div
      aria-hidden
      className={cn(
        "flex gap-1 rounded-full px-3.5 py-[11px] transition-opacity duration-300",
        side === "out" ? "bg-clay-100 self-end" : "self-start bg-white",
        visible ? "opacity-100" : "h-0 overflow-hidden py-0 opacity-0",
      )}
    >
      {[0, 150, 300].map((delay) => (
        <span
          key={delay}
          className={cn(
            "rv-animated block h-1.5 w-1.5 rounded-full",
            side === "out" ? "bg-clay-600" : "bg-ink-500",
          )}
          style={{ animation: `rv-dot 1.1s ${delay}ms infinite` }}
        />
      ))}
    </div>
  );
}
