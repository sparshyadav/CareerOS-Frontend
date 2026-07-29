// FeatureCard — glassmorphic card used in the hero feature strip.

function FeatureCard({ icon: Icon, title, description }) {
  return (
    <div className="rounded-2xl border border-[#d0d7de]/70 bg-white/60 p-6 text-left shadow-sm shadow-[#1f2328]/5 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-[#30363d] dark:bg-[#161b22]/60 dark:shadow-none dark:hover:bg-[#161b22]">
      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-[#0969da]/10 text-[#0969da] dark:bg-[#2f81f7]/10 dark:text-[#2f81f7]">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="text-base font-bold text-[#1f2328] dark:text-[#e6edf3]">{title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-[#656d76] dark:text-[#8b949e]">
        {description}
      </p>
    </div>
  );
}

export default FeatureCard;
