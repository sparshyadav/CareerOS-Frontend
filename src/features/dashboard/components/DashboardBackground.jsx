// DashboardBackground — faint grid + soft color blobs behind the glass chrome, same texture language as the homepage.

function DashboardBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="bg-grid absolute inset-0" />
      <div className="absolute -top-32 left-[10%] h-[480px] w-[640px] rounded-full bg-[#0969da]/10 blur-3xl dark:bg-[#2f81f7]/10" />
      <div className="absolute -bottom-40 right-0 h-[420px] w-[560px] rounded-full bg-[#8250df]/[0.07] blur-3xl dark:bg-[#a371f7]/[0.06]" />
    </div>
  );
}

export default DashboardBackground;
