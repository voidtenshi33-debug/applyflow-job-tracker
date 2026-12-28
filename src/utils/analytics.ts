import {
  APPLICATION_STATUSES,
  JOB_TYPES,
  WORK_MODES,
  type Application,
  type ApplicationFilters,
  type ApplicationStatus,
} from '../types/application';
import { isWithinDays } from './date';

export const STATUS_COLORS: Record<ApplicationStatus, string> = {
  Applied: '#3b82f6',
  Shortlisted: '#f59e0b',
  Interview: '#6366f1',
  Selected: '#10b981',
  Rejected: '#f43f5e',
};

export interface DashboardMetrics {
  total: number;
  applied: number;
  shortlisted: number;
  interview: number;
  selected: number;
  rejected: number;
  activePipeline: number;
  successRate: number; // Selected / total %
  shortlistedConversionRate: number; // (Shortlisted + Interview + Selected) / total %
  interviewConversionRate: number; // (Interview + Selected) / total %
  upcomingInterviewsCount: number;
}

export function calculateMetrics(applications: Application[]): DashboardMetrics {
  const counts: Record<ApplicationStatus, number> = {
    Applied: 0,
    Shortlisted: 0,
    Interview: 0,
    Selected: 0,
    Rejected: 0,
  };

  let upcomingInterviewsCount = 0;
  const nowThreshold = Date.now() - 60 * 60 * 1000;

  for (const app of applications) {
    counts[app.status] += 1;
    if (app.interviewDate) {
      const t = new Date(app.interviewDate).getTime();
      if (!Number.isNaN(t) && t >= nowThreshold) {
        upcomingInterviewsCount += 1;
      }
    }
  }

  const total = applications.length;
  const reachedShortlist = counts.Shortlisted + counts.Interview + counts.Selected;
  const reachedInterview = counts.Interview + counts.Selected;

  return {
    total,
    applied: counts.Applied,
    shortlisted: counts.Shortlisted,
    interview: counts.Interview,
    selected: counts.Selected,
    rejected: counts.Rejected,
    activePipeline: counts.Applied + counts.Shortlisted + counts.Interview,
    successRate: total > 0 ? Math.round((counts.Selected / total) * 100) : 0,
    shortlistedConversionRate:
      total > 0 ? Math.round((reachedShortlist / total) * 100) : 0,
    interviewConversionRate:
      total > 0 ? Math.round((reachedInterview / total) * 100) : 0,
    upcomingInterviewsCount,
  };
}

export interface StatusDistributionItem {
  name: ApplicationStatus;
  value: number;
  color: string;
  percentage: number;
}

export function getStatusDistribution(applications: Application[]): StatusDistributionItem[] {
  const total = applications.length;
  return APPLICATION_STATUSES.map((status) => {
    const value = applications.filter((a) => a.status === status).length;
    return {
      name: status,
      value,
      color: STATUS_COLORS[status],
      percentage: total > 0 ? Math.round((value / total) * 100) : 0,
    };
  });
}

export interface MonthlyActivityPoint {
  month: string;
  monthKey: string;
  applications: number;
  interviews: number;
}

export function getMonthlyActivity(
  applications: Application[],
  monthsBack = 6
): MonthlyActivityPoint[] {
  const now = new Date();
  const buckets: MonthlyActivityPoint[] = [];

  for (let i = monthsBack - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    const label = d.toLocaleDateString('en-US', { month: 'short' });
    buckets.push({ month: label, monthKey: key, applications: 0, interviews: 0 });
  }

  const bucketMap = new Map(buckets.map((b) => [b.monthKey, b]));

  for (const app of applications) {
    if (app.appliedDate) {
      const appKey = app.appliedDate.slice(0, 7);
      const bucket = bucketMap.get(appKey);
      if (bucket) {
        bucket.applications += 1;
      }
    }
    if (app.interviewDate) {
      const intKey = app.interviewDate.slice(0, 7);
      const bucket = bucketMap.get(intKey);
      if (bucket) {
        bucket.interviews += 1;
      }
    }
  }

  return buckets;
}

export interface CategoryBreakdownItem {
  name: string;
  count: number;
  percentage: number;
}

export function getJobTypeBreakdown(applications: Application[]): CategoryBreakdownItem[] {
  const total = applications.length;
  return JOB_TYPES.map((type) => {
    const count = applications.filter((a) => a.jobType === type).length;
    return {
      name: type,
      count,
      percentage: total > 0 ? Math.round((count / total) * 100) : 0,
    };
  });
}

export function getWorkModeBreakdown(applications: Application[]): CategoryBreakdownItem[] {
  const total = applications.length;
  return WORK_MODES.map((mode) => {
    const count = applications.filter((a) => a.workMode === mode).length;
    return {
      name: mode,
      count,
      percentage: total > 0 ? Math.round((count / total) * 100) : 0,
    };
  });
}

export function filterAndSortApplications(
  applications: Application[],
  filters: ApplicationFilters
): Application[] {
  const query = filters.search.trim().toLowerCase();

  const filtered = applications.filter((app) => {
    if (query) {
      const matchesSearch =
        app.company.toLowerCase().includes(query) ||
        app.role.toLowerCase().includes(query) ||
        app.notes.toLowerCase().includes(query);
      if (!matchesSearch) return false;
    }

    if (filters.status !== 'All' && app.status !== filters.status) {
      return false;
    }

    if (filters.jobType !== 'All' && app.jobType !== filters.jobType) {
      return false;
    }

    if (filters.dateRange !== 'all') {
      const days =
        filters.dateRange === '7d' ? 7 : filters.dateRange === '30d' ? 30 : 90;
      if (!isWithinDays(app.appliedDate, days)) return false;
    }

    return true;
  });

  return [...filtered].sort((a, b) => {
    switch (filters.sortBy) {
      case 'newest': {
        const diff = b.appliedDate.localeCompare(a.appliedDate);
        return diff !== 0 ? diff : b.createdAt.localeCompare(a.createdAt);
      }
      case 'oldest': {
        const diff = a.appliedDate.localeCompare(b.appliedDate);
        return diff !== 0 ? diff : a.createdAt.localeCompare(b.createdAt);
      }
      case 'company-asc':
        return a.company.localeCompare(b.company);
      case 'company-desc':
        return b.company.localeCompare(a.company);
      default:
        return 0;
    }
  });
}

export function getCompanyInitials(company: string): string {
  const parts = company.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

const AVATAR_TONES = [
  'bg-indigo-50 text-indigo-700 border-indigo-100 dark:bg-indigo-500/15 dark:text-indigo-300 dark:border-indigo-500/25',
  'bg-sky-50 text-sky-700 border-sky-100 dark:bg-sky-500/15 dark:text-sky-300 dark:border-sky-500/25',
  'bg-emerald-50 text-emerald-700 border-emerald-100 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/25',
  'bg-amber-50 text-amber-700 border-amber-100 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/25',
  'bg-violet-50 text-violet-700 border-violet-100 dark:bg-violet-500/15 dark:text-violet-300 dark:border-violet-500/25',
  'bg-rose-50 text-rose-700 border-rose-100 dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-500/25',
];

export function getCompanyAvatarTone(company: string): string {
  let hash = 0;
  for (let i = 0; i < company.length; i++) {
    hash = (hash * 31 + company.charCodeAt(i)) | 0;
  }
  return AVATAR_TONES[Math.abs(hash) % AVATAR_TONES.length];
}
