import { Link } from 'react-router-dom';
import { Sparkles, Clock, ArrowRight } from 'lucide-react';
import Card from '../common/Card';
import Badge from '../common/Badge';
import { AI_RECOMMENDATIONS } from '../../data/mockData';

export default function RecommendationsCard() {
  return (
    <Card className="p-5 sm:p-6 flex flex-col">
      <div className="flex items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-violet-400" />
          <h2 className="text-base font-semibold text-text-primary">
            Recommended Focus
          </h2>
        </div>
        <span className="text-[11px] font-medium text-text-muted">Sample AI tips</span>
      </div>

      <div className="space-y-3 flex-1">
        {AI_RECOMMENDATIONS.map((item) => (
          <Link
            key={item.id}
            to="/interview/configure"
            className="block rounded-xl border border-border-subtle bg-bg-primary/60 p-3.5 transition-all hover:border-indigo-500/35 hover:bg-bg-elevated group"
          >
            <div className="flex items-center justify-between gap-2">
              <Badge tone="violet">{item.tag}</Badge>
              <span className="inline-flex items-center gap-1 text-[11px] text-text-muted">
                <Clock className="h-3 w-3" />
                {item.duration}
              </span>
            </div>
            <p className="mt-2.5 text-sm font-medium text-text-primary flex items-center justify-between gap-2">
              <span>{item.title}</span>
              <ArrowRight className="h-3.5 w-3.5 text-text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-indigo-400" />
            </p>
            <p className="mt-1 text-xs leading-relaxed text-text-secondary">
              {item.description}
            </p>
          </Link>
        ))}
      </div>
    </Card>
  );
}
