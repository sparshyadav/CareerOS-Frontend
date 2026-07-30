// Topbar — search, status filter, board/list view switch, theme toggle, and the primary "Add job" action.

import {
  HiOutlineBars3,
  HiOutlineChevronDown,
  HiOutlineListBullet,
  HiOutlineMagnifyingGlass,
  HiOutlineViewColumns,
  HiPlus,
} from "react-icons/hi2";
import ThemeToggle from "../../../shared/components/ThemeToggle";

function Topbar({ view, onViewChange }) {
  return (
    <header className="sticky top-0 z-20 flex items-center gap-2 border-b border-[#d0d7de]/60 bg-white/70 px-4 py-3 backdrop-blur-xl transition-colors duration-300 dark:border-[#30363d]/60 dark:bg-[#0d1117]/70 sm:gap-3 sm:px-6">
      {/* mobile nav trigger — inert placeholder for a future off-canvas sidebar */}
      <button
        type="button"
        className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg border border-[#d0d7de] text-[#656d76] dark:border-[#30363d] dark:text-[#8b949e] lg:hidden"
      >
        <HiOutlineBars3 className="h-5 w-5" />
      </button>

      <div className="relative hidden min-w-0 flex-1 max-w-md sm:block">
        <HiOutlineMagnifyingGlass className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#656d76] dark:text-[#8b949e]" />
        <input
          type="text"
          placeholder="Search roles, companies, locations..."
          className="w-full rounded-lg border border-[#d0d7de] bg-white/80 py-2 pl-9 pr-3 text-sm text-[#1f2328] placeholder:text-[#656d76] focus:border-[#0969da] focus:outline-none focus:ring-1 focus:ring-[#0969da] dark:border-[#30363d] dark:bg-[#0d1117]/80 dark:text-[#e6edf3] dark:placeholder:text-[#8b949e]"
        />
      </div>
      <button
        type="button"
        className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg border border-[#d0d7de] text-[#656d76] dark:border-[#30363d] dark:text-[#8b949e] sm:hidden"
      >
        <HiOutlineMagnifyingGlass className="h-4 w-4" />
      </button>

      <button
        type="button"
        className="flex flex-shrink-0 items-center gap-2 rounded-lg border border-[#d0d7de] bg-white/80 px-2.5 py-2 text-sm font-medium text-[#1f2328] transition hover:bg-black/[0.02] dark:border-[#30363d] dark:bg-[#0d1117]/80 dark:text-[#e6edf3] dark:hover:bg-white/[0.03] sm:px-3"
      >
        <span className="hidden sm:inline">All statuses</span>
        <HiOutlineChevronDown className="h-3.5 w-3.5 text-[#656d76] dark:text-[#8b949e]" />
      </button>

      <div className="flex flex-shrink-0 items-center rounded-lg border border-[#d0d7de] p-0.5 dark:border-[#30363d]">
        <button
          type="button"
          onClick={() => onViewChange("board")}
          className={`flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-sm font-semibold transition sm:px-3 ${
            view === "board"
              ? "bg-white text-[#1f2328] shadow-sm dark:bg-[#161b22] dark:text-[#e6edf3]"
              : "text-[#656d76] hover:text-[#1f2328] dark:text-[#8b949e] dark:hover:text-[#e6edf3]"
          }`}
        >
          <HiOutlineViewColumns className="h-4 w-4" />
          <span className="hidden sm:inline">Board</span>
        </button>
        <button
          type="button"
          onClick={() => onViewChange("table")}
          className={`flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-sm font-semibold transition sm:px-3 ${
            view === "table"
              ? "bg-white text-[#1f2328] shadow-sm dark:bg-[#161b22] dark:text-[#e6edf3]"
              : "text-[#656d76] hover:text-[#1f2328] dark:text-[#8b949e] dark:hover:text-[#e6edf3]"
          }`}
        >
          <HiOutlineListBullet className="h-4 w-4" />
          <span className="hidden sm:inline">List</span>
        </button>
      </div>

      <div className="ml-auto flex flex-shrink-0 items-center gap-2 sm:gap-3">
        <button
          type="button"
          className="flex items-center gap-1.5 rounded-lg bg-[#1f2328] px-3 py-2 text-sm font-semibold text-white transition hover:bg-[#1f2328]/90 dark:bg-[#e6edf3] dark:text-[#0d1117] dark:hover:bg-[#e6edf3]/90 sm:px-3.5"
        >
          <HiPlus className="h-4 w-4" />
          <span className="hidden sm:inline">Add job</span>
        </button>

        <ThemeToggle />
      </div>
    </header>
  );
}

export default Topbar;
