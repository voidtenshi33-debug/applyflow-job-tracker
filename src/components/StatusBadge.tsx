import type { ApplicationStatus } from '../types/application';
import { cn } from '../utils/cn';

const STATUS_STYLES: Record<
  ApplicationStatus,
  { badge: string; dot: string }
> = {
  Applied: {
    badge:
      'bg-blue-50 text-blue-700 border-blue-200/70 dark:bg-blue-500/12 dark:text-blue-300 dark:border-blue-500/25',
    dot: 'bg-blue-500 dark:bg-blue-400',
  },
  Shortlisted: {
    badge:
      'bg-amber-50 text-amber-700 border-amber-200/80 dark:bg-amber-500/12 dark:text-amber-300 dark:border-amber-500/25',
    dot: 'bg-amber-500 dark:bg-amber-400',
  },
  Interview: {
    badge:
      'bg-indigo-50 text-indigo-700 border-indigo-200/80 dark:bg-indigo-500/15 dark:text-indigo-300 dark:border-indigo-500/30',
    dot: 'bg-indigo-500 dark:bg-indigo-400',
  },
  Selected: {
    badge:
      'bg-emerald-50 text-emerald-700 border-emerald-200/80 dark:bg-emerald-500/12 dark:text-emerald-300 dark:border-emerald-500/25',
    dot: 'bg-emerald-500 dark:bg-emerald-400',
  },
  Rejected: {
    badge:
      'bg-rose-50 text-rose-700 border-rose-200/80 dark:bg-rose-500/12 dark:text-rose-300 dark:border-rose-500/25',
    dot: 'bg-rose-500 dark:bg-rose-400',
  },
};

interface StatusBadgeProps {
  status: ApplicationStatus;
  size?: 'sm' | 'md';
  className?: string;
}

export function StatusBadge({ status, size = 'md', className }: StatusBadgeProps) {
  const styles = STATUS_STYLES[status];

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border font-medium whitespace-nowrap',
        size === 'sm' ? 'px-2 py-0.5 text-[11px]' : 'px-2.5 py-0.5 text-xs',
        styles.badge,
        className
      )}
    >
      <span className={cn('h-1.5 w-1.5 rounded-full shrink-0', styles.dot)} aria-hidden="true" />
      {status}
    </span>
  );
}
