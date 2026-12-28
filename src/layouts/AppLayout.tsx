import { useMemo, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Sidebar } from '../components/Sidebar';
import { Navbar } from '../components/Navbar';
import { Modal } from '../components/Modal';
import { ApplicationForm } from '../components/ApplicationForm';
import { ConfirmationDialog } from '../components/ConfirmationDialog';
import { useApplications } from '../hooks/useApplications';
import type { Theme } from '../hooks/useTheme';
import type {
  Application,
  ApplicationFormValues,
  ApplicationStatus,
} from '../types/application';
import { calculateMetrics } from '../utils/analytics';

export interface AppOutletContext {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  openCreateModal: (defaultStatus?: ApplicationStatus) => void;
  openEditModal: (application: Application) => void;
  requestDeleteApplication: (application: Application) => void;
}

const ROUTE_META: Record<string, { title: string; subtitle: string }> = {
  '/': {
    title: 'Dashboard',
    subtitle: 'Overview of your internship and job search progress',
  },
  '/applications': {
    title: 'Applications',
    subtitle: 'Search, filter, and manage every submitted application',
  },
  '/pipeline': {
    title: 'Pipeline',
    subtitle: 'Visualize and update application stages across your workflow',
  },
  '/interviews': {
    title: 'Interviews',
    subtitle: 'Stay prepared for upcoming rounds and review past notes',
  },
  '/analytics': {
    title: 'Analytics',
    subtitle: 'Measure momentum, conversion rates, and application trends',
  },
  '/settings': {
    title: 'Settings',
    subtitle: 'Customize appearance and manage your local application data',
  },
};

interface AppLayoutProps {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

export function AppLayout({ theme, setTheme, toggleTheme }: AppLayoutProps) {
  const location = useLocation();
  const {
    applications,
    addApplication,
    updateApplication,
    deleteApplication,
  } = useApplications();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [editingApp, setEditingApp] = useState<Application | null>(null);
  const [defaultStatus, setDefaultStatus] = useState<ApplicationStatus>('Applied');
  const [deleteTarget, setDeleteTarget] = useState<Application | null>(null);

  const metrics = useMemo(() => calculateMetrics(applications), [applications]);

  const routeMeta = ROUTE_META[location.pathname] ?? {
    title: 'ApplyFlow',
    subtitle: 'Internship & Job Application Tracker',
  };

  const openCreateModal = (status: ApplicationStatus = 'Applied') => {
    setEditingApp(null);
    setDefaultStatus(status);
    setFormOpen(true);
  };

  const openEditModal = (application: Application) => {
    setEditingApp(application);
    setDefaultStatus(application.status);
    setFormOpen(true);
  };

  const closeFormModal = () => {
    setFormOpen(false);
    setEditingApp(null);
  };

  const handleFormSubmit = (values: ApplicationFormValues) => {
    if (editingApp) {
      updateApplication(editingApp.id, values);
    } else {
      addApplication(values);
    }
    closeFormModal();
  };

  const outletContext: AppOutletContext = {
    theme,
    setTheme,
    toggleTheme,
    openCreateModal,
    openEditModal,
    requestDeleteApplication: setDeleteTarget,
  };

  return (
    <div className="min-h-screen bg-[#F8F9FB] text-slate-900 dark:bg-[#0B0D12] dark:text-slate-100">
      <Sidebar
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        totalApplications={metrics.total}
        upcomingInterviews={metrics.upcomingInterviewsCount}
      />

      <div className="lg:pl-60 flex min-h-screen flex-col min-w-0">
        <Navbar
          title={routeMeta.title}
          subtitle={routeMeta.subtitle}
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onAddApplication={() => openCreateModal('Applied')}
        />

        <main className="flex-1 px-4 py-5 sm:px-6 sm:py-6 lg:px-8 max-w-[1440px] w-full mx-auto min-w-0">
          <Outlet context={outletContext} />
        </main>
      </div>

      {/* Add / Edit Application Modal */}
      <Modal
        isOpen={formOpen}
        onClose={closeFormModal}
        title={editingApp ? 'Edit Application' : 'Add New Application'}
        description={
          editingApp
            ? `Update details for ${editingApp.company} — ${editingApp.role}.`
            : 'Track a new internship or job opportunity in your pipeline.'
        }
        maxWidthClass="max-w-2xl"
      >
        <ApplicationForm
          initialData={editingApp}
          defaultStatus={defaultStatus}
          onSubmit={handleFormSubmit}
          onCancel={closeFormModal}
        />
      </Modal>

      {/* Delete Confirmation Dialog */}
      <ConfirmationDialog
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) {
            deleteApplication(deleteTarget.id);
          }
        }}
        title="Delete application?"
        description={
          deleteTarget
            ? `This will permanently remove your ${deleteTarget.company} (${deleteTarget.role}) application and any linked interview notes.`
            : ''
        }
        confirmLabel="Delete"
        variant="danger"
      />
    </div>
  );
}
