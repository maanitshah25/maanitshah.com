"use client";

import { ReactNode, useEffect, useRef } from "react";

type RevealProps = { children: ReactNode; className?: string; delay?: number };

// Fades content up the first time it scrolls into view. Anything already on
// screen at load is left alone, so there is no flash and no layout shift.
const Reveal = ({ children, className, delay = 0 }: RevealProps) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    el.dataset.reveal = "hidden";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.reveal = "shown";
        observer.disconnect();
      },
      // The huge top margin counts anything above the viewport as seen, so a
      // fast jump (End key, anchor link) can't leave skipped blocks hidden.
      { rootMargin: "100000px 0px -8% 0px" }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      delete el.dataset.reveal;
    };
  }, []);

  return (
    <div ref={ref} className={className} style={delay ? { transitionDelay: `${delay}ms` } : undefined}>
      {children}
    </div>
  );
};

export default Reveal;
