import Card from '../common/Card';
import Badge from '../common/Badge';
import { SKILL_BREAKDOWN } from '../../data/mockData';

function getTone(level) {
  if (level === 'Strong') return 'emerald';
  if (level === 'Good') return 'indigo';
  return 'rose';
}

export default function SkillBreakdown() {
  return (
    <Card className="p-5 sm:p-6 flex flex-col">
      <div className="mb-5">
        <h2 className="text-base font-semibold text-text-primary">
          Skill Readiness Breakdown
        </h2>
        <p className="mt-0.5 text-xs text-text-muted">
          Based on your resume & mock evaluation scores
        </p>
      </div>

      <div className="space-y-4 flex-1">
        {SKILL_BREAKDOWN.map((skill) => (
          <div key={skill.name} className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-medium text-text-primary truncate">
                {skill.name}
              </span>
              <div className="flex items-center gap-2 shrink-0">
                <Badge tone={getTone(skill.level)}>{skill.level}</Badge>
                <span className="font-mono text-xs font-semibold text-text-primary w-9 text-right">
                  {skill.score}%
                </span>
              </div>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-white/[0.06]">
              <div
                className={`h-full rounded-full bg-gradient-to-r ${skill.color} transition-all duration-500`}
                style={{ width: `${skill.score}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
