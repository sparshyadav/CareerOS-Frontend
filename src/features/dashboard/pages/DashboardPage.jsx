import { useState } from "react";
import DashboardBackground from "../components/DashboardBackground";
import PipelineBoard from "../components/PipelineBoard";
import PipelineHeader from "../components/PipelineHeader";
import Sidebar from "../components/Sidebar";
import StatsRow from "../components/StatsRow";
import TableView from "../components/TableView";
import Topbar from "../components/Topbar";

function DashboardPage() {
  const [view, setView] = useState("board");

  return (
    <div className="relative flex h-screen overflow-hidden bg-white text-[#1f2328] transition-colors duration-300 dark:bg-[#0d1117] dark:text-[#e6edf3]">
      <DashboardBackground />

      <div className="relative z-10 flex w-full">
        <Sidebar />

        <div className="flex min-w-0 flex-1 flex-col">
          <Topbar view={view} onViewChange={setView} />

          <main className="flex-1 overflow-y-auto px-4 py-6 sm:px-6 lg:px-8">
            <PipelineHeader />
            <div className="mb-6 sm:mb-8">
              <StatsRow />
            </div>
            {view === "board" ? <PipelineBoard /> : <TableView />}
          </main>
        </div>
      </div>
    </div>
  );
}

export default DashboardPage;
