import { Calendar, ExternalLink, Pencil, Trash2 } from 'lucide-react';
import {
  APPLICATION_STATUSES,
  type Application,
  type ApplicationStatus,
} from '../types/application';
import { formatInterviewDateTime, formatShortDate } from '../utils/date';
import { CompanyAvatar } from './CompanyAvatar';
import { StatusBadge } from './StatusBadge';

interface ApplicationTableProps {
  applications: Application[];
  onEdit: (application: Application) => void;
  onDelete: (application: Application) => void;
  onStatusChange: (id: string, status: ApplicationStatus) => void;
}

export function ApplicationTable({
  applications,
  onEdit,
  onDelete,
  onStatusChange,
}: ApplicationTableProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.03)] dark:border-[#222733] dark:bg-[#12151C]">
      <div className="overflow-x-auto thin-scrollbar">
        <table className="w-full min-w-[760px] text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200/80 bg-slate-50/75 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:border-[#222733] dark:bg-[#161A23] dark:text-slate-400">
              <th className="py-3 pl-5 pr-3">Company &amp; Role</th>
              <th className="px-3 py-3">Type</th>
              <th className="px-3 py-3">Work Mode</th>
              <th className="px-3 py-3">Applied</th>
              <th className="px-3 py-3">Status</th>
              <th className="px-3 py-3">Interview</th>
              <th className="py-3 pl-3 pr-5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-[#1E2330]">
            {applications.map((app) => (
              <tr
                key={app.id}
                className="group transition-colors hover:bg-slate-50/70 dark:hover:bg-[#161A23]/80"
              >
                <td className="py-3.5 pl-5 pr-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <CompanyAvatar company={app.company} />
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                          {app.company}
                        </span>
                        {app.isSample ? (
                          <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                            Sample
                          </span>
                        ) : null}
                        {app.jobUrl ? (
                          <a
                            href={app.jobUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400"
                            aria-label={`Open job posting for ${app.company} ${app.role}`}
                            title="Open job posting"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        ) : null}
                      </div>
                      <p className="truncate text-xs text-slate-500 dark:text-slate-400 max-w-[260px]">
                        {app.role}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-3 py-3.5 text-xs font-medium text-slate-600 dark:text-slate-300 whitespace-nowrap">
                  {app.jobType}
                </td>
                <td className="px-3 py-3.5 text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">
                  {app.workMode}
                </td>
                <td className="px-3 py-3.5 text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap tabular-nums">
                  {formatShortDate(app.appliedDate)}
                </td>
                <td className="px-3 py-3.5 whitespace-nowrap">
                  <div className="relative inline-flex items-center">
                    <StatusBadge status={app.status} />
                    <select
                      aria-label={`Change status for ${app.company} ${app.role}`}
                      value={app.status}
                      onChange={(e) =>
                        onStatusChange(app.id, e.target.value as ApplicationStatus)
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
                </td>
                <td className="px-3 py-3.5 text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap tabular-nums">
                  {app.interviewDate ? (
                    <span className="inline-flex items-center gap-1.5 text-slate-700 dark:text-slate-300">
                      <Calendar className="h-3.5 w-3.5 text-indigo-500" aria-hidden="true" />
                      {formatInterviewDateTime(app.interviewDate).dateLabel}
                    </span>
                  ) : (
                    <span className="text-slate-400 dark:text-slate-500">—</span>
                  )}
                </td>
                <td className="py-3.5 pl-3 pr-5 text-right whitespace-nowrap">
                  <div className="inline-flex items-center justify-end gap-1">
                    <button
                      type="button"
                      onClick={() => onEdit(app)}
                      className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200 cursor-pointer"
                      aria-label={`Edit ${app.company} application`}
                      title="Edit application"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(app)}
                      className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-500/15 dark:hover:text-rose-400 cursor-pointer"
                      aria-label={`Delete ${app.company} application`}
                      title="Delete application"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
