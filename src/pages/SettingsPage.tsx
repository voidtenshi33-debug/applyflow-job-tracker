import { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import {
  Database,
  Download,
  Moon,
  Sparkles,
  Sun,
  Trash2,
} from 'lucide-react';
import { useApplications } from '../hooks/useApplications';
import { useToast } from '../hooks/useToast';
import type { AppOutletContext } from '../layouts/AppLayout';
import { ConfirmationDialog } from '../components/ConfirmationDialog';
import { cn } from '../utils/cn';

export function SettingsPage() {
  const { theme, setTheme } = useOutletContext<AppOutletContext>();
  const {
    applications,
    hasSampleData,
    removeSampleData,
    loadSampleData,
    clearAllData,
  } = useApplications();
  const { showToast } = useToast();

  const [confirmClearAll, setConfirmClearAll] = useState(false);
  const [confirmRemoveSamples, setConfirmRemoveSamples] = useState(false);

  const handleExportJson = () => {
    try {
      const payload = JSON.stringify(applications, null, 2);
      const blob = new Blob([payload], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `applyflow-applications-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      showToast('Data exported', 'success', 'Downloaded your applications as JSON.');
    } catch {
      showToast('Export failed', 'error', 'Could not generate backup file.');
    }
  };

  return (
    <div className="max-w-3xl space-y-6">
      {/* Appearance */}
      <section className="rounded-xl border border-slate-200/80 bg-white p-5 sm:p-6 shadow-[0_1px_2px_rgba(15,23,42,0.03)] dark:border-[#222733] dark:bg-[#12151C]">
        <div className="mb-4">
          <h2 className="text-base font-semibold tracking-tight text-slate-900 dark:text-slate-100">
            Appearance
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            Choose your preferred interface theme. Your selection is saved automatically.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <button
            type="button"
            onClick={() => {
              setTheme('light');
              showToast('Theme updated', 'info', 'Switched to Light mode.');
            }}
            className={cn(
              'flex items-center gap-3.5 rounded-xl border p-4 text-left transition-all cursor-pointer',
              theme === 'light'
                ? 'border-indigo-500 bg-indigo-50/50 ring-2 ring-indigo-500/20 dark:border-indigo-500 dark:bg-indigo-500/10'
                : 'border-slate-200 hover:border-slate-300 dark:border-[#252B38] dark:hover:border-slate-600'
            )}
            aria-pressed={theme === 'light'}
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-amber-500 shadow-xs">
              <Sun className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Light Mode
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Soft neutral canvas &amp; crisp white cards
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => {
              setTheme('dark');
              showToast('Theme updated', 'info', 'Switched to Dark mode.');
            }}
            className={cn(
              'flex items-center gap-3.5 rounded-xl border p-4 text-left transition-all cursor-pointer',
              theme === 'dark'
                ? 'border-indigo-500 bg-indigo-50/50 ring-2 ring-indigo-500/20 dark:border-indigo-500 dark:bg-indigo-500/10'
                : 'border-slate-200 hover:border-slate-300 dark:border-[#252B38] dark:hover:border-slate-600'
            )}
            aria-pressed={theme === 'dark'}
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-indigo-300 shadow-xs">
              <Moon className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Dark Mode
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Deep slate surfaces for low-light focus
              </p>
            </div>
          </button>
        </div>
      </section>

      {/* Data Management */}
      <section className="rounded-xl border border-slate-200/80 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.03)] dark:border-[#222733] dark:bg-[#12151C] overflow-hidden">
        <div className="border-b border-slate-100 px-5 py-4 sm:px-6 dark:border-[#1E2330]">
          <div className="flex items-center gap-2">
            <Database className="h-4.5 w-4.5 text-slate-500 dark:text-slate-400" aria-hidden="true" />
            <h2 className="text-base font-semibold tracking-tight text-slate-900 dark:text-slate-100">
              Data Management
            </h2>
          </div>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            Currently storing{' '}
            <strong className="font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
              {applications.length}
            </strong>{' '}
            {applications.length === 1 ? 'application' : 'applications'} in browser LocalStorage.
          </p>
        </div>

        <div className="divide-y divide-slate-100 dark:divide-[#1E2330]">
          {/* Export */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-5 py-4 sm:px-6">
            <div>
              <h3 className="text-sm font-medium text-slate-900 dark:text-slate-100">
                Export backup (JSON)
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Download a copy of all your application records and interview notes.
              </p>
            </div>
            <button
              type="button"
              onClick={handleExportJson}
              disabled={applications.length === 0}
              className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-[#2A303E] dark:bg-[#181C26] dark:text-slate-200 dark:hover:bg-[#1E2330] cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Export JSON
            </button>
          </div>

          {/* Sample data toggle */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-5 py-4 sm:px-6">
            <div>
              <h3 className="text-sm font-medium text-slate-900 dark:text-slate-100">
                Sample data
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {hasSampleData
                  ? 'Sample records are currently loaded. Removing them preserves your personal entries.'
                  : 'Reload realistic sample applications to explore charts and pipeline workflows.'}
              </p>
            </div>
            {hasSampleData ? (
              <button
                type="button"
                onClick={() => setConfirmRemoveSamples(true)}
                className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-2 text-xs font-medium text-amber-800 transition-colors hover:bg-amber-100 dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-amber-300 dark:hover:bg-amber-500/20 cursor-pointer"
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Remove samples
              </button>
            ) : (
              <button
                type="button"
                onClick={loadSampleData}
                className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-[#2A303E] dark:bg-[#181C26] dark:text-slate-200 dark:hover:bg-[#1E2330] cursor-pointer"
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Load sample data
              </button>
            )}
          </div>

          {/* Clear all */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-5 py-4 sm:px-6 bg-rose-50/40 dark:bg-rose-500/[0.04]">
            <div>
              <h3 className="text-sm font-medium text-rose-900 dark:text-rose-200">
                Clear all application data
              </h3>
              <p className="text-xs text-rose-700/80 dark:text-rose-300/80">
                Permanently delete every application and interview note stored in this browser.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setConfirmClearAll(true)}
              disabled={applications.length === 0}
              className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg bg-rose-600 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-rose-700 disabled:cursor-not-allowed disabled:opacity-50 dark:hover:bg-rose-500 cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              Clear all data
            </button>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="rounded-xl border border-slate-200/80 bg-white p-5 sm:p-6 shadow-[0_1px_2px_rgba(15,23,42,0.03)] dark:border-[#222733] dark:bg-[#12151C]">
        <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
          About ApplyFlow
        </h2>
        <p className="mt-1.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
          ApplyFlow v1.0.0 is a client-side internship and job application tracker built with React, TypeScript, Tailwind CSS, Recharts, and Lucide icons. No account, server, or external API key is required.
        </p>
      </section>

      <ConfirmationDialog
        isOpen={confirmRemoveSamples}
        onClose={() => setConfirmRemoveSamples(false)}
        onConfirm={removeSampleData}
        title="Remove sample data?"
        description="Only the preloaded sample entries will be removed. Your own applications will stay safe."
        confirmLabel="Remove samples"
        variant="warning"
      />

      <ConfirmationDialog
        isOpen={confirmClearAll}
        onClose={() => setConfirmClearAll(false)}
        onConfirm={clearAllData}
        title="Clear all application data?"
        description={`This will permanently delete all ${applications.length} application records from LocalStorage. This action cannot be undone.`}
        confirmLabel="Yes, clear everything"
        variant="danger"
      />
    </div>
  );
}
