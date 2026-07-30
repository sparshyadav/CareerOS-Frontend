// PipelineBoard — horizontally scrollable kanban board built from the shared sample data.

import { JOBS, STATUSES } from "../data/sampleJobs";
import PipelineColumn from "./PipelineColumn";

const COLUMNS = STATUSES.map((status) => ({
  ...status,
  jobs: JOBS.filter((job) => job.status === status.id),
}));

function PipelineBoard() {
  return (
    <div className="no-scrollbar flex gap-5 overflow-x-auto pb-4">
      {COLUMNS.map((column) => (
        <PipelineColumn key={column.id} {...column} />
      ))}
    </div>
  );
}

export default PipelineBoard;
