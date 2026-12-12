"use client";

import { useEffect, useMemo, useRef } from "react";
import { animate, motion, useInView, useMotionValue, useTransform } from "motion/react";
import { cn } from "@/lib/utils";

type Part = string | { value: number; decimals: number; grouped: boolean };

/** A figure inside a label. "2D" and "3D" are names, not figures. */
const FIGURE = /\d[\d,]*(?:\.\d+)?(?![\dD])/g;

function parse(text: string): Part[] {
  const parts: Part[] = [];
  let last = 0;
  for (const match of text.matchAll(FIGURE)) {
    const raw = match[0];
    const at = match.index ?? 0;
    if (at > last) parts.push(text.slice(last, at));
    parts.push({
      value: Number(raw.replace(/,/g, "")),
      decimals: raw.includes(".") ? raw.split(".")[1].length : 0,
      grouped: raw.includes(","),
    });
    last = at + raw.length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

function render(parts: Part[], progress: number) {
  return parts
    .map((part) => {
      if (typeof part === "string") return part;
      const n = part.value * progress;
      return part.grouped
        ? n.toLocaleString("en-IN", {
            minimumFractionDigits: part.decimals,
            maximumFractionDigits: part.decimals,
          })
        : n.toFixed(part.decimals);
    })
    .join("");
}

type Props = {
  /** the finished figure as it should read: "₹11.5 Cr", "97,707", "41 → 509" */
  text: string;
  className?: string;
  /** seconds to wait after it scrolls into view */
  delay?: number;
  /** seconds */
  duration?: number;
};

/**
 * Counts every figure in `text` up from zero once it is on screen.
 *
 * The server renders the finished figure, so crawlers and no-JS readers get the
 * real number. It drops to zero on mount, which nobody sees: every use sits
 * inside a block that is still faded out at that point.
 */
export default function CountUp({ text, className, delay = 0, duration = 1.5 }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const parts = useMemo(() => parse(text), [text]);
  const progress = useMotionValue(1);
  const shown = useTransform(progress, (p) => render(parts, p));

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    progress.set(0);
    if (!inView) return;
    const controls = animate(progress, 1, { duration, delay, ease: [0.22, 1, 0.36, 1] });
    return () => controls.stop();
  }, [inView, progress, duration, delay]);

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      <motion.span aria-hidden>{shown}</motion.span>
      <span className="sr-only">{text}</span>
    </span>
  );
}
