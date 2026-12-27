import { useLocation, Link } from 'react-router-dom';
import { Menu, Search, Bell, Plus } from 'lucide-react';
import Button from '../common/Button';
import { SAMPLE_USER } from '../../data/mockData';

const PAGE_TITLES = {
  '/dashboard': { title: 'Dashboard', subtitle: 'Track your interview readiness and recent progress' },
  '/resumes/upload': { title: 'Upload Resume', subtitle: 'Add your latest resume to personalize interviews' },
  '/resumes/analysis': { title: 'Resume Analysis', subtitle: 'Inspect extracted skills, projects, and ATS readiness' },
  '/interview/configure': { title: 'Interview Configuration', subtitle: 'Customize your role, focus area, and difficulty' },
  '/interview/live': { title: 'Live Interview', subtitle: 'Real-time AI mock interview workspace' },
  '/results': { title: 'Results & Feedback', subtitle: 'Review performance metrics and actionable insights' },
  '/history': { title: 'Interview History', subtitle: 'Browse and compare all past mock sessions' },
  '/profile': { title: 'User Profile', subtitle: 'Manage your account and target role preferences' },
};

export default function Navbar({ onOpenMobileMenu }) {
  const { pathname } = useLocation();
  const meta = PAGE_TITLES[pathname] || {
    title: 'InterviewAI',
    subtitle: 'AI-powered resume-based mock interviews',
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-4 border-b border-border-subtle bg-bg-primary/80 px-4 sm:px-6 lg:px-8 backdrop-blur-xl">
      {/* Left: mobile toggle + page title */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          onClick={onOpenMobileMenu}
          aria-label="Open menu"
          className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border-subtle bg-bg-surface text-text-secondary hover:bg-bg-elevated hover:text-text-primary lg:hidden cursor-pointer"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div className="min-w-0">
          <h1 className="truncate text-base sm:text-lg font-semibold tracking-tight text-text-primary">
            {meta.title}
          </h1>
          <p className="hidden sm:block truncate text-xs text-text-muted">
            {meta.subtitle}
          </p>
        </div>
      </div>

      {/* Right: search + notifications + CTA + avatar */}
      <div className="flex items-center gap-2 sm:gap-3">
        <div className="hidden md:flex items-center gap-2 rounded-xl border border-border-subtle bg-bg-surface px-3 py-2 text-xs text-text-muted w-56 lg:w-64 focus-within:border-indigo-500/40 transition-colors">
          <Search className="h-3.5 w-3.5 shrink-0" />
          <input
            type="text"
            placeholder="Search interviews, skills..."
            aria-label="Search interviews and skills"
            className="w-full bg-transparent text-text-primary placeholder:text-text-muted focus:outline-none"
          />
          <kbd className="rounded bg-white/[0.06] px-1.5 py-0.5 font-mono text-[10px] text-text-muted">
            ⌘K
          </kbd>
        </div>

        <button
          aria-label="Notifications"
          className="relative inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border-subtle bg-bg-surface text-text-secondary hover:bg-bg-elevated hover:text-text-primary transition-colors cursor-pointer"
        >
          <Bell className="h-4 w-4" />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-indigo-400 ring-2 ring-bg-surface" />
        </button>

        <Button
          as={Link}
          to="/interview/configure"
          size="sm"
          className="hidden sm:inline-flex"
        >
          <Plus className="h-3.5 w-3.5" />
          New Interview
        </Button>

        <Link
          to="/profile"
          aria-label="Open profile"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 text-xs font-semibold text-white ring-2 ring-white/10 hover:ring-indigo-400/50 transition-all"
        >
          {SAMPLE_USER.initials}
        </Link>
      </div>
    </header>
  );
}
