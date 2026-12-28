interface SectionHeaderBarProps {
  label: string;
  className?: string;
}

export function SectionHeaderBar({ label, className = '' }: SectionHeaderBarProps) {
  return (
    <div className={`flex items-center gap-4 w-full ${className}`}>
      <span className="font-mono text-xs tracking-[0.2em] text-emerald-400 uppercase whitespace-nowrap shrink-0">
        {label}
      </span>
      <span
        aria-hidden="true"
        className="h-px flex-1 bg-slate-800/80"
      />
    </div>
  );
}
