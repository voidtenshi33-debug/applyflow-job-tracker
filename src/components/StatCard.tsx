import type { LucideIcon } from 'lucide-react';
import { cn } from '../utils/cn';

interface StatCardProps {
  label: string;
  value: string | number;
  helper?: string;
  icon: LucideIcon;
  tone?: 'neutral' | 'blue' | 'amber' | 'indigo' | 'emerald' | 'rose';
  className?: string;
}

const TONE_ICON_STYLES: Record<NonNullable<StatCardProps['tone']>, string> = {
  neutral: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300',
  blue: 'bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400',
  amber: 'bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400',
  indigo: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400',
  emerald: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400',
  rose: 'bg-rose-50 text-rose-600 dark:bg-rose-500/15 dark:text-rose-400',
};

export function StatCard({
  label,
  value,
  helper,
  icon: Icon,
  tone = 'neutral',
  className,
}: StatCardProps) {
  return (
    <div
      className={cn(
        'flex flex-col rounded-xl border border-slate-200/80 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-colors hover:border-slate-300/80 dark:border-[#222733] dark:bg-[#12151C] dark:hover:border-slate-700/80',
        className
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <p className="text-xs font-medium leading-snug text-slate-500 dark:text-slate-400">
          {label}
        </p>
        <div
          className={cn(
            'flex h-8 w-8 shrink-0 items-center justify-center rounded-lg',
            TONE_ICON_STYLES[tone]
          )}
        >
          <Icon className="h-4 w-4" aria-hidden="true" />
        </div>
      </div>
      <div className="mt-auto pt-2">
        <p className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50 tabular-nums">
          {value}
        </p>
        {helper ? (
          <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400 truncate">
            {helper}
          </p>
        ) : null}
      </div>
    </div>
  );
}
