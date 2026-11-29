"use client";

import { AnimatePresence, motion } from "motion/react";
import { useRef, useState, type KeyboardEvent } from "react";

import { ChatBubble, MessageBody, TypingIndicator, clientBubble } from "@/components/ui/chat-bubble";
import { ChatHeader, Phone } from "@/components/ui/phone";
import { Mascot } from "@/components/ui/mascot";
import { useChatPlayback } from "@/hooks/use-chat-playback";
import { cn } from "@/lib/cn";
import type { ClientChat, Dictionary, Role, Scene } from "@/lib/dictionary";
import { NudgeDemo } from "./nudge-demo";

type Roles = Dictionary["roles"];

/**
 * A row of jobs as chips, the chosen one explained on the left and played on
 * a phone on the right. Proper tabs: arrow keys move between chips, and the
 * phone remounts on each switch so its demo starts from the top.
 */
export function RolesSwitcher({ roles }: { roles: Roles }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const scene = roles.scenes[active];
  const role = roles.items[scene.role];

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const last = roles.scenes.length - 1;
    const moves: Record<string, number> = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    };
    const next = moves[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[1fr_minmax(0,420px)] lg:gap-16">
      <div className="min-w-0">
        <div
          role="tablist"
          aria-label={roles.tablistLabel}
          onKeyDown={onKeyDown}
          className="rv-no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0"
        >
          {roles.scenes.map((item, index) => {
            const selected = index === active;
            const itemRole = roles.items[item.role];
            return (
              <button
                key={item.chip}
                ref={(el) => {
                  tabs.current[index] = el;
                }}
                type="button"
                role="tab"
                id={`role-tab-${index}`}
                aria-selected={selected}
                aria-controls="role-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(index)}
                className={cn(
                  "flex flex-none cursor-pointer items-center gap-2 rounded-full border py-1.5 pr-4 pl-1.5 text-[14.5px] font-medium whitespace-nowrap transition-colors duration-200",
                  selected
                    ? "border-ink-950 bg-ink-950 text-cream-50"
                    : "border-cream-400 text-ink-800 hover:border-ink-600 bg-white",
                )}
              >
                <Mascot role={itemRole.key} size={24} track={selected} />
                {item.chip}
              </button>
            );
          })}
        </div>

        <div id="role-panel" role="tabpanel" aria-labelledby={`role-tab-${active}`} className="mt-8">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.28, ease: [0.2, 0.7, 0.2, 1] }}
            >
              <RoleTag role={role} badges={roles.badges} />
              <h3 className="mt-4 mb-0 text-[28px] leading-[1.1] font-semibold tracking-[-0.03em] text-balance sm:text-[36px]">
                {scene.title}
              </h3>
              <p className="text-ink-700 mt-3 mb-0 max-w-[30em] text-[16.5px] leading-[1.5] text-pretty sm:text-[18px]">
                {scene.body}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <ScenePhone key={active} scene={scene} role={role} soonNote={roles.soonNote} />
    </div>
  );
}

function RoleTag({ role, badges }: { role: Role; badges: Roles["badges"] }) {
  const available = role.status === "available";

  return (
    <div className="flex flex-wrap items-center gap-2.5 text-[13.5px]">
      <span className="font-semibold">{role.name}</span>
      {role.price && <span className="text-ink-600">{role.price}</span>}
      <span
        className={cn(
          "rounded-full px-2.5 py-0.5 text-[12px] font-medium",
          available ? "bg-sage-100 text-sage-700" : "bg-butter-100 text-ink-800",
        )}
      >
        {available ? badges.available : badges.soon}
      </span>
    </div>
  );
}

function ScenePhone({ scene, role, soonNote }: { scene: Scene; role: Role; soonNote: string }) {
  const { demo } = scene;
  const telegram = demo.kind === "nudge";

  return (
    <Phone
      screen={telegram ? "bg-ink-900" : demo.kind === "soon" ? "bg-butter-100" : "bg-cream-100"}
      className="mx-auto h-[540px] w-full max-w-[340px] lg:h-[600px]"
    >
      {demo.kind === "client-chat" && <ClientThread chat={demo} />}

      {demo.kind === "nudge" && (
        <>
          <ChatHeader
            dark
            name={`Runvo ${role.name}`}
            status={demo.header}
            avatar={<Mascot role={role.key} size={36} />}
          />
          <div className="flex min-h-0 flex-1 flex-col px-3 pt-3 pb-4">
            <NudgeDemo link={demo.link} steps={demo.steps} />
          </div>
        </>
      )}

      {demo.kind === "soon" && (
        <div className="flex flex-1 flex-col items-center justify-center gap-5 px-8 text-center">
          <Mascot role="marketer" size={140} pokeable />
          <p className="text-ink-800 m-0 text-[15px] font-medium">{soonNote}</p>
        </div>
      )}
    </Phone>
  );
}

/** A client's WhatsApp thread, answered by the Front Desk. */
function ClientThread({ chat }: { chat: ClientChat }) {
  const ref = useRef<HTMLDivElement>(null);
  const { revealed, typing } = useChatPlayback(ref, {
    messages: chat.thread,
    typingIndicator: true,
  });

  return (
    <>
      <ChatHeader initials={chat.initials} name={chat.contact} status={chat.channel} />
      <div ref={ref} className="flex min-h-0 flex-1 flex-col justify-end gap-2 overflow-hidden px-3 pb-4">
        {chat.thread.map((message, index) => (
          <ChatBubble key={index} visible={revealed[index]} collapse className={clientBubble[message.side]}>
            <MessageBody message={message} />
          </ChatBubble>
        ))}
        <TypingIndicator visible={typing} />
      </div>
    </>
  );
}
