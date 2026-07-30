// JobCard — single application card shown inside a pipeline column.

import { HiOutlineCalendarDays, HiOutlineMapPin } from "react-icons/hi2";
import Badge from "../../../shared/components/Badge";

function JobCard({ initial, title, company, code, location, mode, source, date, overdue }) {
  return (
    <div className="rounded-xl border border-[#d0d7de]/70 bg-white/70 p-3.5 shadow-sm backdrop-blur-xl transition hover:-translate-y-0.5 hover:shadow-md dark:border-[#30363d]/70 dark:bg-[#161b22]/70">
      <div className="flex items-start gap-3">
        <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-[#0969da]/10 text-xs font-bold text-[#0969da] dark:bg-[#2f81f7]/10 dark:text-[#2f81f7]">
          {initial}
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-[#1f2328] dark:text-[#e6edf3]">{title}</p>
          <p className="truncate text-xs text-[#656d76] dark:text-[#8b949e]">
            {company} · {code}
          </p>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        <Badge icon={HiOutlineMapPin}>{location}</Badge>
        <Badge>{mode}</Badge>
        <Badge>{source}</Badge>
      </div>

      <div className="mt-3 flex items-center gap-1.5 border-t border-[#d0d7de] pt-2.5 text-xs dark:border-[#30363d]">
        <HiOutlineCalendarDays className="h-3.5 w-3.5 text-[#656d76] dark:text-[#8b949e]" />
        <span
          className={
            overdue
              ? "font-medium text-[#cf222e] dark:text-[#f85149]"
              : "text-[#656d76] dark:text-[#8b949e]"
          }
        >
          {date}
        </span>
      </div>
    </div>
  );
}

export default JobCard;
