import { useMemo, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { Columns3, MoveRight, Plus } from 'lucide-react';
import { useApplications } from '../hooks/useApplications';
import type { AppOutletContext } from '../layouts/AppLayout';
import {
  APPLICATION_STATUSES,
  type ApplicationStatus,
} from '../types/application';
import { KanbanColumn } from '../components/KanbanColumn';
import { EmptyState } from '../components/EmptyState';
import { cn } from '../utils/cn';

export function PipelinePage() {
  const { applications, updateStatus, loadSampleData } = useApplications();
  const { openCreateModal, openEditModal, requestDeleteApplication } =
    useOutletContext<AppOutletContext>();

  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [activeMobileStatus, setActiveMobileStatus] =
    useState<ApplicationStatus>('Applied');

  const grouped = useMemo(() => {
    const map: Record<ApplicationStatus, typeof applications> = {
      Applied: [],
      Shortlisted: [],
      Interview: [],
      Selected: [],
      Rejected: [],
    };
    for (const app of applications) {
      map[app.status].push(app);
    }
    for (const status of APPLICATION_STATUSES) {
      map[status].sort((a, b) => b.appliedDate.localeCompare(a.appliedDate));
    }
    return map;
  }, [applications]);

  const handleDropApplication = (id: string, targetStatus: ApplicationStatus) => {
    setDraggingId(null);
    updateStatus(id, targetStatus);
  };

  if (applications.length === 0) {
    return (
      <EmptyState
        icon={Columns3}
        title="Your pipeline is empty"
        description="Add applications to drag them across Applied, Shortlisted, Interview, Selected, and Rejected stages."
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

  return (
    <div className="space-y-4">
      {/* Helpful interaction hint */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <p className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
          <MoveRight className="h-3.5 w-3.5 text-indigo-500 shrink-0" aria-hidden="true" />
          Drag cards between columns on desktop, or use the stage selector on any card.
        </p>
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
          {applications.length} total applications
        </span>
      </div>

      {/* Mobile stage tabs */}
      <div className="flex md:hidden gap-1.5 overflow-x-auto pb-1 thin-scrollbar" role="tablist" aria-label="Pipeline stages">
        {APPLICATION_STATUSES.map((status) => {
          const isActive = activeMobileStatus === status;
          return (
            <button
              key={status}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveMobileStatus(status)}
              className={cn(
                'inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer',
                isActive
                  ? 'border-indigo-200 bg-indigo-50 text-indigo-700 dark:border-indigo-500/40 dark:bg-indigo-500/15 dark:text-indigo-300'
                  : 'border-slate-200 bg-white text-slate-600 dark:border-[#222733] dark:bg-[#12151C] dark:text-slate-400'
              )}
            >
              {status}
              <span className="tabular-nums opacity-75">
                {grouped[status].length}
              </span>
            </button>
          );
        })}
      </div>

      {/* Mobile single column view */}
      <div className="md:hidden">
        <KanbanColumn
          status={activeMobileStatus}
          applications={grouped[activeMobileStatus]}
          draggingId={draggingId}
          onDragStart={setDraggingId}
          onDragEnd={() => setDraggingId(null)}
          onDropApplication={handleDropApplication}
          onStatusChange={updateStatus}
          onEdit={openEditModal}
          onDelete={requestDeleteApplication}
          onQuickAdd={openCreateModal}
        />
      </div>

      {/* Desktop / Tablet horizontal Kanban board */}
      <div className="hidden md:block overflow-x-auto pb-3 thin-scrollbar -mx-1 px-1">
        <div className="grid grid-cols-5 gap-3 min-w-[1120px]">
          {APPLICATION_STATUSES.map((status) => (
            <KanbanColumn
              key={status}
              status={status}
              applications={grouped[status]}
              draggingId={draggingId}
              onDragStart={setDraggingId}
              onDragEnd={() => setDraggingId(null)}
              onDropApplication={handleDropApplication}
              onStatusChange={updateStatus}
              onEdit={openEditModal}
              onDelete={requestDeleteApplication}
              onQuickAdd={openCreateModal}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
