"use client";

import { useRef } from "react";
import type { RefObject } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type Options = {
  /** Stagger between successive `[data-reveal]` items (seconds). */
  stagger?: number;
  /** Duration of the fade+rise tween (seconds). */
  duration?: number;
  /** Delay before the first item enters (seconds). */
  delay?: number;
  /** ScrollTrigger start position. Ignored when `immediate` is true. */
  start?: string;
  /** Fire on mount instead of on scroll — for above-the-fold content. */
  immediate?: boolean;
  /** Dependency list — re-runs the reveal when any value changes. Use for
   *  branches that mount conditionally (e.g. viewport-driven layout swaps). */
  deps?: React.DependencyList;
};

/**
 * Reveal children of a scoped element on entry. Each animatable element inside
 * the scope must carry a `data-reveal` attribute (see globals.css for the
 * paired pre-hide rule). Elements fade + rise with an ease-out exponential
 * curve, honouring `prefers-reduced-motion`.
 */
export function useReveal<T extends HTMLElement>({
  stagger = 0.14,
  duration = 1.0,
  delay = 0,
  start = "top 85%",
  immediate = false,
  deps = [],
}: Options = {}): RefObject<T | null> {
  const scope = useRef<T>(null);

  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;
      const items = root.querySelectorAll<HTMLElement>("[data-reveal]");
      if (!items.length) return;

      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) {
        gsap.set(items, { clearProps: "all" });
        return;
      }

      // If the layout.tsx safety-net timer already unlocked content (bundle
      // was slow), leave the items visible instead of hiding-then-revealing.
      if (!document.documentElement.classList.contains("reveal-pending")) {
        gsap.set(items, { clearProps: "all" });
        return;
      }

      // Start from the CSS pre-hide baseline. Explicit gsap.set guarantees the
      // tween begins from a known state even after a branch remount.
      gsap.set(items, { opacity: 0, y: 40 });

      const tween: gsap.TweenVars = {
        opacity: 1,
        y: 0,
        duration,
        ease: "expo.out",
        stagger: { each: stagger, from: "start" },
        delay,
      };

      if (!immediate) {
        tween.scrollTrigger = { trigger: root, start, once: true };
      }

      gsap.to(items, tween);
    },
    { scope: scope as RefObject<HTMLElement>, dependencies: [...deps] }
  );

  return scope;
}
