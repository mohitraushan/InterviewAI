import { Link } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';
import Card from '../common/Card';
import Badge from '../common/Badge';
import { RECENT_INTERVIEWS } from '../../data/mockData';

function difficultyTone(diff) {
  if (diff === 'Hard') return 'rose';
  if (diff === 'Medium') return 'amber';
  return 'emerald';
}

function scoreColor(score) {
  if (score >= 85) return 'text-emerald-400';
  if (score >= 75) return 'text-indigo-300';
  return 'text-amber-400';
}

export default function RecentInterviewsTable() {
  return (
    <Card className="overflow-hidden">
      <div className="flex items-center justify-between gap-4 border-b border-border-subtle px-5 py-4 sm:px-6">
        <div>
          <h2 className="text-base font-semibold text-text-primary">
            Recent Interviews
          </h2>
          <p className="mt-0.5 text-xs text-text-muted">
            Your latest simulated sessions and scores
          </p>
        </div>
        <Link
          to="/history"
          className="inline-flex items-center gap-1 text-xs font-medium text-indigo-400 hover:text-indigo-300 transition-colors"
        >
          View all
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left">
          <thead>
            <tr className="border-b border-border-subtle bg-bg-secondary/60 text-[11px] font-semibold uppercase tracking-wider text-text-muted">
              <th className="px-5 py-3 sm:px-6">Role & Round</th>
              <th className="px-4 py-3">Difficulty</th>
              <th className="px-4 py-3">Duration</th>
              <th className="px-4 py-3">Score</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-5 py-3 text-right sm:px-6">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-subtle text-sm">
            {RECENT_INTERVIEWS.map((session) => (
              <tr
                key={session.id}
                className="group transition-colors hover:bg-white/[0.025]"
              >
                <td className="px-5 py-3.5 sm:px-6">
                  <Link
                    to="/results"
                    className="block font-medium text-text-primary group-hover:text-indigo-300 transition-colors"
                  >
                    {session.role}
                  </Link>
                  <p className="text-xs text-text-muted">{session.type}</p>
                </td>
                <td className="px-4 py-3.5">
                  <Badge tone={difficultyTone(session.difficulty)}>
                    {session.difficulty}
                  </Badge>
                </td>
                <td className="px-4 py-3.5 text-xs text-text-secondary">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-text-muted" />
                    {session.duration}
                  </span>
                </td>
                <td className="px-4 py-3.5">
                  <span className={`font-mono text-sm font-semibold ${scoreColor(session.score)}`}>
                    {session.score}%
                  </span>
                </td>
                <td className="px-4 py-3.5">
                  <Badge tone={session.status === 'Completed' ? 'emerald' : 'amber'}>
                    {session.status}
                  </Badge>
                </td>
                <td className="px-5 py-3.5 text-right text-xs text-text-muted sm:px-6 whitespace-nowrap">
                  {session.date}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
