"use client";

import { useState } from "react";
import { FiHeart } from "react-icons/fi";

// Invented events. No dates, so nobody mistakes one for a real listing.
const CATEGORIES = ["Music", "Sports", "Tech", "Social"];
const EVENTS = [
  { title: "Sample open mic night", category: "Music", detail: "Friday evening · Memorial Union" },
  { title: "Sample pickup soccer", category: "Sports", detail: "Saturday morning · Russell Field" },
  { title: "Sample intro to coding workshop", category: "Tech", detail: "Tuesday evening · Kemper Hall" },
  { title: "Sample picnic on the Quad", category: "Social", detail: "Sunday afternoon · The Quad" },
  { title: "Sample jazz in the Arboretum", category: "Music", detail: "Thursday evening · Arboretum" },
];

const FomoDemo = () => {
  const [category, setCategory] = useState("All");
  const [saved, setSaved] = useState<string[]>([]);
  const shown = EVENTS.filter((event) => category === "All" || event.category === category);

  const toggleSaved = (title: string) =>
    setSaved((current) => (current.includes(title) ? current.filter((t) => t !== title) : [...current, title]));

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-start justify-between gap-3 border-b border-line px-4 py-3">
        <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-1.5">
          {["All", ...CATEGORIES].map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={category === name}
              onClick={() => setCategory(name)}
              className="demo-chip"
            >
              {name}
            </button>
          ))}
        </div>
        <p role="status" className="shrink-0 py-1 text-sm font-medium tabular-nums text-text">
          {saved.length} saved
        </p>
      </div>

      <ul tabIndex={0} aria-label="Sample events" className="demo-scroll min-h-0 flex-1 overflow-y-auto px-4 pb-3">
        {shown.map((event) => {
          const isSaved = saved.includes(event.title);
          return (
            <li key={event.title} className="flex items-center justify-between gap-3 border-t border-line py-2 first:border-t-0">
              <div className="min-w-0">
                <p className="text-sm font-medium leading-snug text-text">{event.title}</p>
                <p className="mt-0.5 text-xs text-muted">
                  {event.category} · {event.detail}
                </p>
              </div>
              <button
                type="button"
                aria-pressed={isSaved}
                aria-label={`Save ${event.title}`}
                onClick={() => toggleSaved(event.title)}
                className="shrink-0 rounded-full p-3 text-interactive transition-colors duration-200 hover:bg-bg"
              >
                <FiHeart size={18} aria-hidden="true" fill={isSaved ? "currentColor" : "none"} />
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default FomoDemo;
