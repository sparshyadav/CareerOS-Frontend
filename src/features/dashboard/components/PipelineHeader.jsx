// PipelineHeader — page title and summary line above the stats row.

function PipelineHeader() {
  return (
    <div className="mb-6">
      <h1 className="text-2xl font-bold tracking-tight text-[#1f2328] dark:text-[#e6edf3]">
        Your pipeline
      </h1>
      <p className="mt-1 text-sm text-[#656d76] dark:text-[#8b949e]">
        6 applications tracked · 4 still in play
      </p>
    </div>
  );
}

export default PipelineHeader;
