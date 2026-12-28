import { useState, type DragEvent } from 'react';
import { Calendar, GripVertical, Pencil, Plus, Trash2 } from 'lucide-react';
import {
  APPLICATION_STATUSES,
  type Application,
  type ApplicationStatus,
} from '../types/application';
import { formatMonthDay } from '../utils/date';
import { cn } from '../utils/cn';
import { CompanyAvatar } from './CompanyAvatar';

const COLUMN_DOT_COLORS: Record<ApplicationStatus, string> = {
  Applied: 'bg-blue-500',
  Shortlisted: 'bg-amber-500',
  Interview: 'bg-indigo-500',
  Selected: 'bg-emerald-500',
  Rejected: 'bg-rose-500',
};

interface KanbanColumnProps {
  status: ApplicationStatus;
  applications: Application[];
  draggingId: string | null;
  onDragStart: (id: string) => void;
  onDragEnd: () => void;
  onDropApplication: (id: string, targetStatus: ApplicationStatus) => void;
  onStatusChange: (id: string, targetStatus: ApplicationStatus) => void;
  onEdit: (application: Application) => void;
  onDelete: (application: Application) => void;
  onQuickAdd: (status: ApplicationStatus) => void;
}

export function KanbanColumn({
  status,
  applications,
  draggingId,
  onDragStart,
  onDragEnd,
  onDropApplication,
  onStatusChange,
  onEdit,
  onDelete,
  onQuickAdd,
}: KanbanColumnProps) {
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
    if (!isDragOver) setIsDragOver(true);
  };

  const handleDragLeave = (event: DragEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node)) {
      setIsDragOver(false);
    }
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragOver(false);
    const id = event.dataTransfer.getData('text/plain') || draggingId;
    if (id) {
      onDropApplication(id, status);
    }
  };

  return (
    <section
      aria-label={`${status} column`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={cn(
        'flex flex-col rounded-xl border bg-slate-50/80 p-2.5 transition-colors min-h-[380px] dark:bg-[#0F1218]/90',
        isDragOver
          ? 'border-indigo-400 bg-indigo-50/50 ring-2 ring-indigo-500/20 dark:border-indigo-500/70 dark:bg-indigo-500/10'
          : 'border-slate-200/80 dark:border-[#1E2330]'
      )}
    >
      {/* Column header */}
      <div className="mb-3 flex items-center justify-between gap-1.5 px-1">
        <div className="flex items-center gap-1.5 min-w-0">
          <span
            className={cn('h-2 w-2 rounded-full shrink-0', COLUMN_DOT_COLORS[status])}
            aria-hidden="true"
          />
          <h3 className="text-[11px] font-semibold uppercase tracking-wide text-slate-700 dark:text-slate-200 whitespace-nowrap">
            {status}
          </h3>
          <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-white px-1.5 text-[11px] font-semibold text-slate-600 border border-slate-200/70 tabular-nums shrink-0 dark:bg-[#161A23] dark:text-slate-300 dark:border-[#252B38]">
            {applications.length}
          </span>
        </div>
        <button
          type="button"
          onClick={() => onQuickAdd(status)}
          className="rounded-md p-1 text-slate-400 hover:bg-white hover:text-slate-700 shrink-0 dark:hover:bg-[#1B202C] dark:hover:text-slate-200 cursor-pointer"
          aria-label={`Add application to ${status}`}
          title={`Add to ${status}`}
        >
          <Plus className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Cards */}
      <div className="flex-1 space-y-2.5">
        {applications.length === 0 ? (
          <div
            className={cn(
              'flex h-28 items-center justify-center rounded-lg border border-dashed px-3 text-center text-xs transition-colors',
              isDragOver
                ? 'border-indigo-400 text-indigo-600 dark:border-indigo-500 dark:text-indigo-300'
                : 'border-slate-200/90 text-slate-400 dark:border-[#252B38] dark:text-slate-500'
            )}
          >
            {isDragOver ? `Drop to move to ${status}` : 'No applications here'}
          </div>
        ) : (
          applications.map((app) => {
            const isDragging = draggingId === app.id;
            return (
              <article
                key={app.id}
                draggable
                onDragStart={(e) => {
                  e.dataTransfer.setData('text/plain', app.id);
                  e.dataTransfer.effectAllowed = 'move';
                  onDragStart(app.id);
                }}
                onDragEnd={onDragEnd}
                className={cn(
                  'group rounded-xl border border-slate-200/80 bg-white p-3 shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-all cursor-grab active:cursor-grabbing hover:border-slate-300 dark:border-[#232938] dark:bg-[#141821] dark:hover:border-slate-600',
                  isDragging && 'opacity-50 ring-2 ring-indigo-500/40'
                )}
              >
                <div className="space-y-2">
                  {/* Full-width company identity */}
                  <div className="flex items-center gap-2.5 min-w-0">
                    <CompanyAvatar company={app.company} size="sm" />
                    <p
                      className="text-sm font-semibold leading-snug text-slate-900 dark:text-slate-100 break-words min-w-0"
                      title={app.company}
                    >
                      {app.company}
                    </p>
                  </div>

                  <p className="line-clamp-2 text-xs text-slate-600 dark:text-slate-400 leading-snug">
                    {app.role}
                  </p>

                  <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                    <span className="rounded bg-slate-100 px-1.5 py-0.5 font-medium text-slate-600 dark:bg-[#1D2230] dark:text-slate-300">
                      {app.jobType}
                    </span>
                    <span className="tabular-nums">{formatMonthDay(app.appliedDate)}</span>
                  </div>

                  {app.interviewDate ? (
                    <div className="inline-flex items-center gap-1 text-[11px] font-medium text-indigo-600 dark:text-indigo-400">
                      <Calendar className="h-3 w-3 shrink-0" aria-hidden="true" />
                      <span className="tabular-nums">
                        {formatMonthDay(app.interviewDate)}
                      </span>
                    </div>
                  ) : null}

                  {/* Accessible full-width move control + card actions */}
                  <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-[#1F2533]">
                    <select
                      aria-label={`Move ${app.company} ${app.role} to column`}
                      value={app.status}
                      onChange={(e) =>
                        onStatusChange(app.id, e.target.value as ApplicationStatus)
                      }
                      className="w-full rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 focus:border-indigo-500 focus:outline-none dark:border-[#2A303E] dark:bg-[#0F1218] dark:text-slate-200 cursor-pointer"
                    >
                      {APPLICATION_STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>

                    <div className="flex items-center justify-between text-[11px]">
                      <span className="inline-flex items-center gap-1 text-slate-400 dark:text-slate-500 select-none">
                        <GripVertical className="h-3 w-3" aria-hidden="true" />
                        Drag
                      </span>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => onEdit(app)}
                          className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 font-medium text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200 cursor-pointer"
                          aria-label={`Edit ${app.company}`}
                        >
                          <Pencil className="h-3 w-3" />
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => onDelete(app)}
                          className="rounded-md p-1 text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-500/15 dark:hover:text-rose-400 cursor-pointer"
                          aria-label={`Delete ${app.company}`}
                          title="Delete application"
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })
        )}
      </div>
    </section>
  );
}
