"use client";

import { useEffect, useId, useRef, useState, type CSSProperties } from "react";

import { cn } from "@/lib/cn";
import type { RoleKey } from "@/lib/dictionary";

/**
 * Gota, Runvo's mascot. One character in three bodies, one per role:
 *
 *  - Front Desk: a clay blob
 *  - Assistant: a sage square
 *  - Marketer: a butter drop, asleep until it is built
 *
 * "Suave" style: no ink outline, each body edged in a darker tone of its own
 * colour, ink pill eyes, and the "Curva" mouth (a thin line in every state).
 *
 * The eyes follow the pointer on a spring, all mascots sharing one
 * animation loop. Blinks, breathing and state moves are CSS keyframes in
 * globals.css (`.rv-mascot`), so reduced motion stops them in one place.
 */

export type MascotState =
  | "idle"
  /** The client is still typing: looks toward the bubble, dashed outline. */
  | "listening"
  /** Checking prices and Square. */
  | "thinking"
  /** Not on the menu: handing the chat to the owner. */
  | "unsure"
  /** Booked and paid. */
  | "booked"
  /** Poked. */
  | "surprised"
  | "sleep";

const INK = "#201e1d";

const BODIES: Record<RoleKey, { path: string; fill: string; edge: string; face: Face }> = {
  desk: {
    path: "M60 16C88 16 104 38 106 64C108 92 96 104 60 104C24 104 12 92 14 64C16 38 32 16 60 16Z",
    fill: "var(--color-clay-500)",
    edge: "var(--color-clay-700)",
    face: { x1: 49, x2: 71, ey: 56, my: 76 },
  },
  assistant: {
    path: "M36 18H84C98 18 104 26 104 40V90C104 100 98 104 88 104H32C22 104 16 100 16 90V40C16 26 22 18 36 18Z",
    fill: "var(--color-sage-400)",
    edge: "var(--color-sage-600)",
    face: { x1: 49, x2: 71, ey: 58, my: 78 },
  },
  marketer: {
    path: "M60 10C74 30 102 50 102 74C102 94 84 106 60 106C36 106 18 94 18 74C18 50 46 30 60 10Z",
    fill: "var(--color-butter-300)",
    edge: "#b8932a",
    face: { x1: 50, x2: 70, ey: 70, my: 88 },
  },
};

type Face = { x1: number; x2: number; ey: number; my: number };

/** Where a state fixes the gaze, as a fraction of the eyes' travel. */
const FIXED_GAZE: Partial<Record<MascotState, [number, number]>> = {
  listening: [1, -0.15],
  thinking: [-0.8, -1],
  unsure: [0, 0.35],
};

type MascotProps = {
  role: RoleKey;
  /** Defaults to idle, or asleep for the Marketer. */
  state?: MascotState;
  /** Width and height in px. Omit to fill the parent (e.g. sized in `em`). */
  size?: number;
  /**
   * Drop the state props (typing bubble, sparkle…) and crop to the body.
   * Defaults to on at 48px and under, where props would only be noise.
   */
  bare?: boolean;
  /** Eyes follow the pointer. On by default. */
  track?: boolean;
  /** A tap squashes it and shows the surprised face for a moment. */
  pokeable?: boolean;
  /** Overrides the body colour, e.g. a light Front Desk on a clay panel. */
  fill?: string;
  className?: string;
};

