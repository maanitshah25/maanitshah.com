"use client";

import { useTheme } from "@/context/ThemeContext";
import { FaSun, FaMoon } from "react-icons/fa";

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}
      className="grid h-10 w-10 place-items-center rounded-full text-text transition-colors duration-200 hover:bg-surface"
    >
      <FaMoon size={18} aria-hidden="true" className="dark:hidden" />
      <FaSun size={18} aria-hidden="true" className="hidden dark:block" />
    </button>
  );
};

export default ThemeToggle;
