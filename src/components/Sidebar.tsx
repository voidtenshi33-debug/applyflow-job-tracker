import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Briefcase,
  Columns3,
  CalendarClock,
  BarChart3,
  Settings,
  X,
  ArrowUpRight,
} from 'lucide-react';
import { cn } from '../utils/cn';

interface SidebarProps {
  mobileOpen: boolean;
  onCloseMobile: () => void;
  totalApplications: number;
  upcomingInterviews: number;
}

export function Sidebar({
  mobileOpen,
  onCloseMobile,
  totalApplications,
  upcomingInterviews,
}: SidebarProps) {
  const navItems = [
    { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
    {
      to: '/applications',
      label: 'Applications',
      icon: Briefcase,
      badge: totalApplications > 0 ? totalApplications : undefined,
    },
    { to: '/pipeline', label: 'Pipeline', icon: Columns3 },
    {
      to: '/interviews',
      label: 'Interviews',
      icon: CalendarClock,
      badge: upcomingInterviews > 0 ? upcomingInterviews : undefined,
      highlightBadge: upcomingInterviews > 0,
    },
    { to: '/analytics', label: 'Analytics', icon: BarChart3 },
    { to: '/settings', label: 'Settings', icon: Settings },
  ];

  const renderContent = () => (
    <div className="flex h-full flex-col">
      {/* Brand header */}
      <div className="flex h-16 items-center justify-between px-5 border-b border-slate-200/70 dark:border-[#1E2330]">
        <NavLink
          to="/"
          onClick={onCloseMobile}
          className="flex items-center gap-2.5 group"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-sm">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-4.5 w-4.5"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 17L10 7l4 8 3-4 2 6" />
            </svg>
          </div>
          <div className="leading-tight">
            <span className="block text-[15px] font-semibold tracking-tight text-slate-900 dark:text-slate-50">
              ApplyFlow
            </span>
            <span className="block text-[11px] font-medium text-slate-500 dark:text-slate-400">
              Career Tracker
            </span>
          </div>
        </NavLink>
        <button
          type="button"
          onClick={onCloseMobile}
          className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 lg:hidden dark:hover:bg-slate-800 dark:hover:text-slate-200 cursor-pointer"
          aria-label="Close navigation menu"
        >
          <X className="h-4.5 w-4.5" />
        </button>
      </div>

      {/* Navigation links */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1 thin-scrollbar" aria-label="Main navigation">
        <p className="px-3 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
          Workspace
        </p>
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={onCloseMobile}
              className={({ isActive }) =>
                cn(
                  'group flex items-center justify-between gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300'
                    : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-[#181C26] dark:hover:text-slate-100'
                )
              }
            >
              {({ isActive }) => (
                <>
                  <span className="flex items-center gap-2.5 min-w-0">
                    <Icon
                      className={cn(
                        'h-4 w-4 shrink-0 transition-colors',
                        isActive
                          ? 'text-indigo-600 dark:text-indigo-400'
                          : 'text-slate-400 group-hover:text-slate-600 dark:text-slate-500 dark:group-hover:text-slate-300'
                      )}
                      aria-hidden="true"
                    />
                    <span className="truncate">{item.label}</span>
                  </span>
                  {item.badge !== undefined ? (
                    <span
                      className={cn(
                        'inline-flex h-5 min-w-[20px] items-center justify-center rounded-full px-1.5 text-[11px] font-semibold tabular-nums',
                        item.highlightBadge
                          ? 'bg-indigo-600 text-white dark:bg-indigo-500'
                          : isActive
                          ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-500/25 dark:text-indigo-200'
                          : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                      )}
                    >
                      {item.badge}
                    </span>
                  ) : null}
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Footer note */}
      <div className="p-3 border-t border-slate-200/70 dark:border-[#1E2330]">
        <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-3 dark:bg-[#161A23] dark:border-[#222733]">
          <p className="text-xs font-medium text-slate-800 dark:text-slate-200">
            Local-first storage
          </p>
          <p className="mt-1 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
            All records stay private in your browser and persist across refreshes.
          </p>
          <NavLink
            to="/settings"
            onClick={onCloseMobile}
            className="mt-2 inline-flex items-center gap-1 text-[11px] font-medium text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300"
          >
            Manage data
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </NavLink>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:flex lg:w-60 lg:flex-col border-r border-slate-200/80 bg-white dark:border-[#1E2330] dark:bg-[#0F1218]">
        {renderContent()}
      </aside>

      {/* Mobile drawer */}
      {mobileOpen ? (
        <div className="fixed inset-0 z-40 lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation menu">
          <div
            className="fixed inset-0 bg-slate-950/40 backdrop-blur-[2px] animate-fade-in dark:bg-black/65"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="fixed inset-y-0 left-0 z-50 w-64 max-w-[82vw] border-r border-slate-200 bg-white shadow-xl dark:border-[#1E2330] dark:bg-[#0F1218]">
            {renderContent()}
          </aside>
        </div>
      ) : null}
    </>
  );
}
