// ThemeToggle — glass pill button that flips light/dark theme.

import { HiOutlineMoon, HiOutlineSun } from "react-icons/hi2";
import { useTheme } from "../context/ThemeContext";

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle theme"
      aria-pressed={isDark}
      className="flex h-9 w-9 items-center justify-center rounded-full border border-[#d0d7de]/70 bg-white/60 text-[#656d76] backdrop-blur-md transition hover:bg-white/90 hover:text-[#1f2328] dark:border-[#30363d] dark:bg-[#161b22]/60 dark:text-[#8b949e] dark:hover:bg-[#21262d] dark:hover:text-[#e6edf3]"
    >
      {isDark ? <HiOutlineSun className="h-4.5 w-4.5" /> : <HiOutlineMoon className="h-4.5 w-4.5" />}
    </button>
  );
}

export default ThemeToggle;
