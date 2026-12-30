"use client";

import { useState } from "react";
import TrendChart from "../TrendChart";
import { ATHLETES, METRICS, type Metric, compareLatest } from "@/lib/asai-demo";

const AsaiDemo = () => {
  const [name, setName] = useState("Athlete A");
  const [metric, setMetric] = useState<Metric>("sleep");
  const { label, unit, digits } = METRICS[metric];
  const series = ATHLETES[name][metric];
  const { latest, status } = compareLatest(series);

  return (
    <div className="flex h-full flex-col gap-2.5 px-3 pb-3 pt-3 sm:px-4">
      <div className="flex flex-wrap justify-between gap-x-4 gap-y-1.5">
        <div role="group" aria-label="Choose an athlete" className="flex gap-1.5">
          {Object.keys(ATHLETES).map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={name === option}
              onClick={() => setName(option)}
              className="demo-chip whitespace-nowrap max-sm:px-2.5"
            >
              {option}
            </button>
          ))}
        </div>
        <div role="group" aria-label="Choose a reading" className="flex gap-1.5">
          {(Object.keys(METRICS) as Metric[]).map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={metric === option}
              onClick={() => setMetric(option)}
              className="demo-chip whitespace-nowrap max-sm:px-2.5"
            >
              {METRICS[option].label}
            </button>
          ))}
        </div>
      </div>

      <div className="min-h-0 flex-1">
        <TrendChart series={series} />
      </div>

      <p role="status" className="text-sm leading-snug text-text">
        <span className="sr-only">
          {name}, {label}.{" "}
        </span>
        <span className="font-semibold">{status}.</span> {latest.toFixed(digits)} {unit} on Sunday, usually{" "}
        <span className="whitespace-nowrap">
          {series.usual.map((value) => value.toFixed(digits)).join(" to ")} {unit}
        </span>{" "}
        (shaded).
      </p>
      <p className="border-t border-line pt-2 text-xs leading-snug text-muted">
        Prototype with sample data, not real athletes.
      </p>
    </div>
  );
};

export default AsaiDemo;
