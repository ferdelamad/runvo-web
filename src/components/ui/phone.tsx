import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

/**
 * A phone, drawn rather than photographed: an ink bezel, a camera island and a
 * screen that clips whatever plays inside it. The screen's colour is the
 * caller's, since WhatsApp and Telegram don't share a wallpaper.
 */
export function Phone({
  children,
  screen = "bg-cream-100",
  className,
}: {
  children: ReactNode;
  screen?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "bg-ink-950 relative rounded-[44px] p-[9px] shadow-[0_30px_60px_-20px_rgba(32,30,29,0.55),0_0_0_1px_rgba(255,255,255,0.06)_inset]",
        className,
      )}
    >
      <div className={cn("relative isolate flex h-full flex-col overflow-hidden rounded-[36px]", screen)}>
        <span
          aria-hidden
          className="bg-ink-950 absolute top-2.5 left-1/2 z-20 h-[22px] w-[86px] -translate-x-1/2 rounded-full"
        />
        {children}
      </div>
    </div>
  );
}

/** The chat header under the island: avatar, name, status line, and a slot. */
export function ChatHeader({
  initials,
  name,
  status,
  dark = false,
  avatar,
  aside,
}: {
  initials?: string;
  name: string;
  status: string;
  dark?: boolean;
  /** Replaces the initials disc, e.g. with a role face. */
  avatar?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <div
      className={cn(
        "relative z-10 flex items-center gap-2.5 px-4 pt-11 pb-3",
        // Solid, not blurred: a backdrop blur escapes the screen's rounded
        // clip in Chrome and smears the top corners.
        dark ? "bg-ink-900 text-cream-50" : "bg-paper text-ink-950",
      )}
    >
      {avatar ?? (
        <span
          aria-hidden
          className="bg-clay-200 text-clay-900 flex h-9 w-9 flex-none items-center justify-center rounded-full text-[13px] font-semibold"
        >
          {initials}
        </span>
      )}
      <div className="min-w-0 flex-1">
        <div className="truncate text-[15px] leading-tight font-semibold">{name}</div>
        <div className={cn("truncate text-[12px]", dark ? "text-cream-500" : "text-ink-600")}>
          {status}
        </div>
      </div>
      {aside}
    </div>
  );
}
