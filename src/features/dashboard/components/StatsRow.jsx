// StatsRow — top-level pipeline metrics strip.

import { HiOutlineArrowTrendingUp, HiOutlineBolt, HiOutlineBriefcase } from "react-icons/hi2";

const STATS = [
  { label: "Total applications", value: "6", icon: HiOutlineBriefcase },
  { label: "Active", value: "4", icon: HiOutlineBolt },
  { label: "Interviews + offers", value: "2", icon: HiOutlineArrowTrendingUp },
  { label: "Response rate", value: "40%", icon: HiOutlineArrowTrendingUp },
];

function StatCard({ label, value, icon: Icon }) {
  return (
    <div className="rounded-xl border border-[#d0d7de]/70 bg-white/60 p-4 backdrop-blur-xl dark:border-[#30363d]/70 dark:bg-[#161b22]/60">
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#656d76] dark:text-[#8b949e]">
          {label}
        </p>
        <Icon className="h-4 w-4 text-[#656d76] dark:text-[#8b949e]" />
      </div>
      <p className="mt-2 text-2xl font-bold text-[#1f2328] dark:text-[#e6edf3]">{value}</p>
    </div>
  );
}

function StatsRow() {
  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {STATS.map((stat) => (
        <StatCard key={stat.label} {...stat} />
      ))}
    </div>
  );
}

export default StatsRow;
