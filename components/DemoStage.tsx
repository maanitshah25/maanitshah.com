"use client";

import { KeyboardEvent, ReactNode, useEffect, useRef, useState } from "react";
import { FiPlay, FiX } from "react-icons/fi";

type DemoStageProps = { name: string; note: string; cover: ReactNode; children: ReactNode };

// The cover and the demo share one fixed-size frame, so opening a demo never
// moves the page. The demo only mounts while open, so closing it stops timers.
const DemoStage = ({ name, note, cover, children }: DemoStageProps) => {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLElement>(null);
  const tryRef = useRef<HTMLButtonElement>(null);
  const toggled = useRef(false);

  useEffect(() => {
    if (!toggled.current) return;
    (open ? panelRef : tryRef).current?.focus({ preventScroll: true });
  }, [open]);

  const toggle = (next: boolean) => {
    toggled.current = true;
    setOpen(next);
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Escape") toggle(false);
  };

  if (!open) {
    return (
      <>
        {cover}
        <button
          ref={tryRef}
          type="button"
          onClick={() => toggle(true)}
          aria-label={`Try the ${name} demo`}
          className="demo-primary absolute bottom-4 left-4 shadow-lg"
        >
          <FiPlay size={14} aria-hidden="true" />
          Try it
        </button>
      </>
    );
  }

  return (
    <section
      ref={panelRef}
      tabIndex={-1}
      aria-label={`${name} demo`}
      onKeyDown={onKeyDown}
      className="demo-panel flex h-full flex-col outline-none"
    >
      <div className="flex items-center justify-between gap-3 border-b border-line py-1.5 pl-4 pr-2">
        <p className="text-xs font-medium text-muted">{note}</p>
        <button
          type="button"
          onClick={() => toggle(false)}
          aria-label={`Close the ${name} demo`}
          className="rounded-full p-2 text-text transition-colors duration-200 hover:bg-bg"
        >
          <FiX size={16} aria-hidden="true" />
        </button>
      </div>
      <div className="min-h-0 flex-1">{children}</div>
    </section>
  );
};

export default DemoStage;
