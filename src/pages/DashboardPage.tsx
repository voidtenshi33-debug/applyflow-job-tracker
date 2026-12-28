import { useMemo, useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import {
  ArrowRight,
  Briefcase,
  CalendarClock,
  CheckCircle2,
  Clock,
  Info,
  Plus,
  Send,
  Sparkles,
  TrendingUp,
  XCircle,
} from 'lucide-react';
import { useApplications } from '../hooks/useApplications';
import type { AppOutletContext } from '../layouts/AppLayout';
import {
  calculateMetrics,
  getMonthlyActivity,
  getStatusDistribution,
} from '../utils/analytics';
import {
  formatHeaderDate,
  formatInterviewDateTime,
  formatShortDate,
  getGreeting,
  getRelativeInterviewBadge,
  isUpcomingInterview,
} from '../utils/date';
import { StatCard } from '../components/StatCard';
import { StatusBadge } from '../components/StatusBadge';
import { CompanyAvatar } from '../components/CompanyAvatar';
import { EmptyState } from '../components/EmptyState';
import { ConfirmationDialog } from '../components/ConfirmationDialog';
import {
  ChartCard,
  MonthlyActivityChart,
  StatusDistributionChart,
} from '../components/Charts';
import { cn } from '../utils/cn';

const INTERVIEW_BADGE_TONES = {
  urgent:
    'bg-rose-50 text-rose-700 border-rose-200/80 dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-500/25',
  soon:
    'bg-amber-50 text-amber-700 border-amber-200/80 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/25',
  normal:
    'bg-slate-100 text-slate-600 border-slate-200/80 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700',
  past:
    'bg-slate-100 text-slate-500 border-slate-200/80 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700',
};

export function DashboardPage() {
  const { applications, hasSampleData, removeSampleData, loadSampleData } =
    useApplications();
  const { openCreateModal, openEditModal } = useOutletContext<AppOutletContext>();
  const [confirmRemoveSample, setConfirmRemoveSample] = useState(false);

  const metrics = useMemo(() => calculateMetrics(applications), [applications]);
  const statusDistribution = useMemo(
    () => getStatusDistribution(applications),
    [applications]
  );
  const monthlyActivity = useMemo(
    () => getMonthlyActivity(applications, 6),
    [applications]
  );

  const recentApplications = useMemo(() => {
    return [...applications]
      .sort((a, b) => {
        const dateDiff = b.appliedDate.localeCompare(a.appliedDate);
        return dateDiff !== 0 ? dateDiff : b.createdAt.localeCompare(a.createdAt);
      })
      .slice(0, 5);
  }, [applications]);

  const upcomingInterviews = useMemo(() => {
    return applications
      .filter((app) => app.interviewDate && isUpcomingInterview(app.interviewDate))
      .sort((a, b) => a.interviewDate.localeCompare(b.interviewDate))
      .slice(0, 4);
  }, [applications]);

  return (
    <div className="space-y-6">
      {/* Welcome header */}
      <section className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {formatHeaderDate()}
          </p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
            {getGreeting()}, welcome back
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {metrics.total === 0
              ? 'Start by adding your first internship or job application.'
              : metrics.upcomingInterviewsCount > 0
              ? `You have ${metrics.activePipeline} active applications and ${metrics.upcomingInterviewsCount} upcoming ${
                  metrics.upcomingInterviewsCount === 1 ? 'interview' : 'interviews'
                }.`
              : `You have ${metrics.activePipeline} active applications in your pipeline.`}
          </p>
        </div>

        {/* Success Rate summary pill */}
        <div className="flex items-center gap-4 rounded-xl border border-slate-200/80 bg-white px-4 py-3 shadow-[0_1px_2px_rgba(15,23,42,0.03)] dark:border-[#222733] dark:bg-[#12151C] shrink-0">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400">
            <TrendingUp className="h-4.5 w-4.5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-[11px] font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Success Rate
            </p>
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-semibold text-slate-900 dark:text-slate-50 tabular-nums">
                {metrics.successRate}%
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                {metrics.selected} selected of {metrics.total}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Sample data banner */}
      {hasSampleData ? (
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-xl border border-indigo-200/70 bg-indigo-50/70 px-4 py-3 dark:border-indigo-500/25 dark:bg-indigo-500/10">
          <div className="flex items-start sm:items-center gap-2.5 text-xs sm:text-sm text-indigo-900 dark:text-indigo-200">
            <Info className="h-4 w-4 shrink-0 text-indigo-600 mt-0.5 sm:mt-0 dark:text-indigo-400" aria-hidden="true" />
            <span>
              Exploring with sample data. Add your own applications or remove the sample entries anytime.
            </span>
          </div>
          <button
            type="button"
            onClick={() => setConfirmRemoveSample(true)}
            className="self-start sm:self-auto shrink-0 rounded-lg border border-indigo-200 bg-white px-3 py-1.5 text-xs font-medium text-indigo-700 transition-colors hover:bg-indigo-50 dark:border-indigo-500/30 dark:bg-[#141821] dark:text-indigo-300 dark:hover:bg-indigo-500/15 cursor-pointer"
          >
            Remove sample data
          </button>
        </div>
      ) : null}

      {/* Stat cards */}
      <section
        aria-label="Application summary metrics"
        className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-3 sm:gap-4"
      >
        <StatCard
          label="Total Applications"
          value={metrics.total}
          helper={`${metrics.activePipeline} active in pipeline`}
          icon={Briefcase}
          tone="neutral"
        />
        <StatCard
          label="Applied"
          value={metrics.applied}
          helper="Awaiting review"
          icon={Send}
          tone="blue"
        />
        <StatCard
          label="Shortlisted"
          value={metrics.shortlisted}
          helper={`${metrics.shortlistedConversionRate}% reached shortlist`}
          icon={Sparkles}
          tone="amber"
        />
        <StatCard
          label="Interviews"
          value={metrics.interview}
          helper={`${metrics.upcomingInterviewsCount} upcoming scheduled`}
          icon={CalendarClock}
          tone="indigo"
        />
        <StatCard
          label="Rejected"
          value={metrics.rejected}
          helper={`${metrics.selected} selected / offered`}
          icon={XCircle}
          tone="rose"
          className="col-span-2 md:col-span-1"
        />
      </section>

      {/* Conversion progress bar card */}
      {metrics.total > 0 ? (
        <section className="rounded-xl border border-slate-200/80 bg-white p-4 sm:p-5 shadow-[0_1px_2px_rgba(15,23,42,0.03)] dark:border-[#222733] dark:bg-[#12151C]">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Pipeline Conversion Snapshot
              </h3>
            </div>
            <Link
              to="/analytics"
              className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300"
            >
              View full analytics
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              {
                label: 'Applied → Shortlisted',
                value: metrics.shortlistedConversionRate,
                color: 'bg-amber-500',
              },
              {
                label: 'Applied → Interview',
                value: metrics.interviewConversionRate,
                color: 'bg-indigo-500',
              },
              {
                label: 'Overall Success (Selected)',
                value: metrics.successRate,
                color: 'bg-emerald-500',
              },
            ].map((bar) => (
              <div key={bar.label}>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-slate-600 dark:text-slate-400">{bar.label}</span>
                  <span className="font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                    {bar.value}%
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-[#1E2330]">
                  <div
                    className={cn('h-full rounded-full transition-all duration-500', bar.color)}
                    style={{ width: `${Math.min(100, bar.value)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {/* Charts */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-4 sm:gap-5">
        <div className="xl:col-span-5">
          <ChartCard
            title="Status Distribution"
            subtitle="Current breakdown across pipeline stages"
          >
            <StatusDistributionChart
              data={statusDistribution}
              total={metrics.total}
              height={230}
            />
          </ChartCard>
        </div>

        <div className="xl:col-span-7">
          <ChartCard
            title="Monthly Application Activity"
            subtitle="Applications submitted over the past 6 months"
          >
            <MonthlyActivityChart data={monthlyActivity} height={230} />
          </ChartCard>
        </div>
      </section>

      {/* Bottom split: Recent Applications & Upcoming Interviews */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-4 sm:gap-5">
        {/* Recent applications */}
        <div className="xl:col-span-7 rounded-xl border border-slate-200/80 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.03)] dark:border-[#222733] dark:bg-[#12151C] overflow-hidden">
          <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-5 py-4 dark:border-[#1E2330]">
            <div>
              <h2 className="text-sm font-semibold tracking-tight text-slate-900 dark:text-slate-100">
                Recent Applications
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Latest opportunities you added
              </p>
            </div>
            <Link
              to="/applications"
              className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300"
            >
              View all
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          {recentApplications.length === 0 ? (
            <div className="p-5">
              <EmptyState
                icon={Briefcase}
                title="No applications yet"
                description="Add your first internship or job application to populate your dashboard."
                compact
                action={
                  <button
                    type="button"
                    onClick={() => openCreateModal('Applied')}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-medium text-white hover:bg-indigo-700 cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add Application
                  </button>
                }
                secondaryAction={
                  <button
                    type="button"
                    onClick={loadSampleData}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-[#2A303E] dark:bg-[#181C26] dark:text-slate-200 dark:hover:bg-[#1E2330] cursor-pointer"
                  >
                    Load sample data
                  </button>
                }
              />
            </div>
          ) : (
            <ul className="divide-y divide-slate-100 dark:divide-[#1E2330]">
              {recentApplications.map((app) => (
                <li key={app.id}>
                  <button
                    type="button"
                    onClick={() => openEditModal(app)}
                    className="flex w-full items-center justify-between gap-3 px-5 py-3.5 text-left transition-colors hover:bg-slate-50/80 dark:hover:bg-[#161A23] cursor-pointer"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <CompanyAvatar company={app.company} />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                          {app.company}
                        </p>
                        <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                          {app.role} · {app.jobType}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="hidden sm:inline text-xs text-slate-400 tabular-nums">
                        {formatShortDate(app.appliedDate)}
                      </span>
                      <StatusBadge status={app.status} size="sm" />
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Upcoming interviews */}
        <div className="xl:col-span-5 rounded-xl border border-slate-200/80 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.03)] dark:border-[#222733] dark:bg-[#12151C] overflow-hidden">
          <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-5 py-4 dark:border-[#1E2330]">
            <div>
              <h2 className="text-sm font-semibold tracking-tight text-slate-900 dark:text-slate-100">
                Upcoming Interviews
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Your next scheduled rounds
              </p>
            </div>
            <Link
              to="/interviews"
              className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300"
            >
              View all
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          {upcomingInterviews.length === 0 ? (
            <div className="p-5">
              <EmptyState
                icon={CalendarClock}
                title="No interviews scheduled"
                description="Add an interview date to any application to keep upcoming rounds visible here."
                compact
                action={
                  <Link
                    to="/interviews"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-[#2A303E] dark:bg-[#181C26] dark:text-slate-200 dark:hover:bg-[#1E2330]"
                  >
                    Open Interviews
                  </Link>
                }
              />
            </div>
          ) : (
            <ul className="divide-y divide-slate-100 dark:divide-[#1E2330]">
              {upcomingInterviews.map((app) => {
                const { dateLabel, timeLabel } = formatInterviewDateTime(
                  app.interviewDate
                );
                const badge = getRelativeInterviewBadge(app.interviewDate);
                return (
                  <li key={app.id}>
                    <button
                      type="button"
                      onClick={() => openEditModal(app)}
                      className="flex w-full items-start justify-between gap-3 px-5 py-3.5 text-left transition-colors hover:bg-slate-50/80 dark:hover:bg-[#161A23] cursor-pointer"
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <CompanyAvatar company={app.company} />
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                            {app.company}
                          </p>
                          <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                            {app.role}
                          </p>
                          <p className="mt-1 inline-flex items-center gap-1 text-xs text-slate-600 dark:text-slate-300 tabular-nums">
                            <Clock className="h-3 w-3 text-indigo-500 shrink-0" aria-hidden="true" />
                            {dateLabel}
                            {timeLabel ? ` · ${timeLabel}` : ''}
                          </p>
                        </div>
                      </div>
                      <span
                        className={cn(
                          'shrink-0 rounded-full border px-2 py-0.5 text-[11px] font-medium whitespace-nowrap',
                          INTERVIEW_BADGE_TONES[badge.tone]
                        )}
                      >
                        {badge.label}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </section>

      <ConfirmationDialog
        isOpen={confirmRemoveSample}
        onClose={() => setConfirmRemoveSample(false)}
        onConfirm={removeSampleData}
        title="Remove sample data?"
        description="This removes only the preloaded sample entries. Any applications you added or edited will stay intact."
        confirmLabel="Remove samples"
        variant="warning"
      />
    </div>
  );
}
