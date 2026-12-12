"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useMotionValue, useTransform } from "motion/react";
import { RotateCcw } from "lucide-react";
import type { Growth, GrowthMetric } from "@/data/company-work";
import { cn } from "@/lib/utils";

function format(n: number, compact?: boolean) {
  if (!compact) return Math.round(n).toLocaleString("en-IN");
  const k = n / 1000;
  return `${k >= 100 ? Math.round(k) : k.toFixed(1)}K`;
}

function Row({
  metric,
  accent,
  beforeLabel,
  afterLabel,
  play,
  index,
}: {
  metric: GrowthMetric;
  accent: string;
  beforeLabel: string;
  afterLabel: string;
  /** 0 until the chart is on screen, then the run number */
  play: number;
  index: number;
}) {
  const { before, after, compact } = metric;
  // Starts at the finished figure so the server-rendered chart is the real one.
  const value = useMotionValue(after);
  const width = useTransform(value, (v) => `${(v / after) * 100}%`);
  const shown = useTransform(value, (v) => format(v, compact));

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // The "after" bar starts level with the "before" bar and grows out of it.
    value.set(before);
    if (!play) return;
    const controls = animate(value, after, {
      duration: 1.3,
      delay: 0.15 + index * 0.12,
      ease: [0.22, 1, 0.36, 1],
    });
    return () => controls.stop();
  }, [play, value, before, after, index]);

  return (
    <div>
      <p className="sr-only">
        {metric.label}
        {metric.window ? ` ${metric.window}` : ""}: {format(before, compact)} in {beforeLabel},{" "}
        {format(after, compact)} in {afterLabel} ({metric.multiple}).
      </p>
      <div aria-hidden>
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-medium text-foreground">
            {metric.label}
            {metric.window && (
              <span className="ml-2 font-mono text-[10px] font-normal text-subtle-foreground">
                {metric.window}
              </span>
            )}
          </p>
          <span
            className="shrink-0 rounded-full px-2.5 py-0.5 font-display text-sm font-bold tabular-nums"
            style={{
              color: accent,
              background: `${accent}14`,
              boxShadow: `inset 0 1px 0 rgba(255,255,255,0.6), 0 0 0 1px ${accent}26`,
            }}
          >
            {metric.multiple}
          </span>
        </div>

        <div className="mt-2 space-y-1.5">
          <div className="flex items-center gap-2.5">
            <span className="w-7 shrink-0 font-mono text-[10px] tracking-wide text-subtle-foreground uppercase">
              {beforeLabel}
            </span>
            <div className="relative h-2 flex-1">
              <div
                className="absolute inset-y-0 left-0 rounded-full bg-foreground/20"
                style={{ width: `${(before / after) * 100}%`, minWidth: 6 }}
              />
            </div>
            <span className="w-12 shrink-0 text-right font-mono text-xs text-muted-foreground tabular-nums">
              {format(before, compact)}
            </span>
          </div>
          <div className="flex items-center gap-2.5">
            <span
              className="w-7 shrink-0 font-mono text-[10px] font-semibold tracking-wide uppercase"
              style={{ color: accent }}
            >
              {afterLabel}
            </span>
            <div className="relative h-2.5 flex-1">
              <motion.div
                className="absolute inset-y-0 left-0 rounded-full"
                style={{
                  width,
                  minWidth: 6,
                  background: `linear-gradient(90deg, ${accent}b3, ${accent})`,
                  boxShadow: `0 3px 12px ${accent}40`,
                }}
              />
            </div>
            <motion.span
              className="w-12 shrink-0 text-right font-mono text-xs font-semibold tabular-nums"
              style={{ color: accent }}
            >
              {shown}
            </motion.span>
          </div>
        </div>
      </div>
    </div>
  );
}

type Props = {
  growth: Growth;
  accent: string;
  /** show the chart's own heading */
  title?: string;
  /** offer a button that runs the bars again */
  replay?: boolean;
  className?: string;
};

/** Before / after bars that grow out of the baseline when scrolled into view. */
export default function GrowthBars({ growth, accent, title, replay = false, className }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const [replays, setReplays] = useState(0);

  return (
    <div ref={ref} className={cn(className)}>
      {(title || replay) && (
        <div className="mb-6 flex items-center justify-between gap-4">
          {title && (
            <h2 className="font-display text-xl font-semibold tracking-tight sm:text-3xl">
              <span className="mr-3 align-middle font-mono text-sm" style={{ color: accent }}>
                {"//"}
              </span>
              {title}
            </h2>
          )}
          {replay && (
            <button
              type="button"
              data-cursor
              onClick={() => setReplays((n) => n + 1)}
              className="glass glass-btn inline-flex shrink-0 items-center gap-2 rounded-full px-3.5 py-2 font-mono text-[11px] text-muted-foreground hover:text-foreground"
            >
              <RotateCcw size={13} aria-hidden />
              Replay
            </button>
          )}
        </div>
      )}
      <div className="space-y-5">
        {growth.metrics.map((metric, i) => (
          <Row
            key={metric.label}
            metric={metric}
            accent={accent}
            beforeLabel={growth.beforeLabel}
            afterLabel={growth.afterLabel}
            play={inView ? replays + 1 : 0}
            index={i}
          />
        ))}
      </div>
    </div>
  );
}
