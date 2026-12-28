import { useMemo, useState, type FormEvent } from 'react';
import { useOutletContext } from 'react-router-dom';
import {
  Calendar,
  CalendarClock,
  Clock,
  ExternalLink,
  Pencil,
  Plus,
  Trash2,
} from 'lucide-react';
import { useApplications } from '../hooks/useApplications';
import type { AppOutletContext } from '../layouts/AppLayout';
import type { Application } from '../types/application';
import {
  formatInterviewDateTime,
  getRelativeInterviewBadge,
  isUpcomingInterview,
  toRelativeDateTimeOffset,
} from '../utils/date';
import { CompanyAvatar } from '../components/CompanyAvatar';
import { StatusBadge } from '../components/StatusBadge';
import { EmptyState } from '../components/EmptyState';
import { Modal } from '../components/Modal';
import { ConfirmationDialog } from '../components/ConfirmationDialog';
import { cn } from '../utils/cn';

const BADGE_STYLES = {
  urgent:
    'bg-rose-50 text-rose-700 border-rose-200/80 dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-500/25',
  soon:
    'bg-amber-50 text-amber-700 border-amber-200/80 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/25',
  normal:
    'bg-indigo-50 text-indigo-700 border-indigo-200/80 dark:bg-indigo-500/15 dark:text-indigo-300 dark:border-indigo-500/25',
  past:
    'bg-slate-100 text-slate-500 border-slate-200/80 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700',
};

