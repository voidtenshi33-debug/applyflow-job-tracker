import {
  Briefcase,
  Calendar,
  ExternalLink,
  MapPin,
  Pencil,
  Trash2,
} from 'lucide-react';
import {
  APPLICATION_STATUSES,
  type Application,
  type ApplicationStatus,
} from '../types/application';
import { formatInterviewDateTime, formatShortDate } from '../utils/date';
import { CompanyAvatar } from './CompanyAvatar';
import { StatusBadge } from './StatusBadge';

interface ApplicationCardProps {
  application: Application;
  onEdit: (application: Application) => void;
  onDelete: (application: Application) => void;
  onStatusChange: (id: string, status: ApplicationStatus) => void;
}

export function ApplicationCard({
  application,
  onEdit,
  onDelete,
  onStatusChange,
}: ApplicationCardProps) {
  return (
    <article className="flex flex-col rounded-xl border border-slate-200/80 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-colors hover:border-slate-300/80 dark:border-[#222733] dark:bg-[#12151C] dark:hover:border-slate-700/80">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <CompanyAvatar company={application.company} />
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <h3 className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                {application.company}
              </h3>
              {application.isSample ? (
                <span className="shrink-0 rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                  Sample
                </span>
              ) : null}
            </div>
            <p className="truncate text-xs text-slate-500 dark:text-slate-400">
              {application.role}
            </p>
          </div>
        </div>
        <div className="relative shrink-0">
          <StatusBadge status={application.status} size="sm" />
          <select
            aria-label={`Change status for ${application.company} ${application.role}`}
            value={application.status}
            onChange={(e) =>
              onStatusChange(application.id, e.target.value as ApplicationStatus)
            }
            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
            title="Click to update status"
          >
            {APPLICATION_STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-3.5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-slate-500 dark:text-slate-400">
        <span className="inline-flex items-center gap-1">
          <Briefcase className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
          {application.jobType}
        </span>
        <span className="inline-flex items-center gap-1">
          <MapPin className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
          {application.workMode}
        </span>
        <span className="tabular-nums">
          Applied {formatShortDate(application.appliedDate)}
        </span>
      </div>

      {application.notes ? (
        <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
          {application.notes}
        </p>
      ) : null}

      {application.interviewDate ? (
        <div className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-indigo-50/70 px-2.5 py-1.5 text-xs font-medium text-indigo-700 dark:bg-indigo-500/12 dark:text-indigo-300 w-fit max-w-full">
          <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span className="truncate tabular-nums">
            {formatInterviewDateTime(application.interviewDate).fullLabel}
          </span>
        </div>
      ) : null}

      <div className="mt-auto pt-3.5 flex items-center justify-between gap-2 border-t border-slate-100 dark:border-[#1E2330] mt-4">
        <div className="flex items-center gap-2 min-w-0">
          {application.jobUrl ? (
            <a
              href={application.jobUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300"
            >
              Posting
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          ) : (
            <span className="text-[11px] text-slate-400">No link added</span>
          )}
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => onEdit(application)}
            className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200 cursor-pointer"
            aria-label={`Edit ${application.company} application`}
          >
            <Pencil className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onDelete(application)}
            className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-500/15 dark:hover:text-rose-400 cursor-pointer"
            aria-label={`Delete ${application.company} application`}
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </article>
  );
}
