"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";

import { cn } from "@/lib/cn";

type Part = { text: string; accent?: boolean };

/**
 * One long sentence whose words go from faint to full as it scrolls through
 * the viewport, tied to scroll position rather than time, so reading
 * speed sets the pace. The accent part is clay.
 */
export function ScrollStatement({ parts, className }: { parts: Part[]; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.55"] });

  const words = parts.flatMap((part) =>
    part.text
      .split(/(\s+)/)
      .filter((token) => token.trim())
      .map((word) => ({ word, accent: Boolean(part.accent) })),
  );

  return (
    <p ref={ref} className={cn("m-0", className)}>
      {words.map(({ word, accent }, index) => (
        <Word
          key={index}
          progress={scrollYProgress}
          range={[index / words.length, (index + 1) / words.length]}
          still={Boolean(reduced)}
          className={accent ? "text-clay-600" : undefined}
        >
          {word}
        </Word>
      ))}
    </p>
  );
}

function Word({
  children,
  progress,
  range,
  still,
  className,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
  still: boolean;
  className?: string;
}) {
  const opacity = useTransform(progress, range, [0.16, 1]);

  return (
    <>
      <motion.span className={cn("rv-motion", className)} style={still ? undefined : { opacity }}>
        {children}
      </motion.span>{" "}
    </>
  );
}
