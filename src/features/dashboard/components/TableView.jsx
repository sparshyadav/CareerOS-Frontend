// TableView — dense list view of every application, an alternative to the kanban board.

import { HiOutlineCalendarDays, HiOutlineMapPin } from "react-icons/hi2";
import { JOBS, STATUSES } from "../data/sampleJobs";

const STATUS_BY_KEY = Object.fromEntries(STATUSES.map((status) => [status.id, status]));

const COLUMN_LABELS = ["Role", "Status", "Location", "Mode", "Source", "Date"];

function TableView() {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#d0d7de]/70 bg-white/60 backdrop-blur-xl dark:border-[#30363d]/70 dark:bg-[#161b22]/60">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead>
            <tr className="border-b border-[#d0d7de] dark:border-[#30363d]">
              {COLUMN_LABELS.map((label) => (
                <th
                  key={label}
                  className="whitespace-nowrap px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#656d76] dark:text-[#8b949e]"
                >
                  {label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#d0d7de]/70 dark:divide-[#30363d]/70">
            {JOBS.map((job) => {
              const status = STATUS_BY_KEY[job.status];
              return (
                <tr
                  key={job.id}
                  className="transition hover:bg-black/[0.02] dark:hover:bg-white/[0.03]"
                >
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-[#0969da]/10 text-xs font-bold text-[#0969da] dark:bg-[#2f81f7]/10 dark:text-[#2f81f7]">
                        {job.initial}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-[#1f2328] dark:text-[#e6edf3]">
                          {job.title}
                        </p>
                        <p className="truncate text-xs text-[#656d76] dark:text-[#8b949e]">
                          {job.company} · {job.code}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="whitespace-nowrap px-5 py-3.5">
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${status.pillClass}`}
                    >
                      {status.title}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-5 py-3.5 text-[#656d76] dark:text-[#8b949e]">
                    <span className="inline-flex items-center gap-1">
                      <HiOutlineMapPin className="h-3.5 w-3.5" />
                      {job.location}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-5 py-3.5 text-[#656d76] dark:text-[#8b949e]">
                    {job.mode}
                  </td>
                  <td className="whitespace-nowrap px-5 py-3.5 text-[#656d76] dark:text-[#8b949e]">
                    {job.source}
                  </td>
                  <td className="whitespace-nowrap px-5 py-3.5">
                    <span
                      className={`inline-flex items-center gap-1.5 ${
                        job.overdue
                          ? "font-medium text-[#cf222e] dark:text-[#f85149]"
                          : "text-[#656d76] dark:text-[#8b949e]"
                      }`}
                    >
                      <HiOutlineCalendarDays className="h-3.5 w-3.5" />
                      {job.date}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default TableView;
