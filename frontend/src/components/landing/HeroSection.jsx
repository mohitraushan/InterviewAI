import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Sparkles,
  Play,
  CheckCircle2,
  FileText,
  Mic,
  Cpu,
} from 'lucide-react';
import Button from '../common/Button';
import Badge from '../common/Badge';
import { TECH_STACK_ITEMS } from '../../data/mockData';

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-border-subtle">
      {/* Background visuals */}
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-70" />
      <div className="pointer-events-none absolute inset-0 bg-radial-glow" />

      <div className="relative mx-auto max-w-7xl px-4 pt-16 pb-20 sm:px-6 lg:px-8 lg:pt-24 lg:pb-28">
        {/* Centered hero copy */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="animate-fade-up inline-flex items-center justify-center mb-6">
            <Badge tone="indigo" className="px-3.5 py-1 text-xs">
              <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
              Resume-Aware AI Mock Interviews
            </Badge>
          </div>

          <h1 className="animate-fade-up-delay-1 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl leading-[1.1]">
            <span className="text-text-primary">Ace every interview</span>
            <br />
            <span className="gradient-text">built around your resume</span>
          </h1>

          <p className="animate-fade-up-delay-2 mx-auto mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-text-secondary">
            Upload your resume and practice with an intelligent AI interviewer that questions your real skills, projects, and experience—then gives structured feedback to help you land the offer.
          </p>

          <div className="animate-fade-up-delay-3 mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <Button as={Link} to="/dashboard" size="lg" className="w-full sm:w-auto">
              Explore Dashboard
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button
              as={Link}
              to="/signup"
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto"
            >
              <Play className="h-4 w-4 text-indigo-400" />
              Create Free Account
            </Button>
          </div>

          {/* Subtle reassurance row */}
          <div className="animate-fade-up-delay-3 mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-text-muted">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
              Tailored to PDF & DOCX resumes
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
              Adaptive follow-up questions
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
              Detailed skill scorecards
            </span>
          </div>
        </div>

        {/* Interactive-looking Mock Interview UI Preview */}
        <div id="preview" className="animate-fade-up-delay-3 mx-auto mt-14 max-w-5xl">
          <div className="relative rounded-2xl border border-border-default bg-bg-surface/90 p-1.5 shadow-2xl shadow-black/60 backdrop-blur-xl">
            {/* Subtle top glow border line */}
            <div className="pointer-events-none absolute inset-x-10 -top-px h-px bg-gradient-to-r from-transparent via-indigo-400/70 to-transparent" />

            <div className="overflow-hidden rounded-xl border border-border-subtle bg-bg-secondary">
              {/* Window chrome */}
              <div className="flex items-center justify-between border-b border-border-subtle px-4 py-3 bg-bg-surface/70">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-500/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/70" />
                </div>
                <div className="flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  Live Sample Session • Full-Stack SDE
                </div>
                <span className="font-mono text-xs text-text-muted hidden sm:inline">
                  14:22 / 30:00
                </span>
              </div>

              {/* Mock workspace grid */}
              <div className="grid gap-0 lg:grid-cols-12">
                {/* Conversation panel */}
                <div className="lg:col-span-8 p-5 sm:p-6 space-y-4 border-b lg:border-b-0 lg:border-r border-border-subtle">
                  <div className="flex items-start gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600">
                      <Cpu className="h-4 w-4 text-white" />
                    </div>
                    <div className="rounded-2xl rounded-tl-sm border border-border-subtle bg-bg-surface px-4 py-3 text-sm leading-relaxed text-text-primary">
                      <p className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-indigo-400">
                        InterviewAI
                      </p>
                      I noticed on your resume that you built a real-time chat app with Node.js and WebSockets. How did you handle message ordering and reconnection drops under concurrent load?
                    </div>
                  </div>

                  <div className="flex items-start gap-3 justify-end">
                    <div className="max-w-lg rounded-2xl rounded-tr-sm border border-indigo-500/25 bg-indigo-500/12 px-4 py-3 text-sm leading-relaxed text-indigo-50">
                      <p className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-indigo-300">
                        You (Aarav)
                      </p>
                      Each message receives a server-generated sequence ID and timestamp in PostgreSQL. On reconnect, clients send their last acknowledged ID to fetch missed messages cleanly with exponential backoff.
                    </div>
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-xs font-semibold text-white">
                      AS
                    </div>
                  </div>

                  <div className="flex items-center justify-between rounded-xl border border-border-subtle bg-bg-primary/60 px-4 py-2.5 text-xs text-text-muted">
                    <span className="inline-flex items-center gap-2">
                      <Mic className="h-3.5 w-3.5 text-indigo-400" />
                      AI is preparing a follow-up question on horizontal scaling...
                    </span>
                    <span className="hidden sm:inline font-mono text-indigo-300">Sample UI</span>
                  </div>
                </div>

                {/* Live resume context & score panel */}
                <div className="lg:col-span-4 p-5 space-y-5 bg-bg-surface/40">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-text-muted mb-2.5">
                      Resume Context Matched
                    </p>
                    <div className="flex items-center gap-2.5 rounded-xl border border-border-subtle bg-bg-surface p-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-cyan-500/12 text-cyan-400 border border-cyan-500/20">
                        <FileText className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-xs font-medium text-text-primary">
                          Aarav_SDE_2026.pdf
                        </p>
                        <p className="text-[11px] text-text-muted">
                          WebSockets • PostgreSQL • React
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">
                      Live Evaluation Preview
                    </p>
                    {[
                      { label: 'Technical Depth', value: 89, bar: 'bg-indigo-500' },
                      { label: 'Clarity & Structure', value: 92, bar: 'bg-emerald-500' },
                      { label: 'Scalability Thinking', value: 78, bar: 'bg-cyan-500' },
                    ].map((metric) => (
                      <div key={metric.label} className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span className="text-text-secondary">{metric.label}</span>
                          <span className="font-mono font-medium text-text-primary">
                            {metric.value}%
                          </span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.07]">
                          <div
                            className={`h-full rounded-full ${metric.bar}`}
                            style={{ width: `${metric.value}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Tech stack strip */}
          <div className="mt-10 flex flex-col items-center gap-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-text-muted">
              Architected with modern full-stack & AI technologies
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              {TECH_STACK_ITEMS.map((item) => (
                <span
                  key={item}
                  className="rounded-lg border border-border-subtle bg-bg-surface/70 px-3 py-1.5 text-xs font-medium text-text-secondary"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
