"use client";

import { useState } from "react";
import { FiBell } from "react-icons/fi";

// Everything here is made up. Names are placeholders on purpose, so no real
// researcher is linked to a paper they did not write.
const SOURCES = ["Researcher A", "Researcher B", "Sample Lab"];
const PAPERS = [
  { title: "Sample paper on smaller language models", source: "Researcher A", topic: "Machine learning" },
  { title: "Sample paper on robots that fold laundry", source: "Sample Lab", topic: "Robotics" },
  { title: "Sample paper on mapping coastal wetlands", source: "Researcher B", topic: "Ecology" },
];
const NEW_PAPER = { title: "Sample paper on teaching agents to plan", source: "Researcher A", topic: "Machine learning" };

type Alert = "idle" | "new" | "read";

const SignalDemo = () => {
  const [filter, setFilter] = useState("All");
  const [alert, setAlert] = useState<Alert>("idle");

  const papers = alert === "idle" ? PAPERS : [NEW_PAPER, ...PAPERS];
  const shown = papers.filter((paper) => filter === "All" || paper.source === filter);

  // One button walks through the three states, so keyboard focus stays put.
  const steps = {
    idle: { text: "No new publications", action: "Check now", next: "new" },
    new: { text: `New publication from ${NEW_PAPER.source}`, action: "Mark as read", next: "read" },
    read: { text: "You're all caught up", action: "Start over", next: "idle" },
  } as const;
  const step = steps[alert];

  const advance = () => {
    if (step.next === "new") setFilter("All");
    setAlert(step.next);
  };

  return (
    <div className="flex h-full">
      <div aria-hidden="true" className="hidden w-[30%] shrink-0 space-y-3 border-r border-line bg-bg p-4 sm:block">
        <div className="h-9 w-9 rounded-full bg-line" />
        {["w-4/5", "w-3/5", "w-full", "w-5/6", "w-full", "w-2/3", "w-full", "w-3/4"].map((width, i) => (
          <div key={i} className={`h-2 rounded-full bg-line ${width}`} />
        ))}
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <div
          className={`flex items-center justify-between gap-3 border-b border-line px-4 py-2.5 ${
            alert === "new" ? "bg-bg" : ""
          }`}
        >
          <p role="status" className={`flex min-w-0 items-center gap-2 text-sm ${alert === "new" ? "font-semibold text-text" : "text-muted"}`}>
            <FiBell size={15} aria-hidden="true" className="shrink-0" />
            {step.text}
          </p>
          <button type="button" onClick={advance} className="demo-chip shrink-0">
            {step.action}
          </button>
        </div>

        <div role="group" aria-label="Filter by source" className="flex flex-wrap gap-1.5 px-4 py-3">
          {["All", ...SOURCES].map((source) => (
            <button
              key={source}
              type="button"
              aria-pressed={filter === source}
              onClick={() => setFilter(source)}
              className="demo-chip"
            >
              {source}
            </button>
          ))}
        </div>

        <ul tabIndex={0} aria-label="Sample papers" className="demo-scroll min-h-0 flex-1 overflow-y-auto px-4 pb-3">
          {shown.map((paper) => (
            <li key={paper.title} className="border-t border-line py-2.5 first:border-t-0">
              <p className="text-sm font-medium leading-snug text-text">
                {paper === NEW_PAPER && alert === "new" && (
                  <span className="mr-2 rounded bg-text px-1.5 py-0.5 text-[11px] font-semibold text-bg">New</span>
                )}
                {paper.title}
              </p>
              <p className="mt-0.5 text-xs text-muted">
                {paper.source} · {paper.topic}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default SignalDemo;
