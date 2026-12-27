import { Sparkles } from 'lucide-react';

export default function Logo({ collapsed = false, className = '' }) {
  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 shadow-lg shadow-indigo-500/25 ring-1 ring-white/15">
        <Sparkles className="h-4.5 w-4.5 text-white" strokeWidth={2.2} />
      </div>
      {!collapsed && (
        <span className="text-[17px] font-bold tracking-tight text-text-primary">
          Interview<span className="text-indigo-400">AI</span>
        </span>
      )}
    </div>
  );
}
