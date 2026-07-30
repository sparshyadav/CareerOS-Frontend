// Badge — small pill used for metadata tags (location, work mode, source, etc).

function Badge({ icon: Icon, children }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-black/[0.04] px-2 py-0.5 text-[11px] font-medium text-[#656d76] dark:bg-white/[0.06] dark:text-[#8b949e]">
      {Icon && <Icon className="h-3 w-3" />}
      {children}
    </span>
  );
}

export default Badge;
