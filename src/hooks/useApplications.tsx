import { createContext, useCallback, useContext, useEffect, useMemo, type ReactNode } from 'react';
import { createSampleApplications } from '../data/sampleData';
import type {
  Application,
  ApplicationFormValues,
  ApplicationStatus,
} from '../types/application';
import { useLocalStorage } from './useLocalStorage';
import { useToast } from './useToast';

const APPLICATIONS_STORAGE_KEY = 'applyflow_applications_v1';

interface ApplicationsContextValue {
  applications: Application[];
  hasSampleData: boolean;
  storageError: string | null;
  addApplication: (values: ApplicationFormValues) => Application;
  updateApplication: (id: string, values: ApplicationFormValues) => void;
  deleteApplication: (id: string) => void;
  updateStatus: (id: string, status: ApplicationStatus) => void;
  updateInterview: (
    id: string,
    interviewDate: string,
    interviewNotes: string
  ) => void;
  clearInterview: (id: string) => void;
  removeSampleData: () => void;
  loadSampleData: () => void;
  clearAllData: () => void;
}

const ApplicationsContext = createContext<ApplicationsContextValue | null>(null);

export function ApplicationsProvider({ children }: { children: ReactNode }) {
  const [applications, setApplications, storageError] = useLocalStorage<Application[]>(
    APPLICATIONS_STORAGE_KEY,
    () => createSampleApplications()
  );
  const { showToast } = useToast();

  useEffect(() => {
    if (storageError) {
      showToast('Storage error', 'error', storageError);
    }
  }, [storageError, showToast]);

  const hasSampleData = useMemo(
    () => applications.some((app) => Boolean(app.isSample)),
    [applications]
  );

  const addApplication = useCallback(
    (values: ApplicationFormValues): Application => {
      const now = new Date().toISOString();
      const id =
        typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
          ? crypto.randomUUID()
          : `app-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

      const created: Application = {
        id,
        company: values.company.trim(),
        role: values.role.trim(),
        appliedDate: values.appliedDate,
        jobType: values.jobType,
        workMode: values.workMode,
        status: values.status,
        notes: values.notes.trim(),
        jobUrl: values.jobUrl.trim(),
        interviewDate: values.interviewDate,
        interviewNotes: values.interviewNotes.trim(),
        createdAt: now,
        updatedAt: now,
        isSample: false,
      };

      setApplications((prev) => [created, ...prev]);
      showToast('Application added', 'success', `${created.company} — ${created.role}`);
      return created;
    },
    [setApplications, showToast]
  );

  const updateApplication = useCallback(
    (id: string, values: ApplicationFormValues) => {
      setApplications((prev) =>
        prev.map((app) =>
          app.id === id
            ? {
                ...app,
                company: values.company.trim(),
                role: values.role.trim(),
                appliedDate: values.appliedDate,
                jobType: values.jobType,
                workMode: values.workMode,
                status: values.status,
                notes: values.notes.trim(),
                jobUrl: values.jobUrl.trim(),
                interviewDate: values.interviewDate,
                interviewNotes: values.interviewNotes.trim(),
                updatedAt: new Date().toISOString(),
                isSample: false,
              }
            : app
        )
      );
      showToast('Application updated', 'success', `${values.company.trim()} changes saved.`);
    },
    [setApplications, showToast]
  );

  const deleteApplication = useCallback(
    (id: string) => {
      const target = applications.find((a) => a.id === id);
      setApplications((prev) => prev.filter((app) => app.id !== id));
      showToast(
        'Application deleted',
        'info',
        target ? `Removed ${target.company} — ${target.role}.` : undefined
      );
    },
    [applications, setApplications, showToast]
  );

  const updateStatus = useCallback(
    (id: string, status: ApplicationStatus) => {
      const target = applications.find((a) => a.id === id);
      if (!target || target.status === status) return;
      setApplications((prev) =>
        prev.map((app) =>
          app.id === id
            ? { ...app, status, updatedAt: new Date().toISOString() }
            : app
        )
      );
      showToast('Status updated', 'success', `${target.company} moved to ${status}.`);
    },
    [applications, setApplications, showToast]
  );

  const updateInterview = useCallback(
    (id: string, interviewDate: string, interviewNotes: string) => {
      const target = applications.find((a) => a.id === id);
      if (!target) return;
      setApplications((prev) =>
        prev.map((app) =>
          app.id === id
            ? {
                ...app,
                interviewDate,
                interviewNotes: interviewNotes.trim(),
                status:
                  app.status === 'Applied' || app.status === 'Shortlisted'
                    ? 'Interview'
                    : app.status,
                updatedAt: new Date().toISOString(),
                isSample: false,
              }
            : app
        )
      );
      showToast('Interview saved', 'success', `Updated interview for ${target.company}.`);
    },
    [applications, setApplications, showToast]
  );

  const clearInterview = useCallback(
    (id: string) => {
      const target = applications.find((a) => a.id === id);
      setApplications((prev) =>
        prev.map((app) =>
          app.id === id
            ? {
                ...app,
                interviewDate: '',
                interviewNotes: '',
                updatedAt: new Date().toISOString(),
              }
            : app
        )
      );
      showToast(
        'Interview removed',
        'info',
        target ? `Cleared interview schedule for ${target.company}.` : undefined
      );
    },
    [applications, setApplications, showToast]
  );

  const removeSampleData = useCallback(() => {
    setApplications((prev) => prev.filter((app) => !app.isSample));
    showToast('Sample data removed', 'info', 'Your personal applications remain untouched.');
  }, [setApplications, showToast]);

  const loadSampleData = useCallback(() => {
    const samples = createSampleApplications();
    setApplications((prev) => {
      const existingIds = new Set(prev.map((a) => a.id));
      const newSamples = samples.filter((s) => !existingIds.has(s.id));
      return [...newSamples, ...prev];
    });
    showToast('Sample data loaded', 'success', 'Added realistic sample applications to explore.');
  }, [setApplications, showToast]);

  const clearAllData = useCallback(() => {
    setApplications([]);
    showToast('All data cleared', 'info', 'All application records have been removed.');
  }, [setApplications, showToast]);

  const value = useMemo(
    () => ({
      applications,
      hasSampleData,
      storageError,
      addApplication,
      updateApplication,
      deleteApplication,
      updateStatus,
      updateInterview,
      clearInterview,
      removeSampleData,
      loadSampleData,
      clearAllData,
    }),
    [
      applications,
      hasSampleData,
      storageError,
      addApplication,
      updateApplication,
      deleteApplication,
      updateStatus,
      updateInterview,
      clearInterview,
      removeSampleData,
      loadSampleData,
      clearAllData,
    ]
  );

  return (
    <ApplicationsContext.Provider value={value}>
      {children}
    </ApplicationsContext.Provider>
  );
}

export function useApplications() {
  const ctx = useContext(ApplicationsContext);
  if (!ctx) {
    throw new Error('useApplications must be used within an ApplicationsProvider');
  }
  return ctx;
}
