import { Link } from 'react-router-dom';
import { FileText, Upload, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import Card from '../common/Card';
import Button from '../common/Button';
import { ACTIVE_RESUME } from '../../data/mockData';

export default function ActiveResumeCard() {
  return (
    <Card className="p-5 sm:p-6 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between gap-3 mb-4">
          <div>
            <h2 className="text-base font-semibold text-text-primary">
              Active Resume
            </h2>
            <p className="mt-0.5 text-xs text-text-muted">
              Used to personalize your mock interviews
            </p>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/25 bg-emerald-500/12 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
            <CheckCircle2 className="h-3 w-3" />
            Ready
          </span>
        </div>

        <div className="flex items-center gap-3 rounded-xl border border-border-subtle bg-bg-primary/70 p-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-500/12 text-indigo-400 border border-indigo-500/20">
            <FileText className="h-5 w-5" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-text-primary">
              {ACTIVE_RESUME.fileName}
            </p>
            <p className="text-xs text-text-muted">{ACTIVE_RESUME.updatedAt}</p>
          </div>
          <div className="text-right shrink-0">
            <p className="font-mono text-lg font-bold text-emerald-400">
              {ACTIVE_RESUME.atsScore}
            </p>
            <p className="text-[10px] uppercase tracking-wider text-text-muted">ATS</p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-border-subtle bg-bg-elevated/60 p-3 text-center">
            <p className="font-mono text-lg font-semibold text-text-primary">
              {ACTIVE_RESUME.projects}
            </p>
            <p className="text-[11px] text-text-muted">Projects Parsed</p>
          </div>
          <div className="rounded-xl border border-border-subtle bg-bg-elevated/60 p-3 text-center">
            <p className="font-mono text-lg font-semibold text-text-primary">
              {ACTIVE_RESUME.experience}
            </p>
            <p className="text-[11px] text-text-muted">Internships</p>
          </div>
        </div>

        <div className="mt-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-text-muted mb-2">
            Detected Skills
          </p>
          <div className="flex flex-wrap gap-1.5">
            {ACTIVE_RESUME.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-lg border border-border-subtle bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-text-secondary"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-5 flex gap-2.5 pt-4 border-t border-border-subtle">
        <Button as={Link} to="/resumes/upload" variant="secondary" size="sm" className="flex-1">
          <Upload className="h-3.5 w-3.5" />
          Replace
        </Button>
        <Button as={Link} to="/resumes/analysis" variant="outline" size="sm" className="flex-1">
          View Analysis
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Button>
      </div>
    </Card>
  );
}
