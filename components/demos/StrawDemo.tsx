"use client";

import { useReducer, useRef } from "react";
import { FiRotateCcw } from "react-icons/fi";
import {
  DAYS,
  SCHEDULE,
  SHIFTS,
  type StrawAction,
  type StrawStep,
  proposeEmployee,
  strawReducer,
} from "@/lib/straw-demo";

const PICK = proposeEmployee();

const MESSAGES: Record<StrawStep, string> = {
  open: "Saturday morning is open.",
  proposed: `${PICK.name} fits best. Free Saturday morning, only ${PICK.hours} hours so far.`,
  filled: `Confirmed. ${PICK.name} has Saturday morning.`,
  declined: "Declined. Saturday morning is still open.",
};

const OPEN_CELL: Record<StrawStep, { text: string; style: string }> = {
  open: { text: "Open", style: "border-dashed border-interactive font-semibold text-interactive" },
  proposed: { text: `${PICK.name}?`, style: "border-dashed border-interactive font-semibold text-interactive" },
  filled: { text: PICK.name, style: "border-text bg-bg font-semibold text-text" },
  declined: { text: "Open", style: "border-dashed border-interactive font-semibold text-interactive" },
};

const StrawDemo = () => {
  const [step, dispatch] = useReducer(strawReducer, "open");
  const messageRef = useRef<HTMLParagraphElement>(null);

  // The pressed button goes away with each step. Moving focus to the message
  // keeps keyboard users in place and has screen readers read the result.
  const act = (action: StrawAction) => {
    dispatch(action);
    requestAnimationFrame(() => messageRef.current?.focus({ preventScroll: true }));
  };

  return (
    <div className="flex h-full flex-col px-3 pb-3 pt-3 sm:px-4">
      <table className="w-full table-fixed border-separate border-spacing-1 text-xs">
        <caption className="sr-only">Sample schedule, Thursday to Saturday</caption>
        <thead>
          <tr>
            <td className="w-[4.25rem]" />
            {DAYS.map((day) => (
              <th key={day} scope="col" className="pb-0.5 font-medium text-muted">
                {day}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {SHIFTS.map(({ name, hours }, row) => (
            <tr key={name}>
              <th scope="row" className="text-left font-medium text-text">
                {name}
                <span className="block font-normal text-muted">{hours}</span>
              </th>
              {SCHEDULE[row].map((assigned, column) => {
                const cell = assigned ? { text: assigned, style: "border-line bg-bg text-text" } : OPEN_CELL[step];
                return (
                  <td
                    key={DAYS[column]}
                    className={`h-11 rounded-md border px-0.5 text-center leading-tight max-[359px]:text-[10px] sm:h-12 ${cell.style}`}
                  >
                    {cell.text}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>

      <div className="flex min-h-0 flex-1 flex-col justify-center gap-2.5 py-2">
        <p
          ref={messageRef}
          tabIndex={-1}
          className="flex min-h-10 items-center rounded text-sm leading-snug text-text"
        >
          {MESSAGES[step]}
        </p>
        <div className="flex flex-wrap gap-2">
          {step === "open" && (
            <button type="button" onClick={() => act("ask")} className="demo-primary">
              Ask the assistant
            </button>
          )}
          {step === "proposed" && (
            <>
              <button type="button" onClick={() => act("confirm")} className="demo-primary">
                Confirm
              </button>
              <button type="button" onClick={() => act("decline")} className="demo-chip px-4">
                Decline
              </button>
            </>
          )}
          {(step === "filled" || step === "declined") && (
            <button type="button" onClick={() => act("reset")} className="demo-chip px-4 py-2">
              <FiRotateCcw size={13} aria-hidden="true" />
              Reset
            </button>
          )}
        </div>
      </div>

      <p className="border-t border-line pt-2 text-xs leading-snug text-muted">
        Prototype with sample data. In Straw, the assistant proposes and a manager confirms.
      </p>
    </div>
  );
};

export default StrawDemo;
