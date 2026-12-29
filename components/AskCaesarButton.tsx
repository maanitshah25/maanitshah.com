"use client";

import { ReactNode } from "react";
import { CAESAR_OPEN_EVENT, CaesarOpenDetail } from "@/lib/caesar-events";

type AskCaesarButtonProps = { children: ReactNode; className?: string; question?: string };

const AskCaesarButton = ({ children, className, question }: AskCaesarButtonProps) => (
  <button
    type="button"
    aria-haspopup="dialog"
    onClick={() =>
      window.dispatchEvent(new CustomEvent<CaesarOpenDetail>(CAESAR_OPEN_EVENT, { detail: { question } }))
    }
    className={className}
  >
    {children}
  </button>
);

export default AskCaesarButton;
