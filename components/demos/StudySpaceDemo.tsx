"use client";

import { useEffect, useReducer, useState } from "react";
import { FiPause, FiPlay, FiRotateCcw } from "react-icons/fi";
import { INITIAL_POMODORO, SESSIONS_PER_SET, pomodoroReducer, readPomodoro } from "@/lib/pomodoro";

const SPEEDS = [
  { value: 60, label: "Fast (1 sec = 1 min)" },
  { value: 1, label: "Real time" },
];
const RADIUS = 54;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const StudySpaceDemo = () => {
  const [state, dispatch] = useReducer(pomodoroReducer, INITIAL_POMODORO);
  const [speed, setSpeed] = useState(60);
  const { running } = state;
  const { clock, progress, points, sessions, dots } = readPomodoro(state);

  useEffect(() => {
    if (!running) return;
    // Measures real time between ticks, so a throttled tab stays accurate.
    let last = performance.now();
    const id = setInterval(() => {
      const now = performance.now();
      dispatch({ type: "tick", ms: (now - last) * speed });
      last = now;
    }, 100);
    return () => clearInterval(id);
  }, [running, speed]);

  return (
    <div className="flex h-full flex-col items-center justify-between px-4 py-4">
      <div className="flex w-full flex-1 items-center justify-center gap-6 sm:gap-10">
        <div className="relative h-36 w-36 sm:h-44 sm:w-44">
          <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90" aria-hidden="true">
            <circle cx="60" cy="60" r={RADIUS} fill="none" stroke="var(--line)" strokeWidth="5" />
            {progress > 0 && (
              <circle
                cx="60"
                cy="60"
                r={RADIUS}
                fill="none"
                stroke="var(--text)"
                strokeWidth="5"
                strokeLinecap="round"
                strokeDasharray={CIRCUMFERENCE}
                strokeDashoffset={CIRCUMFERENCE * (1 - progress)}
              />
            )}
          </svg>
          <p
            role="timer"
            aria-label="Focus time left"
            className="absolute inset-0 flex items-center justify-center text-3xl font-semibold tabular-nums tracking-tight text-text sm:text-4xl"
          >
            {clock}
          </p>
        </div>
        <dl className="space-y-4">
          <div>
            <dt className="text-xs text-muted">Points</dt>
            <dd className="font-display text-3xl font-medium tabular-nums text-text">{points}</dd>
          </div>
          <div>
            <dt className="text-xs text-muted">Sessions</dt>
            <dd className="mt-2 flex gap-1.5">
              <span className="sr-only">{sessions} completed</span>
              {Array.from({ length: SESSIONS_PER_SET }, (_, i) => (
                <span
                  key={i}
                  aria-hidden="true"
                  className={`h-2.5 w-2.5 rounded-full border border-text ${i < dots ? "bg-text" : ""}`}
                />
              ))}
            </dd>
          </div>
        </dl>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <button type="button" onClick={() => dispatch({ type: "toggle" })} className="demo-primary min-w-[6.5rem]">
          {running ? <FiPause size={14} aria-hidden="true" /> : <FiPlay size={14} aria-hidden="true" />}
          {running ? "Pause" : "Start"}
        </button>
        <button type="button" onClick={() => dispatch({ type: "reset" })} className="demo-chip">
          <FiRotateCcw size={13} aria-hidden="true" />
          Reset
        </button>
      </div>
      <div role="group" aria-label="Timer speed" className="mt-3 flex flex-wrap justify-center gap-2">
        {SPEEDS.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            aria-pressed={speed === value}
            onClick={() => setSpeed(value)}
            className="demo-chip"
          >
            {label}
          </button>
        ))}
      </div>
      <p role="status" className="sr-only">
        {sessions > 0 && !running && progress === 0 ? `Session ${sessions} complete. ${points} points.` : ""}
      </p>
    </div>
  );
};

export default StudySpaceDemo;
