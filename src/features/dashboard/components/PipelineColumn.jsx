// PipelineColumn — one status lane of the kanban board (header, count, add action, cards).

import { HiPlus } from "react-icons/hi2";
import JobCard from "./JobCard";

function PipelineColumn({ title, dotClass, borderClass, jobs }) {
  return (
    <div className="flex w-64 flex-shrink-0 flex-col sm:w-72">
      <div className={`mb-3 flex items-center justify-between border-b-2 pb-2 ${borderClass}`}>
        <div className="flex items-center gap-2">
          <span className={`h-2 w-2 rounded-full ${dotClass}`} />
          <h3 className="text-sm font-semibold text-[#1f2328] dark:text-[#e6edf3]">{title}</h3>
          <span className="rounded-full bg-black/5 px-1.5 text-xs font-medium text-[#656d76] dark:bg-white/10 dark:text-[#8b949e]">
            {jobs.length}
          </span>
        </div>
        <button
          type="button"
          className="text-[#656d76] transition hover:text-[#1f2328] dark:text-[#8b949e] dark:hover:text-[#e6edf3]"
        >
          <HiPlus className="h-4 w-4" />
        </button>
      </div>

      <div className="space-y-3">
        {jobs.length === 0 ? (
          <div className="rounded-xl border border-dashed border-[#d0d7de]/70 p-4 text-center text-xs text-[#656d76] dark:border-[#30363d]/70 dark:text-[#8b949e]">
            No applications yet.
          </div>
        ) : (
          jobs.map((job) => <JobCard key={job.id} {...job} />)
        )}
      </div>
    </div>
  );
}

export default PipelineColumn;
