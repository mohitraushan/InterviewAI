const TONES = {
  neutral: 'bg-white/[0.06] text-text-secondary border-white/10',
  indigo: 'bg-indigo-500/12 text-indigo-300 border-indigo-500/25',
  violet: 'bg-violet-500/12 text-violet-300 border-violet-500/25',
  emerald: 'bg-emerald-500/12 text-emerald-300 border-emerald-500/25',
  amber: 'bg-amber-500/12 text-amber-300 border-amber-500/25',
  cyan: 'bg-cyan-500/12 text-cyan-300 border-cyan-500/25',
  rose: 'bg-rose-500/12 text-rose-300 border-rose-500/25',
};

export default function Badge({ children, tone = 'neutral', className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium tracking-wide whitespace-nowrap ${TONES[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
