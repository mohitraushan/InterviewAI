import { Link } from 'react-router-dom';
import { ArrowLeft, Layers } from 'lucide-react';
import Card from '../components/common/Card';
import Badge from '../components/common/Badge';
import Button from '../components/common/Button';

export default function ComingSoonPage({ title, description, phase }) {
  return (
    <div className="flex min-h-[60vh] items-center justify-center animate-fade-up">
      <Card className="max-w-lg w-full p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-indigo-500/25 bg-indigo-500/12 text-indigo-400">
          <Layers className="h-6 w-6" />
        </div>
        <div className="mt-4 flex justify-center">
          <Badge tone="indigo">{phase}</Badge>
        </div>
        <h2 className="mt-3 text-xl font-bold text-text-primary">{title}</h2>
        <p className="mt-2 text-sm leading-relaxed text-text-secondary">
          {description}
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Button as={Link} to="/dashboard" variant="secondary" size="sm">
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Dashboard
          </Button>
        </div>
      </Card>
    </div>
  );
}
