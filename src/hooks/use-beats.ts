"use client";

import { useEffect, useState, type RefObject } from "react";

import { useInView } from "./use-in-view";
import { useReducedMotion } from "./use-reduced-motion";

type Options = {
  /** How long the finished state rests before the loop starts over. */
  hold?: number;
  threshold?: number;
};

/**
 * A looping storyboard for the small demos. `beats[i]` is how long to wait
 * before step `i + 1`; the hook returns how many steps have happened. It
 * starts when the element scrolls into view and restarts after `hold`.
 *
 * Reduced motion skips straight to the last step and stays there, so every
 * demo still shows its finished state.
 */
export function useBeats(
  ref: RefObject<Element | null>,
  beats: readonly number[],
  { hold = 3200, threshold = 0.35 }: Options = {},
): number {
  const reduced = useReducedMotion();
  const started = useInView(ref, { threshold });
  const [step, setStep] = useState(0);

  // The beats are static per demo; their joined value keys the effect.
  const key = beats.join(",");

  useEffect(() => {
    if (reduced || !started) return;

    const durations = key.split(",").map(Number);
    let timer: ReturnType<typeof setTimeout>;
    let index = 0;

    const next = () => {
      if (index < durations.length) {
        timer = setTimeout(() => {
          index += 1;
          setStep(index);
          next();
        }, durations[index]);
      } else {
        timer = setTimeout(() => {
          index = 0;
          setStep(0);
          next();
        }, hold);
      }
    };

    next();
    return () => clearTimeout(timer);
  }, [reduced, started, key, hold]);

  return reduced ? beats.length : step;
}
