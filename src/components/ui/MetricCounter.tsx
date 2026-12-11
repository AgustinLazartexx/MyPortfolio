"use client";

import { useEffect, useMemo, useRef, useState } from "react";

interface MetricCounterProps {
  value: string;
  durationMs?: number;
  className?: string;
}

interface ParsedMetric {
  prefix: string;
  target: number;
  suffix: string;
}

function parseMetricValue(raw: string): ParsedMetric | null {
  const match = raw.match(/^([^0-9]*)(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return null;

  const prefix = match[1] ?? "";
  const numericPart = match[2];
  const suffix = match[3] ?? "";
  if (!numericPart) return null;

  const target = Number(numericPart);
  if (Number.isNaN(target)) return null;

  return { prefix, target, suffix };
}

export function MetricCounter({
  value,
  durationMs = 800,
  className = "",
}: MetricCounterProps) {
  const parsed = useMemo(() => parseMetricValue(value), [value]);
  const elementRef = useRef<HTMLSpanElement | null>(null);
  const [displayValue, setDisplayValue] = useState<string>(value);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const node = elementRef.current;
    if (!node || !parsed || hasAnimatedRef.current) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      hasAnimatedRef.current = true;
      setDisplayValue(value);
      return;
    }

    let rafId: number | null = null;

    const startCount = () => {
      if (hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;

      const startTime = performance.now();

      const step = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / durationMs);
        // Ease-out cubic for crisp deceleration
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(parsed.target * eased);

        setDisplayValue(`${parsed.prefix}${current}${parsed.suffix}`);

        if (progress < 1) {
          rafId = window.requestAnimationFrame(step);
        } else {
          setDisplayValue(value);
        }
      };

      rafId = window.requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          observer.disconnect();
          startCount();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [durationMs, parsed, value]);

  return (
    <span ref={elementRef} className={`tabular-nums ${className}`}>
      {displayValue}
    </span>
  );
}
