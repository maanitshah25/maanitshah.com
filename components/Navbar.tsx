"use client";

import { useEffect, useRef, useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import ThemeToggle from "./ThemeToggle";

const LINKS = [
  { href: "#about", label: "About" },
  { href: "#Projects", label: "Projects" },
  { href: "#Experience", label: "Experience" },
  { href: "#Contact", label: "Contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <nav
      ref={navRef}
      aria-label="Main"
      className="fixed left-0 top-0 z-40 w-full border-b border-line bg-[color-mix(in_srgb,var(--bg)_92%,transparent)] px-5 backdrop-blur-sm md:px-10"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between">
        <a href="#" className="rounded font-display text-xl font-semibold text-text">
          MHS.
        </a>
        <ul className="hidden items-center gap-2 text-sm text-text md:flex">
          {LINKS.map(({ href, label }) => (
            <li key={href}>
              <a href={href} className="rounded-full px-4 py-2 transition-colors duration-200 hover:bg-surface">
                {label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-1 md:gap-3">
          <ThemeToggle />
          <a
            href="https://drive.google.com/file/d/182eA__rtt7ejO7Np5k-r9Utglibu_Md8/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            Resume →
          </a>
          <button
            ref={toggleRef}
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
            className="-mr-2 grid h-10 w-10 place-items-center rounded-full text-text transition-colors duration-200 hover:bg-surface md:hidden"
          >
            {open ? <FiX size={20} aria-hidden="true" /> : <FiMenu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>
      <ul id="mobile-menu" hidden={!open} className="border-t border-line py-2 md:hidden">
        {LINKS.map(({ href, label }) => (
          <li key={href}>
            <a
              href={href}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-3 text-base text-text transition-colors duration-200 hover:bg-surface"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;
