import { useMemo, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import {
  Briefcase,
  LayoutGrid,
  List,
  Plus,
  RotateCcw,
  Search,
  X,
} from 'lucide-react';
import { useApplications } from '../hooks/useApplications';
import type { AppOutletContext } from '../layouts/AppLayout';
import {
  APPLICATION_STATUSES,
  JOB_TYPES,
  type ApplicationFilters,
  type ApplicationStatus,
  type DateRangeFilter,
  type JobType,
  type SortOption,
} from '../types/application';
import { filterAndSortApplications } from '../utils/analytics';
import { ApplicationTable } from '../components/ApplicationTable';
import { ApplicationCard } from '../components/ApplicationCard';
import { EmptyState } from '../components/EmptyState';
import { cn } from '../utils/cn';

const INITIAL_FILTERS: ApplicationFilters = {
  search: '',
  status: 'All',
  jobType: 'All',
  dateRange: 'all',
  sortBy: 'newest',
};

export function ApplicationsPage() {
  const { applications, updateStatus, loadSampleData } = useApplications();
  const { openCreateModal, openEditModal, requestDeleteApplication } =
    useOutletContext<AppOutletContext>();

  const [filters, setFilters] = useState<ApplicationFilters>(INITIAL_FILTERS);
  const [viewMode, setViewMode] = useState<'table' | 'grid'>('table');

  const filteredApplications = useMemo(
    () => filterAndSortApplications(applications, filters),
    [applications, filters]
  );

  const activeFilterCount =
    (filters.search.trim() ? 1 : 0) +
    (filters.status !== 'All' ? 1 : 0) +
    (filters.jobType !== 'All' ? 1 : 0) +
    (filters.dateRange !== 'all' ? 1 : 0);

  const resetFilters = () => setFilters(INITIAL_FILTERS);

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.03)] dark:border-[#222733] dark:bg-[#12151C] space-y-3">
        <div className="flex flex-col lg:flex-row lg:items-center gap-3">
          {/* Search input */}
          <div className="relative flex-1 min-w-0">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={filters.search}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, search: e.target.value }))
              }
              placeholder="Search company or role..."
              aria-label="Search applications"
              className="w-full rounded-lg border border-slate-200 bg-slate-50/70 py-2 pl-9 pr-9 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-[#2A303E] dark:bg-[#0F1218] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:bg-[#0F1218]"
            />
            {filters.search ? (
              <button
                type="button"
                onClick={() => setFilters((prev) => ({ ...prev, search: '' }))}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-slate-400 hover:bg-slate-200/70 hover:text-slate-600 dark:hover:bg-slate-800 dark:hover:text-slate-200 cursor-pointer"
                aria-label="Clear search"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            ) : null}
          </div>

          {/* Filter dropdowns */}
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5">
            <select
              aria-label="Filter by status"
              value={filters.status}
              onChange={(e) =>
                setFilters((prev) => ({
                  ...prev,
                  status: e.target.value as ApplicationStatus | 'All',
                }))
              }
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs sm:text-sm text-slate-700 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-[#2A303E] dark:bg-[#0F1218] dark:text-slate-200 cursor-pointer"
            >
              <option value="All">All statuses</option>
              {APPLICATION_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by job type"
              value={filters.jobType}
              onChange={(e) =>
                setFilters((prev) => ({
                  ...prev,
                  jobType: e.target.value as JobType | 'All',
                }))
              }
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs sm:text-sm text-slate-700 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-[#2A303E] dark:bg-[#0F1218] dark:text-slate-200 cursor-pointer"
            >
              <option value="All">All types</option>
              {JOB_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by application date"
              value={filters.dateRange}
              onChange={(e) =>
                setFilters((prev) => ({
                  ...prev,
                  dateRange: e.target.value as DateRangeFilter,
                }))
              }
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs sm:text-sm text-slate-700 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-[#2A303E] dark:bg-[#0F1218] dark:text-slate-200 cursor-pointer"
            >
              <option value="all">All time</option>
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 90 days</option>
            </select>

            <select
              aria-label="Sort applications"
              value={filters.sortBy}
              onChange={(e) =>
                setFilters((prev) => ({
                  ...prev,
                  sortBy: e.target.value as SortOption,
                }))
              }
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs sm:text-sm text-slate-700 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-[#2A303E] dark:bg-[#0F1218] dark:text-slate-200 cursor-pointer"
            >
              <option value="newest">Sort: Newest</option>
              <option value="oldest">Sort: Oldest</option>
              <option value="company-asc">Company: A–Z</option>
              <option value="company-desc">Company: Z–A</option>
            </select>
          </div>
        </div>

        {/* Sub-bar with count, reset, view switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-[#1E2330]">
          <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
            <span className="tabular-nums">
              Showing{' '}
              <strong className="font-semibold text-slate-900 dark:text-slate-100">
                {filteredApplications.length}
              </strong>{' '}
              of{' '}
              <strong className="font-semibold text-slate-900 dark:text-slate-100">
                {applications.length}
              </strong>{' '}
              {applications.length === 1 ? 'application' : 'applications'}
            </span>
            {activeFilterCount > 0 ? (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-indigo-600 hover:bg-indigo-50 dark:text-indigo-400 dark:hover:bg-indigo-500/15 cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                Reset ({activeFilterCount})
              </button>
            ) : null}
          </div>

          <div
            className="hidden md:inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5 dark:border-[#252B38] dark:bg-[#0F1218]"
            role="group"
            aria-label="View layout"
          >
            <button
              type="button"
              onClick={() => setViewMode('table')}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer',
                viewMode === 'table'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-[#1B202C] dark:text-slate-100'
                  : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
              )}
              aria-pressed={viewMode === 'table'}
            >
              <List className="h-3.5 w-3.5" aria-hidden="true" />
              Table
            </button>
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer',
                viewMode === 'grid'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-[#1B202C] dark:text-slate-100'
                  : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
              )}
              aria-pressed={viewMode === 'grid'}
            >
              <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
              Cards
            </button>
          </div>
        </div>
      </div>

      {/* Results */}
      {applications.length === 0 ? (
        <EmptyState
          icon={Briefcase}
          title="No applications tracked yet"
          description="Keep every internship and job application organized in one place. Add your first opportunity or load sample records to explore."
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
      ) : filteredApplications.length === 0 ? (
        <EmptyState
          icon={Search}
          title="No matching applications"
          description="Try adjusting your search keywords or clearing your active filters."
          action={
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-[#2A303E] dark:bg-[#181C26] dark:text-slate-200 dark:hover:bg-[#1E2330] cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              Reset Filters
            </button>
          }
        />
      ) : (
        <>
          {/* Mobile always uses card layout for zero horizontal overflow */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 md:hidden">
            {filteredApplications.map((app) => (
              <ApplicationCard
                key={app.id}
                application={app}
                onEdit={openEditModal}
                onDelete={requestDeleteApplication}
                onStatusChange={updateStatus}
              />
            ))}
          </div>

          {/* Desktop respects toggle */}
          <div className="hidden md:block">
            {viewMode === 'table' ? (
              <ApplicationTable
                applications={filteredApplications}
                onEdit={openEditModal}
                onDelete={requestDeleteApplication}
                onStatusChange={updateStatus}
              />
            ) : (
              <div className="grid grid-cols-2 xl:grid-cols-3 gap-4">
                {filteredApplications.map((app) => (
                  <ApplicationCard
                    key={app.id}
                    application={app}
                    onEdit={openEditModal}
                    onDelete={requestDeleteApplication}
                    onStatusChange={updateStatus}
                  />
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
