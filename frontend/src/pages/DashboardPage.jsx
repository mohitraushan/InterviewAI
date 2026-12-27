import { Link } from 'react-router-dom';
import { Upload, Play, Sparkles } from 'lucide-react';
import Button from '../components/common/Button';
import StatCard from '../components/common/StatCard';
import PerformanceChart from '../components/dashboard/PerformanceChart';
import SkillBreakdown from '../components/dashboard/SkillBreakdown';
import ActiveResumeCard from '../components/dashboard/ActiveResumeCard';
import RecentInterviewsTable from '../components/dashboard/RecentInterviewsTable';
import RecommendationsCard from '../components/dashboard/RecommendationsCard';
import { SAMPLE_USER, DASHBOARD_STATS } from '../data/mockData';

export default function DashboardPage() {
  return (
    <div className="space-y-6 animate-fade-up">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-2xl border border-border-subtle bg-gradient-to-r from-indigo-500/12 via-bg-surface to-violet-500/10 p-5 sm:p-6">
        <div className="pointer-events-none absolute right-0 top-0 h-48 w-48 -translate-y-1/2 translate-x-1/4 rounded-full bg-indigo-500/15 blur-3xl" />
        <div className="relative flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Welcome back, {SAMPLE_USER.firstName}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-text-primary">
              Ready for your next mock interview?
            </h2>
            <p className="text-xs sm:text-sm text-text-secondary">
              Target role:{' '}
              <span className="font-medium text-text-primary">
                {SAMPLE_USER.targetRole}
              </span>{' '}
              • Displaying sample Phase 1 analytics
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <Button as={Link} to="/resumes/upload" variant="secondary" size="md">
              <Upload className="h-4 w-4" />
              Upload Resume
            </Button>
            <Button as={Link} to="/interview/configure" size="md">
              <Play className="h-4 w-4" />
              Start Interview
            </Button>
          </div>
        </div>
      </div>

      {/* KPI Stat Grid */}
      <section aria-label="Key metrics" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {DASHBOARD_STATS.map((stat) => (
          <StatCard key={stat.id} {...stat} />
        ))}
      </section>

      {/* Main Analytics Row */}
      <section className="grid gap-5 lg:grid-cols-12">
        <div className="lg:col-span-7 xl:col-span-8">
          <PerformanceChart />
        </div>
        <div className="lg:col-span-5 xl:col-span-4">
          <ActiveResumeCard />
        </div>
      </section>

      {/* Skill Breakdown + AI Recommendations */}
      <section className="grid gap-5 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <SkillBreakdown />
        </div>
        <div className="lg:col-span-5">
          <RecommendationsCard />
        </div>
      </section>

      {/* Recent Interviews Table */}
      <section>
        <RecentInterviewsTable />
      </section>
    </div>
  );
}
