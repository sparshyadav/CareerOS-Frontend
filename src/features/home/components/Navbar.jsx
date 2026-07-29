// Navbar — glass logo bar with sign-in link and primary CTA.

import { Link } from "react-router-dom";
import ThemeToggle from "../../../shared/components/ThemeToggle";

function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-[#d0d7de]/60 bg-white/70 backdrop-blur-xl transition-colors duration-300 dark:border-[#30363d]/60 dark:bg-[#0d1117]/70">
      <nav className="flex w-full items-center justify-between px-6 py-4 lg:px-12">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0969da] dark:bg-[#2f81f7]">
            <div className="h-3.5 w-3.5 rounded-sm bg-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-[#1f2328] dark:text-[#e6edf3]">
            CareerOS
          </span>
        </Link>

        <div className="flex items-center gap-3">
          <Link
            to="/login"
            className="hidden text-sm font-semibold text-[#656d76] transition hover:text-[#1f2328] sm:block dark:text-[#8b949e] dark:hover:text-[#e6edf3]"
          >
            Sign in
          </Link>
          <Link
            to="/register"
            className="rounded-lg bg-[#1f2328] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1f2328]/90 dark:bg-[#e6edf3] dark:text-[#0d1117] dark:hover:bg-[#e6edf3]/90"
          >
            Get started
          </Link>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
