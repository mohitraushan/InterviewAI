import { Routes, Route, Navigate } from 'react-router-dom';
import AppLayout from './components/layout/AppLayout';
import LandingPage from './pages/LandingPage';
import DashboardPage from './pages/DashboardPage';
import AuthPage from './pages/AuthPage';
import ComingSoonPage from './pages/ComingSoonPage';

export default function App() {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<AuthPage mode="login" />} />
      <Route path="/signup" element={<AuthPage mode="signup" />} />

      {/* App shell routes */}
      <Route element={<AppLayout />}>
        <Route path="/dashboard" element={<DashboardPage />} />

        <Route
          path="/resumes/upload"
          element={
            <ComingSoonPage
              phase="Planned • Phase 3"
              title="Resume Upload"
              description="Drag-and-drop PDF/DOCX upload connected to the Python FastAPI resume parsing service will be implemented in Phase 3."
            />
          }
        />
        <Route
          path="/resumes/analysis"
          element={
            <ComingSoonPage
              phase="Planned • Phase 3"
              title="Resume Analysis"
              description="Structured breakdown of extracted skills, projects, education, experience, and ATS readiness score."
            />
          }
        />
        <Route
          path="/interview/configure"
          element={
            <ComingSoonPage
              phase="Planned • Phase 4"
              title="Interview Configuration"
              description="Select target role, difficulty level, duration, interview type, and resume focus areas before starting your Gemini-powered mock interview."
            />
          }
        />
        <Route
          path="/interview/live"
          element={
            <ComingSoonPage
              phase="Planned • Phase 4"
              title="Live Interview Interface"
              description="Interactive real-time AI interview workspace with adaptive follow-up questions and response controls."
            />
          }
        />
        <Route
          path="/results"
          element={
            <ComingSoonPage
              phase="Planned • Phase 4"
              title="Interview Results & Feedback"
              description="Detailed AI evaluation scorecard with strengths, improvement tips, and question-by-question feedback."
            />
          }
        />
        <Route
          path="/history"
          element={
            <ComingSoonPage
              phase="Planned • Phase 4"
              title="Interview History"
              description="Searchable archive of all past mock interviews synced with PostgreSQL via Prisma ORM."
            />
          }
        />
        <Route
          path="/profile"
          element={
            <ComingSoonPage
              phase="Planned • Phase 2"
              title="User Profile & Settings"
              description="Account settings, target role preferences, and authentication management powered by Express & Supabase PostgreSQL."
            />
          }
        />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
