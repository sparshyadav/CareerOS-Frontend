// Sidebar — workspace nav rail with logo, primary nav, and the user card.

import {
  HiOutlineArrowRightOnRectangle,
  HiOutlineBuildingOffice2,
  HiOutlineCog6Tooth,
  HiOutlinePresentationChartLine,
  HiOutlineQueueList,
  HiOutlineViewColumns,
} from "react-icons/hi2";

const NAV_ITEMS = [
  { icon: HiOutlineViewColumns, label: "Pipeline", active: true },
  { icon: HiOutlineQueueList, label: "All applications" },
  { icon: HiOutlineBuildingOffice2, label: "Companies" },
  { icon: HiOutlinePresentationChartLine, label: "Insights" },
  { icon: HiOutlineCog6Tooth, label: "Settings" },
];

function NavItem({ icon: Icon, label, active }) {
  return (
    <button
      type="button"
      className={`flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition ${
        active
          ? "bg-[#0969da]/10 text-[#0969da] dark:bg-[#2f81f7]/10 dark:text-[#2f81f7]"
          : "text-[#656d76] hover:bg-black/[0.03] hover:text-[#1f2328] dark:text-[#8b949e] dark:hover:bg-white/[0.05] dark:hover:text-[#e6edf3]"
      }`}
    >
      <Icon className="h-[18px] w-[18px]" />
      {label}
    </button>
  );
}

function Sidebar() {
  return (
    <aside className="hidden h-screen w-60 flex-shrink-0 flex-col border-r border-[#d0d7de]/60 bg-white/60 backdrop-blur-xl transition-colors duration-300 dark:border-[#30363d]/60 dark:bg-[#161b22]/60 lg:flex">
      <div className="flex items-center gap-2.5 px-5 py-5">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0969da] dark:bg-[#2f81f7]">
          <div className="h-3 w-3 rounded-sm bg-white" />
        </div>
        <span className="text-base font-bold tracking-tight text-[#1f2328] dark:text-[#e6edf3]">
          CareerOS
        </span>
      </div>

      <nav className="flex-1 space-y-0.5 px-3">
        {NAV_ITEMS.map((item) => (
          <NavItem key={item.label} {...item} />
        ))}
      </nav>

      <div className="border-t border-[#d0d7de] p-3 dark:border-[#30363d]">
        <button
          type="button"
          className="flex w-full items-center gap-3 rounded-lg px-2 py-2 text-left transition hover:bg-black/[0.03] dark:hover:bg-white/[0.05]"
        >
          <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-[#0969da]/10 text-xs font-bold text-[#0969da] dark:bg-[#2f81f7]/10 dark:text-[#2f81f7]">
            JS
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-[#1f2328] dark:text-[#e6edf3]">
              Job seeker
            </p>
            <p className="truncate text-xs text-[#656d76] dark:text-[#8b949e]">
              Demo workspace
            </p>
          </div>
          <HiOutlineArrowRightOnRectangle className="h-4 w-4 flex-shrink-0 text-[#656d76] dark:text-[#8b949e]" />
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
