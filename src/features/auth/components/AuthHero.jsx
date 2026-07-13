// AuthHero — left panel: logo, heading, illustration.

function AuthHero() {
  return (
    <div className="relative flex h-full flex-col justify-center overflow-hidden bg-[#0b1120] px-8 py-12 lg:px-16">
      {/* Logo */}
      <div className="mb-16 flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-500">
          <div className="h-3.5 w-3.5 rounded-sm bg-white" />
        </div>
        <span className="text-xl font-bold tracking-tight text-white">Applied.</span>
      </div>

      {/* Heading */}
      <h1 className="max-w-md text-5xl font-bold leading-tight tracking-tight text-white">
        The command center for your next career move.
      </h1>

      <p className="mt-6 max-w-sm text-base leading-relaxed text-slate-400">
        Track applications, manage interviews, and land your dream role with our
        professional-grade kanban system.
      </p>

      {/* Kanban preview mock */}
      <div className="mt-14 max-w-xl rounded-xl border border-white/10 bg-white/[0.02] p-5">
        <div className="mb-6 flex gap-2">
          <div className="h-2 w-14 rounded-full bg-indigo-500" />
          <div className="h-2 w-10 rounded-full bg-white/10" />
          <div className="h-2 w-10 rounded-full bg-white/10" />
        </div>

        <div className="grid grid-cols-2 gap-4">
          {/* Applied column */}
          <div>
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
              Applied (12)
            </p>
            <div className="space-y-3">
              <div className="rounded-lg border border-white/5 bg-white/[0.03] p-3">
                <div className="h-2 w-20 rounded-full bg-white/10" />
              </div>
              <div className="rounded-lg border border-white/5 bg-white/[0.03] p-3">
                <div className="h-2 w-16 rounded-full bg-white/10" />
              </div>
            </div>
          </div>

          {/* Interviewing column */}
          <div>
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
              Interviewing (4)
            </p>
            <div className="space-y-3">
              <div className="rounded-lg border border-indigo-500/20 bg-indigo-500/10 p-3">
                <div className="h-2 w-20 rounded-full bg-indigo-400/60" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AuthHero;
