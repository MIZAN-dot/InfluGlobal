import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/utils/cn";

/** Becomes true once, the first time the element scrolls into view. */
function useSeen<T extends HTMLElement>(threshold: number) {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setSeen(true);
        observer.disconnect();
      },
      { threshold },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, seen };
}

type RevealProps = { children: ReactNode; className?: string; delay?: number };

export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const { ref, seen } = useSeen<HTMLDivElement>(0.08);
  return (
    <div
      ref={ref}
      className={cn("reveal", seen && "is-visible", className)}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export function Counter({ value, suffix }: { value: number; suffix: string }) {
  const { ref, seen } = useSeen<HTMLSpanElement>(0.5);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!seen) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCurrent(value);
      return;
    }
    const duration = 1500;
    const start = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      const progress = Math.min(Math.max((now - start) / duration, 0), 1);
      setCurrent(Math.round(value * (1 - (1 - progress) ** 4)));
      if (progress < 1) frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [seen, value]);

  return (
    <span ref={ref}>
      <span className="sr-only">
        {value.toLocaleString("en-IN")}
        {suffix}
      </span>
      <span aria-hidden="true">
        {current.toLocaleString("en-IN")}
        <span className="text-emerald">{suffix}</span>
      </span>
    </span>
  );
}
