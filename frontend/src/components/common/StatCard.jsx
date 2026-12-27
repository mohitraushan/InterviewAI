import { Mic, TrendingUp, FileCheck2, Flame, ArrowUpRight } from 'lucide-react';
import Card from './Card';

const ICON_MAP = {
  mic: Mic,
  trending: TrendingUp,
  file: FileCheck2,
  flame: Flame,
};

const ACCENT_MAP = {
  indigo: 'bg-indigo-500/12 text-indigo-400 border-indigo-500/20',
  emerald: 'bg-emerald-500/12 text-emerald-400 border-emerald-500/20',
  cyan: 'bg-cyan-500/12 text-cyan-400 border-cyan-500/20',
  amber: 'bg-amber-500/12 text-amber-400 border-amber-500/20',
};

export default function StatCard({ label, value, change, trend = 'up', icon = 'mic', accent = 'indigo' }) {
  const Icon = ICON_MAP[icon] || Mic;

  return (
    <Card interactive className="p-5 group">
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <p className="text-xs font-medium text-text-secondary">{label}</p>
          <p className="font-mono text-2xl font-semibold tracking-tight text-text-primary">
            {value}
          </p>
        </div>
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-transform duration-200 group-hover:scale-105 ${ACCENT_MAP[accent]}`}
        >
          <Icon className="h-5 w-5" />
        </div>
      </div>
      <div className="mt-4 flex items-center gap-1.5 text-xs">
        {trend === 'up' && (
          <ArrowUpRight className="h-3.5 w-3.5 text-emerald-400" />
        )}
        <span className={trend === 'up' ? 'text-emerald-400 font-medium' : 'text-text-muted'}>
          {change}
        </span>
      </div>
    </Card>
  );
}
