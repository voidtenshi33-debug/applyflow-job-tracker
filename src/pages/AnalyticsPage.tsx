import { useMemo } from 'react';
import { useOutletContext } from 'react-router-dom';
import {
  BarChart3,
  Briefcase,
  CalendarCheck,
  Plus,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { useApplications } from '../hooks/useApplications';
import type { AppOutletContext } from '../layouts/AppLayout';
import {
  calculateMetrics,
  getJobTypeBreakdown,
  getMonthlyActivity,
  getStatusDistribution,
  getWorkModeBreakdown,
} from '../utils/analytics';
import { StatCard } from '../components/StatCard';
import { EmptyState } from '../components/EmptyState';
import {
  BreakdownBarChart,
  ChartCard,
  MonthlyActivityChart,
  StatusDistributionChart,
} from '../components/Charts';
import { cn } from '../utils/cn';

export function AnalyticsPage() {
  const { applications, loadSampleData } = useApplications();
  const { openCreateModal } = useOutletContext<AppOutletContext>();

  const metrics = useMemo(() => calculateMetrics(applications), [applications]);
  const statusDistribution = useMemo(
    () => getStatusDistribution(applications),
    [applications]
  );
  const monthlyActivity = useMemo(
    () => getMonthlyActivity(applications, 6),
    [applications]
  );
  const jobTypeBreakdown = useMemo(
    () => getJobTypeBreakdown(applications),
    [applications]
  );
  const workModeBreakdown = useMemo(
    () => getWorkModeBreakdown(applications),
    [applications]
  );

  if (applications.length === 0) {
    return (
      <EmptyState
        icon={BarChart3}
        title="No analytics data yet"
        description="Once you start tracking applications, ApplyFlow will compute your conversion rates, monthly activity, and stage breakdowns here."
        action={
          <button
            type="button"
            onClick={() => openCreateModal('Applied')}
            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            Add Application
          </button>
        }
        secondaryAction={
          <button
            type="button"
            onClick={loadSampleData}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-[#2A303E] dark:bg-[#181C26] dark:text-slate-200 dark:hover:bg-[#1E2330] cursor-pointer"
          >
            Load Sample Data
          </button>
        }
      />
    );
  }

  const funnelStages = [
    {
      label: 'Total Applied',
      count: metrics.total,
      pct: 100,
      color: 'bg-blue-500',
    },
    {
      label: 'Reached Shortlisted',
      count: metrics.shortlisted + metrics.interview + metrics.selected,
      pct: metrics.shortlistedConversionRate,
      color: 'bg-amber-500',
    },
    {
      label: 'Reached Interview',
      count: metrics.interview + metrics.selected,
      pct: metrics.interviewConversionRate,
      color: 'bg-indigo-500',
    },
    {
      label: 'Selected / Offer',
      count: metrics.selected,
      pct: metrics.successRate,
      color: 'bg-emerald-500',
    },
  ];

  return (
    <div className="space-y-6">
      {/* KPI strip */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          label="Total Applications"
          value={metrics.total}
          helper={`${metrics.activePipeline} currently active`}
          icon={Briefcase}
          tone="neutral"
        />
        <StatCard
          label="Applied → Shortlisted"
          value={`${metrics.shortlistedConversionRate}%`}
          helper={`${metrics.shortlisted + metrics.interview + metrics.selected} progressed past review`}
          icon={Sparkles}
          tone="amber"
        />
        <StatCard
          label="Interview Rate"
          value={`${metrics.interviewConversionRate}%`}
          helper={`${metrics.interview + metrics.selected} reached interview`}
          icon={CalendarCheck}
          tone="indigo"
        />
        <StatCard
          label="Success Rate"
          value={`${metrics.successRate}%`}
          helper={`${metrics.selected} offer${metrics.selected === 1 ? '' : 's'} received`}
          icon={TrendingUp}
          tone="emerald"
        />
      </section>

      {/* Primary charts */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        <div className="xl:col-span-7">
          <ChartCard
            title="Application & Interview Activity"
            subtitle="Monthly volume over the last 6 months"
          >
            <MonthlyActivityChart
              data={monthlyActivity}
              height={280}
              showInterviews
            />
            <div className="mt-3 flex items-center gap-5 text-xs text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-indigo-600" />
                Applications
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                Interviews
              </span>
            </div>
          </ChartCard>
        </div>

        <div className="xl:col-span-5">
          <ChartCard
            title="Status Distribution"
            subtitle="Share of applications in each stage"
          >
            <StatusDistributionChart
              data={statusDistribution}
              total={metrics.total}
              height={280}
            />
          </ChartCard>
        </div>
      </section>

      {/* Funnel + Breakdowns */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <ChartCard
          title="Conversion Funnel"
          subtitle="Cumulative stage progression"
        >
          <div className="space-y-4 pt-1">
            {funnelStages.map((stage) => (
              <div key={stage.label}>
                <div className="flex items-baseline justify-between text-xs mb-1.5">
                  <span className="font-medium text-slate-700 dark:text-slate-300">
                    {stage.label}
                  </span>
                  <span className="tabular-nums text-slate-500 dark:text-slate-400">
                    <strong className="font-semibold text-slate-900 dark:text-slate-100">
                      {stage.count}
                    </strong>{' '}
                    ({stage.pct}%)
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-[#1E2330]">
                  <div
                    className={cn(
                      'h-full rounded-full transition-all duration-500',
                      stage.color
                    )}
                    style={{ width: `${Math.min(100, stage.pct)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </ChartCard>

        <ChartCard
          title="By Job Type"
          subtitle="Internship vs full-time vs part-time"
        >
          <BreakdownBarChart
            data={jobTypeBreakdown}
            barColor="#4f46e5"
            height={210}
          />
        </ChartCard>

        <ChartCard
          title="By Work Mode"
          subtitle="Remote, hybrid, and on-site mix"
        >
          <BreakdownBarChart
            data={workModeBreakdown}
            barColor="#0ea5e9"
            height={210}
          />
        </ChartCard>
      </section>
    </div>
  );
}
