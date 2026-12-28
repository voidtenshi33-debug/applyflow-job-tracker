import { Menu, Moon, Plus, Sun } from 'lucide-react';
import type { Theme } from '../hooks/useTheme';

interface NavbarProps {
  title: string;
  subtitle?: string;
  theme: Theme;
  onToggleTheme: () => void;
  onOpenMobileMenu: () => void;
  onAddApplication: () => void;
}

export function Navbar({
  title,
  subtitle,
  theme,
  onToggleTheme,
  onOpenMobileMenu,
  onAddApplication,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-3 border-b border-slate-200/80 bg-white/85 px-4 sm:px-6 lg:px-8 backdrop-blur-md dark:border-[#1E2330] dark:bg-[#0F1218]/85">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200/80 bg-white text-slate-600 transition-colors hover:bg-slate-50 lg:hidden dark:border-[#252B38] dark:bg-[#151922] dark:text-slate-300 dark:hover:bg-[#1C212E] cursor-pointer"
          aria-label="Open navigation menu"
        >
          <Menu className="h-4.5 w-4.5" />
        </button>
        <div className="min-w-0">
          <h1 className="truncate text-base sm:text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-50">
            {title}
          </h1>
          {subtitle ? (
            <p className="hidden sm:block truncate text-xs text-slate-500 dark:text-slate-400">
              {subtitle}
            </p>
          ) : null}
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={onToggleTheme}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200/80 bg-white text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 dark:border-[#252B38] dark:bg-[#151922] dark:text-slate-300 dark:hover:bg-[#1C212E] dark:hover:text-slate-100 cursor-pointer"
          aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
        >
          {theme === 'dark' ? (
            <Sun className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Moon className="h-4 w-4" aria-hidden="true" />
          )}
        </button>

        <button
          type="button"
          onClick={onAddApplication}
          className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-indigo-600 px-3 sm:px-3.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-indigo-700 active:bg-indigo-800 dark:bg-indigo-600 dark:hover:bg-indigo-500 cursor-pointer"
        >
          <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="hidden sm:inline">Add Application</span>
          <span className="sm:hidden">Add</span>
        </button>
      </div>
    </header>
  );
}
