import {
  FileSearch,
  Sparkles,
  MessageSquare,
  BarChart3,
  SlidersHorizontal,
  History,
} from 'lucide-react';
import Card from '../common/Card';
import { LANDING_FEATURES } from '../../data/mockData';

const ICON_MAP = {
  fileSearch: FileSearch,
  sparkles: Sparkles,
  messageSquare: MessageSquare,
  barChart: BarChart3,
  sliders: SlidersHorizontal,
  history: History,
};

const ACCENT_CLASSES = {
  indigo: 'bg-indigo-500/12 text-indigo-400 border-indigo-500/20',
  violet: 'bg-violet-500/12 text-violet-400 border-violet-500/20',
  cyan: 'bg-cyan-500/12 text-cyan-400 border-cyan-500/20',
  emerald: 'bg-emerald-500/12 text-emerald-400 border-emerald-500/20',
  amber: 'bg-amber-500/12 text-amber-400 border-amber-500/20',
  rose: 'bg-rose-500/12 text-rose-400 border-rose-500/20',
};

export default function FeaturesSection() {
  return (
    <section id="features" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-400">
            Platform Capabilities
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
            Everything you need to prepare with confidence
          </h2>
          <p className="mt-4 text-sm sm:text-base text-text-secondary leading-relaxed">
            Built specifically for engineering students and job seekers who want realistic, resume-grounded interview practice.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {LANDING_FEATURES.map((feature) => {
            const Icon = ICON_MAP[feature.icon] || Sparkles;
            return (
              <Card
                key={feature.title}
                interactive
                className="p-6 flex flex-col justify-between group"
              >
                <div>
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl border transition-transform duration-200 group-hover:scale-105 ${ACCENT_CLASSES[feature.accent]}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-base font-semibold text-text-primary">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                    {feature.description}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
