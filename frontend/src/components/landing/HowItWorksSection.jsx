import { HOW_IT_WORKS_STEPS } from '../../data/mockData';
import Card from '../common/Card';

export default function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="border-y border-border-subtle bg-bg-secondary/50 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-400">
            Simple Workflow
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
            From resume upload to actionable feedback in 3 steps
          </h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {HOW_IT_WORKS_STEPS.map((item, idx) => (
            <Card key={item.step} className="relative p-7 overflow-hidden">
              <div className="flex items-center justify-between">
                <span className="font-mono text-sm font-semibold text-indigo-400 rounded-lg border border-indigo-500/25 bg-indigo-500/10 px-2.5 py-1">
                  Step {item.step}
                </span>
                {idx < HOW_IT_WORKS_STEPS.length - 1 && (
                  <span className="hidden md:block text-xs text-text-muted">→</span>
                )}
              </div>
              <h3 className="mt-5 text-lg font-semibold text-text-primary">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-text-secondary">
                {item.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
