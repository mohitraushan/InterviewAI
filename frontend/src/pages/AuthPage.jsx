import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Mail, Lock, User, Info } from 'lucide-react';
import Logo from '../components/common/Logo';
import Button from '../components/common/Button';
import Card from '../components/common/Card';

export default function AuthPage({ mode = 'login' }) {
  const isSignup = mode === 'signup';
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-bg-primary px-4 py-12 relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-60" />
      <div className="pointer-events-none absolute inset-0 bg-radial-glow" />

      <div className="relative w-full max-w-md space-y-6 animate-fade-up">
        <div className="flex flex-col items-center text-center space-y-2">
          <Link to="/">
            <Logo />
          </Link>
          <h1 className="mt-4 text-2xl font-bold tracking-tight text-text-primary">
            {isSignup ? 'Create your account' : 'Welcome back'}
          </h1>
          <p className="text-sm text-text-secondary">
            {isSignup
              ? 'Start preparing with resume-based AI mock interviews'
              : 'Sign in to access your InterviewAI dashboard'}
          </p>
        </div>

        <Card className="p-6 sm:p-7">
          <div className="mb-5 flex items-start gap-2.5 rounded-xl border border-indigo-500/20 bg-indigo-500/10 p-3 text-xs leading-relaxed text-indigo-200">
            <Info className="h-4 w-4 shrink-0 mt-0.5 text-indigo-400" />
            <span>
              Phase 1 UI preview — backend authentication will be connected in Phase 2. Submitting redirects to the sample dashboard.
            </span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {isSignup && (
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-text-secondary">
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted" />
                  <input
                    type="text"
                    placeholder="Aarav Sharma"
                    className="w-full rounded-xl border border-border-default bg-bg-primary py-2.5 pl-10 pr-4 text-sm text-text-primary placeholder:text-text-muted focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
                  />
                </div>
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-text-secondary">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted" />
                <input
                  type="email"
                  placeholder="you@university.edu"
                  className="w-full rounded-xl border border-border-default bg-bg-primary py-2.5 pl-10 pr-4 text-sm text-text-primary placeholder:text-text-muted focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-text-secondary">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted" />
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-border-default bg-bg-primary py-2.5 pl-10 pr-4 text-sm text-text-primary placeholder:text-text-muted focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
                />
              </div>
            </div>

            <Button type="submit" size="lg" className="w-full mt-2">
              {isSignup ? 'Create Account (Preview)' : 'Sign In (Preview)'}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </form>

          <p className="mt-5 text-center text-xs text-text-muted">
            {isSignup ? 'Already have an account?' : "Don't have an account?"}{' '}
            <Link
              to={isSignup ? '/login' : '/signup'}
              className="font-medium text-indigo-400 hover:text-indigo-300 transition-colors"
            >
              {isSignup ? 'Log in' : 'Sign up'}
            </Link>
          </p>
        </Card>

        <div className="text-center">
          <Link
            to="/"
            className="text-xs text-text-muted hover:text-text-primary transition-colors"
          >
            ← Back to Landing Page
          </Link>
        </div>
      </div>
    </div>
  );
}
