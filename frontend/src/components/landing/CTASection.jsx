import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import Button from '../common/Button';

export default function CTASection() {
  return (
    <section className="py-20 lg:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-indigo-500/25 bg-gradient-to-br from-indigo-500/15 via-bg-surface to-violet-500/10 px-6 py-14 text-center sm:px-12 lg:py-16">
          <div className="pointer-events-none absolute inset-x-16 top-0 h-px bg-gradient-to-r from-transparent via-indigo-400/70 to-transparent" />
          <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 shadow-lg shadow-indigo-500/30">
            <Sparkles className="h-6 w-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-text-primary sm:text-4xl">
            Ready to walk into your next interview prepared?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm sm:text-base text-text-secondary">
            Explore the interactive InterviewAI dashboard preview built with clean React, Vite, and Tailwind CSS architecture.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button as={Link} to="/dashboard" size="lg" className="w-full sm:w-auto">
              Open Dashboard Preview
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button
              as={Link}
              to="/login"
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto"
            >
              Sign In
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
