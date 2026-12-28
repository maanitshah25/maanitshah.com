"use client";

import { ReactNode } from "react";
import { CAESAR_OPEN_EVENT } from "@/lib/caesar-events";

const AskCaesarButton = ({ children, className }: { children: ReactNode; className?: string }) => (
  <button
    type="button"
    aria-haspopup="dialog"
    onClick={() => window.dispatchEvent(new CustomEvent(CAESAR_OPEN_EVENT))}
    className={className}
  >
    {children}
  </button>
);

export default AskCaesarButton;
