"use client";

import { useEffect, useRef } from "react";

type CountUpProps = { value: number; prefix?: string; suffix?: string };

const DURATION = 1100;

// The final value is in the HTML, so it shows without JS and under reduced
// motion. The count is written straight to the node and hidden from screen
// readers, which get the final value once.
const CountUp = ({ value, prefix = "", suffix = "" }: CountUpProps) => {
  const ref = useRef<HTMLSpanElement>(null);
  const final = `${prefix}${value.toLocaleString("en-US")}${suffix}`;

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // On a slow load the visitor may already have read the number, so leave it.
    const inView = el.getBoundingClientRect().top < window.innerHeight;
    if (inView && performance.now() > 2000) return;

    const show = (n: number) => {
      el.textContent = `${prefix}${n.toLocaleString("en-US")}${suffix}`;
    };
    let frame = 0;
    show(0);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min(Math.max((now - start) / DURATION, 0), 1);
          show(Math.round(value * (1 - (1 - progress) ** 3)));
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      // Counts anything above the viewport as seen, as in Reveal.
      { rootMargin: "100000px 0px 0px 0px" }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      show(value);
    };
  }, [value, prefix, suffix]);

  return (
    <>
      <span ref={ref} aria-hidden="true">{final}</span>
      <span className="sr-only">{final}</span>
    </>
  );
};

export default CountUp;
