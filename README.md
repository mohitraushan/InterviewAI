# InterviewAI — AI-Powered Resume-Based Mock Interview Platform

A final-year B.Tech CSE project that analyzes uploaded resumes and conducts personalized, AI-driven mock interviews based on skills, projects, education, and experience.

## Project Structure

- `frontend/` — React.js + Vite + Tailwind CSS client application (**Phase 1 complete**)
- `backend/` — Node.js + Express.js + Prisma ORM + PostgreSQL (Supabase) API server (*Phase 2*)
- `ai-service/` — Python FastAPI service for resume parsing and Gemini AI integration (*Phase 3*)

## Getting Started (Frontend — Phase 1)

```bash
cd frontend
npm install
npm run dev
```

Open the local URL shown in the terminal (default: `http://localhost:5173`).

## Roadmap

1. **Phase 1:** Project structure, React + Vite + Tailwind CSS, routing, layout, sidebar, navbar, Landing Page, Dashboard UI with sample data *(Current)*
2. **Phase 2:** Backend setup (Express + Prisma + Supabase PostgreSQL), JWT authentication, User Profile API
3. **Phase 3:** Python FastAPI service for resume parsing (PDF/DOCX), Resume Upload & Analysis pages
4. **Phase 4:** Gemini API integration, Interview Configuration, Live Interview Interface, Feedback & History
5. **Phase 5:** Testing, optimization, deployment, and documentation