export function InterviewsPage() {
  const { applications, updateInterview, clearInterview } = useApplications();
  const { openCreateModal } = useOutletContext<AppOutletContext>();

  const [scheduleOpen, setScheduleOpen] = useState(false);
  const [selectedAppId, setSelectedAppId] = useState<string>('');
  const [interviewDate, setInterviewDate] = useState<string>('');
  const [interviewNotes, setInterviewNotes] = useState<string>('');
  const [formError, setFormError] = useState<string>('');
  const [clearTarget, setClearTarget] = useState<Application | null>(null);

  const { upcoming, past } = useMemo(() => {
    const withInterview = applications.filter((app) => Boolean(app.interviewDate));
    const up = withInterview
      .filter((app) => isUpcomingInterview(app.interviewDate))
      .sort((a, b) => a.interviewDate.localeCompare(b.interviewDate));
    const pa = withInterview
      .filter((app) => !isUpcomingInterview(app.interviewDate))
      .sort((a, b) => b.interviewDate.localeCompare(a.interviewDate));
    return { upcoming: up, past: pa };
  }, [applications]);

  const openScheduleModal = (app?: Application) => {
    if (app) {
      setSelectedAppId(app.id);
      setInterviewDate(app.interviewDate || toRelativeDateTimeOffset(2, 10, 0));
      setInterviewNotes(app.interviewNotes ?? '');
    } else {
      const firstAvailable = applications.find((a) => !a.interviewDate) ?? applications[0];
      setSelectedAppId(firstAvailable?.id ?? '');
      setInterviewDate(toRelativeDateTimeOffset(2, 10, 0));
      setInterviewNotes('');
    }
    setFormError('');
    setScheduleOpen(true);
  };

  const handleSaveInterview = (event: FormEvent) => {
    event.preventDefault();
    if (!selectedAppId) {
      setFormError('Please select an application.');
      return;
    }
    if (!interviewDate) {
      setFormError('Please choose an interview date and time.');
      return;
    }
    updateInterview(selectedAppId, interviewDate, interviewNotes);
    setScheduleOpen(false);
  };

  const renderInterviewCard = (app: Application) => {
    const { dateLabel, timeLabel } = formatInterviewDateTime(app.interviewDate);
    const badge = getRelativeInterviewBadge(app.interviewDate);

    return (
      <article
        key={app.id}
        className="flex flex-col rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-colors hover:border-slate-300/80 dark:border-[#222733] dark:bg-[#12151C] dark:hover:border-slate-700/80"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <CompanyAvatar company={app.company} size="lg" />
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h3 className="truncate text-base font-semibold text-slate-900 dark:text-slate-100">
                  {app.company}
                </h3>
                {app.jobUrl ? (
                  <a
                    href={app.jobUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400"
                    aria-label={`Open ${app.company} posting`}
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : null}
              </div>
              <p className="truncate text-sm text-slate-500 dark:text-slate-400">
                {app.role}
              </p>
            </div>
          </div>

          <span
            className={cn(
              'shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-medium whitespace-nowrap',
              BADGE_STYLES[badge.tone]
            )}
          >
            {badge.label}
          </span>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-lg bg-slate-50 px-3.5 py-2.5 text-xs text-slate-700 dark:bg-[#0F1218] dark:text-slate-300">
          <span className="inline-flex items-center gap-1.5 font-medium tabular-nums">
            <Calendar className="h-3.5 w-3.5 text-indigo-500" aria-hidden="true" />
            {dateLabel}
          </span>
          {timeLabel ? (
            <span className="inline-flex items-center gap-1.5 font-medium tabular-nums">
              <Clock className="h-3.5 w-3.5 text-indigo-500" aria-hidden="true" />
              {timeLabel}
            </span>
          ) : null}
          <span className="text-slate-400">•</span>
          <span>
            {app.jobType} · {app.workMode}
          </span>
        </div>

        <div className="mt-3.5 flex-1">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            Interview Notes
          </p>
          <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300 whitespace-pre-line">
            {app.interviewNotes?.trim() ||
              'No preparation notes added yet. Click edit to record topics, interviewers, or meeting links.'}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-3.5 dark:border-[#1E2330]">
          <StatusBadge status={app.status} size="sm" />
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => openScheduleModal(app)}
              className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer"
            >
              <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
              Edit
            </button>
            <button
              type="button"
              onClick={() => setClearTarget(app)}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-500/15 dark:hover:text-rose-400 cursor-pointer"
              aria-label={`Remove interview for ${app.company}`}
              title="Remove interview schedule"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </article>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header action bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            <strong className="font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
              {upcoming.length}
            </strong>{' '}
            upcoming {upcoming.length === 1 ? 'interview' : 'interviews'}
            {past.length > 0 ? (
              <span className="text-slate-400">
                {' '}
                · {past.length} completed
              </span>
            ) : null}
          </p>
        </div>
        <button
          type="button"
          onClick={() =>
            applications.length > 0
              ? openScheduleModal()
              : openCreateModal('Interview')
          }
          className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 dark:hover:bg-indigo-500 cursor-pointer"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          Schedule Interview
        </button>
      </div>

      {/* Upcoming section */}
      <section aria-labelledby="upcoming-interviews-heading" className="space-y-3">
        <h2
          id="upcoming-interviews-heading"
          className="text-sm font-semibold tracking-tight text-slate-900 dark:text-slate-100"
        >
          Upcoming Interviews
        </h2>

        {upcoming.length === 0 ? (
          <EmptyState
            icon={CalendarClock}
            title="No upcoming interviews scheduled"
            description="When an interview is booked, add its date, time, and prep notes so you never miss a round."
            action={
              <button
                type="button"
                onClick={() =>
                  applications.length > 0
                    ? openScheduleModal()
                    : openCreateModal('Interview')
                }
                className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                {applications.length > 0
                  ? 'Schedule Interview'
                  : 'Add Interview Application'}
              </button>
            }
          />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {upcoming.map(renderInterviewCard)}
          </div>
        )}
      </section>

      {/* Past section */}
      {past.length > 0 ? (
        <section aria-labelledby="past-interviews-heading" className="space-y-3">
          <h2
            id="past-interviews-heading"
            className="text-sm font-semibold tracking-tight text-slate-900 dark:text-slate-100"
          >
            Past Interviews
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 opacity-90">
            {past.map(renderInterviewCard)}
          </div>
        </section>
      ) : null}

      {/* Schedule / Edit Interview modal */}
      <Modal
        isOpen={scheduleOpen}
        onClose={() => setScheduleOpen(false)}
        title="Schedule or Update Interview"
        description="Link an interview date, time, and preparation notes to one of your applications."
        maxWidthClass="max-w-lg"
      >
        <form onSubmit={handleSaveInterview} className="space-y-4">
          <div>
            <label
              htmlFor="interview-app-select"
              className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
            >
              Application
            </label>
            <select
              id="interview-app-select"
              value={selectedAppId}
              onChange={(e) => setSelectedAppId(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-[#2A303E] dark:bg-[#0F1218] dark:text-slate-100"
            >
              {applications.map((app) => (
                <option key={app.id} value={app.id}>
                  {app.company} — {app.role}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="interview-datetime"
              className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
            >
              Interview date &amp; time
            </label>
            <input
              id="interview-datetime"
              type="datetime-local"
              value={interviewDate}
              onChange={(e) => {
                setInterviewDate(e.target.value);
                setFormError('');
              }}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-[#2A303E] dark:bg-[#0F1218] dark:text-slate-100"
            />
          </div>

          <div>
            <label
              htmlFor="interview-prep-notes"
              className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
            >
              Preparation notes
            </label>
            <textarea
              id="interview-prep-notes"
              rows={4}
              value={interviewNotes}
              onChange={(e) => setInterviewNotes(e.target.value)}
              placeholder="Interviewer details, key topics to review, questions to ask..."
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-[#2A303E] dark:bg-[#0F1218] dark:text-slate-100 resize-y"
            />
          </div>

          {formError ? (
            <p className="text-xs text-rose-600 dark:text-rose-400">{formError}</p>
          ) : null}

          <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5 pt-2 border-t border-slate-100 dark:border-[#1E2330]">
            <button
              type="button"
              onClick={() => setScheduleOpen(false)}
              className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-[#2A303E] dark:bg-[#181C26] dark:text-slate-200 dark:hover:bg-[#1E2330] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 cursor-pointer"
            >
              Save Interview
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmationDialog
        isOpen={Boolean(clearTarget)}
        onClose={() => setClearTarget(null)}
        onConfirm={() => {
          if (clearTarget) clearInterview(clearTarget.id);
        }}
        title="Remove scheduled interview?"
        description={
          clearTarget
            ? `This clears the interview date and prep notes for ${clearTarget.company}, while keeping the application in your tracker.`
            : ''
        }
        confirmLabel="Remove"
        variant="warning"
      />
    </div>
  );
}
