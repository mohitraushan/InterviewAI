import { Link } from 'react-router-dom';
import Logo from '../common/Logo';

export default function Footer() {
  return (
    <footer className="border-t border-border-subtle bg-bg-secondary/60">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="space-y-2.5 max-w-sm">
            <Logo />
            <p className="text-sm text-text-muted leading-relaxed">
              An AI-powered resume-based mock interview platform built as a final-year B.Tech CSE project.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-text-secondary">
            <a href="#features" className="hover:text-text-primary transition-colors">
              Features
            </a>
            <a href="#how-it-works" className="hover:text-text-primary transition-colors">
              How It Works
            </a>
            <Link to="/dashboard" className="hover:text-text-primary transition-colors">
              Dashboard
            </Link>
            <Link to="/login" className="hover:text-text-primary transition-colors">
              Login
            </Link>
            <Link to="/signup" className="hover:text-text-primary transition-colors">
              Sign Up
            </Link>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-border-subtle pt-6 text-xs text-text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 InterviewAI. Built with React, Vite & Tailwind CSS.</p>
          <p>Phase 1 — Frontend Foundation</p>
        </div>
      </div>
    </footer>
  );
}