export function Mascot({
  role,
  state,
  size,
  bare,
  track = true,
  pokeable = false,
  fill,
  className,
}: MascotProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [poked, setPoked] = useState(false);
  const seed = useSeed();

  const resting: MascotState = state ?? (role === "marketer" ? "sleep" : "idle");
  const shown: MascotState = poked ? "surprised" : resting;
  const noProps = bare ?? (size !== undefined && size <= 48);
  const body = BODIES[role];
  const gaze = FIXED_GAZE[shown];

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || !track) return;
    return follow(svg);
  }, [track]);

  useEffect(() => {
    if (!poked) return;
    const timer = setTimeout(() => setPoked(false), 900);
    return () => clearTimeout(timer);
  }, [poked]);

  const blink: CSSProperties = {
    animationDuration: `${4.6 + (seed % 24) / 10}s`,
    animationDelay: `${-((seed * 7) % 50) / 10}s`,
  };

  return (
    <svg
      ref={svgRef}
      aria-hidden
      viewBox={noProps ? "6 4 108 108" : "-8 -14 136 136"}
      width={size ?? "100%"}
      height={size ?? "100%"}
      onClick={pokeable ? () => setPoked(true) : undefined}
      className={cn(
        "rv-mascot block flex-none overflow-visible",
        `rv-st-${shown}`,
        poked && "rv-poked",
        pokeable && "cursor-pointer",
        className,
      )}
    >
      {!noProps && <ellipse cx="60" cy="112" rx="30" ry="3.6" fill={INK} opacity=".08" />}
      {/* Keyed by state so the poke and hop animations restart on change. */}
      <g className="rv-body" key={poked ? "poked" : "rest"}>
        <path
          d={body.path}
          fill={fill ?? body.fill}
          stroke={body.edge}
          strokeWidth="3.2"
          strokeLinejoin="round"
          strokeDasharray={shown === "listening" ? "7 6" : undefined}
        />
        <g className="rv-face">{mouth(shown, 60, body.face.my)}</g>
        {eyes(shown, body.face, blink, gaze)}
        {!noProps && props(shown)}
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ face */

function line(d: string, width = 2, opacity = 0.75) {
  return (
    <path
      d={d}
      fill="none"
      stroke={INK}
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
      opacity={opacity}
    />
  );
}

/** The Curva set: every state is a single thin line. */
function mouth(state: MascotState, x: number, y: number) {
  switch (state) {
    case "idle":
    case "listening":
      return line(`M${x - 3.5} ${y} Q${x} ${y + 2.6} ${x + 3.5} ${y}`);
    case "thinking":
      return line(`M${x - 3} ${y + 1.2} H${x + 3}`);
    case "unsure":
      return line(`M${x - 5} ${y + 1.4} q1.25 -2.2 2.5 0 t2.5 0 t2.5 0 t2.5 0`);
    case "booked":
      return line(`M${x - 5} ${y - 0.5} Q${x} ${y + 4.5} ${x + 5} ${y - 0.5}`, 2.2, 0.8);
    case "surprised":
      return line(`M${x} ${y - 0.6} a2 2.4 0 1 0 0.01 0`, 1.8);
    case "sleep":
      return line(`M${x - 2.5} ${y + 1.5} H${x + 2.5}`);
  }
}

function pill(cx: number, cy: number, w: number, h: number, rotate = 0) {
  return (
    <rect
      x={cx - w / 2}
      y={cy - h / 2}
      width={w}
      height={h}
      rx={w / 2}
      fill={INK}
      transform={rotate ? `rotate(${rotate} ${cx} ${cy})` : undefined}
    />
  );
}

const PILLS: Partial<Record<MascotState, [number, number, number]>> = {
  idle: [9, 18, 0],
  listening: [9, 18, 0],
  thinking: [9, 14, 0],
  unsure: [9, 15, 12],
  surprised: [10.5, 22, 0],
};

function eyes(state: MascotState, f: Face, blink: CSSProperties, gaze?: [number, number]) {
  const { x1, x2, ey } = f;

  if (state === "booked" || state === "sleep") {
    // Happy arches, or closed curves for sleep.
    const d = (x: number) =>
      state === "booked"
        ? `M${x - 5} ${ey + 3} Q${x} ${ey - 5} ${x + 5} ${ey + 3}`
        : `M${x - 5} ${ey + 1} Q${x} ${ey + 5} ${x + 5} ${ey + 1}`;
    return (
      <g fill="none" stroke={INK} strokeWidth="3.3" strokeLinecap="round">
        <path d={d(x1)} />
        <path d={d(x2)} />
      </g>
    );
  }

  const [w, h, rotate] = PILLS[state] ?? [9, 18, 0];
  return (
    <g className="rv-look" data-fx={gaze?.[0]} data-fy={gaze?.[1]}>
      <g className="rv-blink" style={blink}>
        {pill(x1, ey, w, h, rotate)}
        {pill(x2, ey, w, h, -rotate)}
      </g>
    </g>
  );
}

/** The small props a state brings with it. */
function props(state: MascotState) {
  switch (state) {
    case "listening":
      return (
        <g>
          <rect x="86" y="-2" width="30" height="16" rx="8" fill="#fff" stroke={INK} strokeWidth="2" />
          {[94, 101, 108].map((cx, index) => (
            <circle
              key={cx}
              className="rv-mascot-dot"
              cx={cx}
              cy="6"
              r="1.9"
              fill={INK}
              style={{ animationDelay: `${index * 150}ms` }}
            />
          ))}
        </g>
      );
    case "thinking":
      return (
        <g>
          {[
            [24, 12, 2.2],
            [16, 3, 3],
            [7, -6, 3.8],
          ].map(([cx, cy, r], index) => (
            <circle
              key={cx}
              className="rv-mascot-pulse"
              cx={cx}
              cy={cy}
              r={r}
              fill={INK}
              style={{ animationDelay: `${index * 200}ms` }}
            />
          ))}
        </g>
      );
    case "unsure":
      return (
        <path
          d="M100 32C103 38 105 42 102 45C99 47 95 44 97 40C98 38 99 35 100 32Z"
          fill="#a9d8f2"
          stroke={INK}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      );
    case "booked":
      return (
        <path
          className="rv-mascot-spark"
          d="M102 15Q102 22 109 22Q102 22 102 29Q102 22 95 22Q102 22 102 15Z"
          fill="var(--color-butter-300)"
          stroke={INK}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      );
    case "sleep":
      return (
        <g className="rv-mascot-zz" fill={INK} fontFamily="var(--font-geist), monospace" fontWeight="500">
          <text x="92" y="18" fontSize="12">
            z
          </text>
          <text x="102" y="7" fontSize="9">
            z
          </text>
        </g>
      );
    default:
      return null;
  }
}

/* ------------------------------------------------------------- seeding */

/** A stable number per instance, so blinks don't sync and SSR matches. */
function useSeed() {
  const id = useId();
  let hash = 0;
  for (let i = 0; i < id.length; i++) hash = (hash * 31 + id.charCodeAt(i)) >>> 0;
  return hash % 1000;
}

/* --------------------------------------------------------- eye tracking */

/**
 * One rAF loop for every mascot on the page. Each one keeps its own spring,
 * so a state change (which redraws the eyes) doesn't snap them to centre.
 */
type Spring = { x: number; y: number; vx: number; vy: number };

const tracked = new Map<SVGSVGElement, Spring>();
const EYE_TRAVEL = { x: 4.2, y: 3.4 };
/** The mouth follows at this share, for a hint of depth. */
const FACE_SHARE = 0.4;
const STIFFNESS = 0.055;
const DAMPING = 0.8;

let pointer = { x: 0, y: 0 };
let lastMove = 0;
let lastWander = 0;
let frame = 0;
let listening = false;

function onPointer(event: PointerEvent) {
  pointer = { x: event.clientX, y: event.clientY };
  lastMove = performance.now();
}

function follow(svg: SVGSVGElement) {
  tracked.set(svg, { x: 0, y: 0, vx: 0, vy: 0 });

  if (!listening) {
    listening = true;
    pointer = { x: window.innerWidth / 2, y: window.innerHeight / 3 };
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("pointerdown", onPointer, { passive: true });
  }
  if (!frame) frame = requestAnimationFrame(tick);

  return () => {
    tracked.delete(svg);
    if (tracked.size === 0) {
      cancelAnimationFrame(frame);
      frame = 0;
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("pointerdown", onPointer);
      listening = false;
    }
  };
}

function tick(now: number) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // With no pointer around (phones, or a mouse at rest) the eyes wander.
  if (!reduced && now - lastMove > 3500 && now - lastWander > 2600) {
    lastWander = now;
    pointer = { x: Math.random() * window.innerWidth, y: Math.random() * window.innerHeight * 0.9 };
  }

  tracked.forEach((spring, svg) => {
    const box = svg.getBoundingClientRect();
    if (box.bottom < -50 || box.top > window.innerHeight + 50 || box.width === 0) return;

    const look = svg.querySelector<SVGGElement>(".rv-look");
    const face = svg.querySelector<SVGGElement>(".rv-face");

    let tx = 0;
    let ty = 0;
    if (look?.dataset.fx !== undefined) {
      tx = Number(look.dataset.fx);
      ty = Number(look.dataset.fy);
    } else if (!reduced) {
      const dx = pointer.x - (box.left + box.width / 2);
      const dy = pointer.y - (box.top + box.height * 0.45);
      const dist = Math.hypot(dx, dy) || 1;
      // Eased reach: barely moves up close, looks fully over from afar.
      const reach = 1 - Math.exp(-dist / 160);
      tx = (dx / dist) * reach;
      ty = (dy / dist) * reach;
    }

    if (reduced) {
      spring.x = tx;
      spring.y = ty;
    } else {
      spring.vx = (spring.vx + (tx - spring.x) * STIFFNESS) * DAMPING;
      spring.vy = (spring.vy + (ty - spring.y) * STIFFNESS) * DAMPING;
      spring.x += spring.vx;
      spring.y += spring.vy;
    }

    const ex = spring.x * EYE_TRAVEL.x;
    const ey = spring.y * EYE_TRAVEL.y;
    look?.setAttribute("transform", `translate(${ex.toFixed(3)} ${ey.toFixed(3)})`);
    face?.setAttribute(
      "transform",
      `translate(${(ex * FACE_SHARE).toFixed(3)} ${(ey * FACE_SHARE).toFixed(3)})`,
    );
  });

  frame = tracked.size ? requestAnimationFrame(tick) : 0;
}
