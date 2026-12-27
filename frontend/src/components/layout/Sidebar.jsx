import { NavLink, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Upload,
  FileSearch,
  SlidersHorizontal,
  Mic,
  BarChart3,
  History,
  User,
  PanelLeftClose,
  PanelLeftOpen,
  X,
  Sparkles,
} from 'lucide-react';
import Logo from '../common/Logo';
import { SAMPLE_USER } from '../../data/mockData';

const NAV_GROUPS = [
  {
    label: 'Overview',
    items: [
      { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    ],
  },
  {
    label: 'Resume',
    items: [
      { to: '/resumes/upload', label: 'Upload Resume', icon: Upload },
      { to: '/resumes/analysis', label: 'Resume Analysis', icon: FileSearch },
    ],
  },
  {
    label: 'Interviews',
    items: [
      { to: '/interview/configure', label: 'Configure', icon: SlidersHorizontal },
      { to: '/interview/live', label: 'Live Interview', icon: Mic, badge: 'AI' },
      { to: '/results', label: 'Results & Feedback', icon: BarChart3 },
      { to: '/history', label: 'History', icon: History },
    ],
  },
  {
    label: 'Account',
    items: [
      { to: '/profile', label: 'Profile', icon: User },
    ],
  },
];

function SidebarContent({ collapsed, onToggleCollapse, onCloseMobile }) {
  return (
    <div className="flex h-full flex-col bg-bg-secondary border-r border-border-subtle">
      {/* Brand header */}
      <div
        className={`flex h-16 shrink-0 items-center border-b border-border-subtle px-4 ${
          collapsed ? 'justify-center' : 'justify-between'
        }`}
      >
        <Link to="/" onClick={onCloseMobile} className="focus:outline-none">
          <Logo collapsed={collapsed} />
        </Link>

        {/* Mobile close button */}
        <button
          onClick={onCloseMobile}
          aria-label="Close navigation"
          className="rounded-lg p-1.5 text-text-secondary hover:bg-white/[0.06] hover:text-text-primary lg:hidden cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Desktop collapse button (expanded state) */}
        {!collapsed && (
          <button
            onClick={onToggleCollapse}
            aria-label="Collapse sidebar"
            className="hidden lg:inline-flex rounded-lg p-1.5 text-text-muted hover:bg-white/[0.06] hover:text-text-primary transition-colors cursor-pointer"
          >
            <PanelLeftClose className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Navigation items */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
        {NAV_GROUPS.map((group) => (
          <div key={group.label}>
            {!collapsed && (
              <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-text-muted">
                {group.label}
              </p>
            )}
            <ul className="space-y-1">
              {group.items.map(({ to, label, icon: Icon, badge }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    onClick={onCloseMobile}
                    title={collapsed ? label : undefined}
                    className={({ isActive }) =>
                      `group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-150 ${
                        collapsed ? 'justify-center' : ''
                      } ${
                        isActive
                          ? 'bg-indigo-500/12 text-white ring-1 ring-indigo-500/25'
                          : 'text-text-secondary hover:bg-white/[0.04] hover:text-text-primary'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        {isActive && (
                          <span className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-1 rounded-r-full bg-indigo-400" />
                        )}
                        <Icon
                          className={`h-[18px] w-[18px] shrink-0 transition-colors ${
                            isActive
                              ? 'text-indigo-400'
                              : 'text-text-muted group-hover:text-text-primary'
                          }`}
                        />
                        {!collapsed && (
                          <>
                            <span className="flex-1 truncate">{label}</span>
                            {badge && (
                              <span className="rounded-md bg-violet-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-violet-300 border border-violet-500/25">
                                {badge}
                              </span>
                            )}
                          </>
                        )}
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      {/* Expand button when collapsed */}
      {collapsed && (
        <div className="hidden lg:flex justify-center pb-3">
          <button
            onClick={onToggleCollapse}
            aria-label="Expand sidebar"
            className="rounded-lg p-2 text-text-muted hover:bg-white/[0.06] hover:text-text-primary transition-colors cursor-pointer"
          >
            <PanelLeftOpen className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Phase 1 preview card */}
      {!collapsed && (
        <div className="mx-3 mb-3 rounded-xl border border-indigo-500/20 bg-gradient-to-br from-indigo-500/10 via-violet-500/5 to-transparent p-3.5">
          <div className="flex items-center gap-2 text-xs font-semibold text-indigo-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Phase 1 Preview</span>
          </div>
          <p className="mt-1.5 text-[11px] leading-relaxed text-text-secondary">
            Frontend foundation with sample data. Backend & Gemini AI arrive in upcoming phases.
          </p>
        </div>
      )}

      {/* User profile strip */}
      <div className="border-t border-border-subtle p-3">
        <Link
          to="/profile"
          onClick={onCloseMobile}
          className={`flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-white/[0.04] ${
            collapsed ? 'justify-center' : ''
          }`}
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 text-xs font-semibold text-white ring-2 ring-white/10">
            {SAMPLE_USER.initials}
          </div>
          {!collapsed && (
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-text-primary">
                {SAMPLE_USER.name}
              </p>
              <p className="truncate text-xs text-text-muted">
                {SAMPLE_USER.role}
              </p>
            </div>
          )}
        </Link>
      </div>
    </div>
  );
}

export default function Sidebar({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}) {
  return (
    <>
      {/* Desktop persistent sidebar */}
      <aside
        className={`hidden lg:block shrink-0 transition-[width] duration-250 ease-out ${
          collapsed ? 'w-[76px]' : 'w-[260px]'
        }`}
      >
        <div className="sticky top-0 h-screen">
          <SidebarContent
            collapsed={collapsed}
            onToggleCollapse={onToggleCollapse}
            onCloseMobile={onCloseMobile}
          />
        </div>
      </aside>

      {/* Mobile slide-over drawer */}
      <div
        className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-200 ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="absolute inset-0 bg-black/65 backdrop-blur-sm"
          onClick={onCloseMobile}
        />
        <aside
          className={`relative h-full w-[268px] max-w-[82vw] transition-transform duration-250 ease-out ${
            mobileOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <SidebarContent
            collapsed={false}
            onToggleCollapse={() => {}}
            onCloseMobile={onCloseMobile}
          />
        </aside>
      </div>
    </>
  );
}
