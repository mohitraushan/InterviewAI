import { useState } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import Card from '../common/Card';
import { PERFORMANCE_DATA } from '../../data/mockData';

const RANGES = ['7D', '30D', 'ALL'];

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-xl border border-border-default bg-bg-elevated/95 px-3.5 py-2.5 shadow-xl backdrop-blur-md">
      <p className="mb-1.5 text-xs font-semibold text-text-primary">{label}</p>
      {payload.map((entry) => (
        <div key={entry.dataKey} className="flex items-center justify-between gap-5 text-xs">
          <span className="flex items-center gap-1.5 text-text-secondary">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: entry.color }}
            />
            {entry.name}
          </span>
          <span className="font-mono font-semibold text-text-primary">
            {entry.value}%
          </span>
        </div>
      ))}
    </div>
  );
}

export default function PerformanceChart() {
  const [range, setRange] = useState('7D');
  const data = PERFORMANCE_DATA[range];

  return (
    <Card className="p-5 sm:p-6 flex flex-col">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-6">
        <div>
          <h2 className="text-base font-semibold text-text-primary">
            Interview Performance Trend
          </h2>
          <p className="mt-0.5 text-xs text-text-muted">
            Overall score vs. technical depth over time
          </p>
        </div>

        <div className="inline-flex self-start rounded-xl border border-border-subtle bg-bg-primary p-1">
          {RANGES.map((item) => (
            <button
              key={item}
              onClick={() => setRange(item)}
              className={`rounded-lg px-3 py-1 text-xs font-medium transition-all cursor-pointer ${
                range === item
                  ? 'bg-indigo-500/20 text-indigo-300 shadow-sm'
                  : 'text-text-muted hover:text-text-primary'
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="h-[260px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 6, right: 6, left: -18, bottom: 0 }}>
            <defs>
              <linearGradient id="scoreGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.35} />
                <stop offset="95%" stopColor="#6366f1" stopOpacity={0.0} />
              </linearGradient>
              <linearGradient id="commGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.22} />
                <stop offset="95%" stopColor="#22d3ee" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid
              stroke="rgba(255,255,255,0.05)"
              strokeDasharray="3 3"
              vertical={false}
            />
            <XAxis
              dataKey="label"
              stroke="#69728a"
              tick={{ fill: '#69728a', fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              domain={[50, 100]}
              stroke="#69728a"
              tick={{ fill: '#69728a', fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="score"
              name="Overall Score"
              stroke="#6366f1"
              strokeWidth={2.5}
              fill="url(#scoreGrad)"
              activeDot={{ r: 5, fill: '#6366f1', stroke: '#fff', strokeWidth: 2 }}
            />
            <Area
              type="monotone"
              dataKey="communication"
              name="Communication"
              stroke="#22d3ee"
              strokeWidth={2}
              fill="url(#commGrad)"
              activeDot={{ r: 4, fill: '#22d3ee', stroke: '#fff', strokeWidth: 1.5 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 flex items-center gap-5 text-xs text-text-muted">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-indigo-500" />
          Overall Score
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-cyan-400" />
          Communication
        </span>
      </div>
    </Card>
  );
}
