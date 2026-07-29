// BackgroundGrid — faint grid lines fading out toward the bottom of the hero, with a soft accent glow.

function BackgroundGrid() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[820px] overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0969da]/20 via-[#0969da]/[0.06] to-transparent dark:from-[#2f81f7]/15 dark:via-[#2f81f7]/[0.04]" />
      <div className="bg-grid absolute inset-0" />
    </div>
  );
}

export default BackgroundGrid;
