import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ToastProvider } from './hooks/useToast';
import { ApplicationsProvider } from './hooks/useApplications';
import { useTheme } from './hooks/useTheme';
import { AppLayout } from './layouts/AppLayout';
import { ToastContainer } from './components/Toast';
import { DashboardPage } from './pages/DashboardPage';
import { ApplicationsPage } from './pages/ApplicationsPage';
import { PipelinePage } from './pages/PipelinePage';
import { InterviewsPage } from './pages/InterviewsPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { SettingsPage } from './pages/SettingsPage';

export function App() {
  const { theme, setTheme, toggleTheme } = useTheme();

  return (
    <ToastProvider>
      <ApplicationsProvider>
        <BrowserRouter>
          <Routes>
            <Route
              element={
                <AppLayout
                  theme={theme}
                  setTheme={setTheme}
                  toggleTheme={toggleTheme}
                />
              }
            >
              <Route index element={<DashboardPage />} />
              <Route path="applications" element={<ApplicationsPage />} />
              <Route path="pipeline" element={<PipelinePage />} />
              <Route path="interviews" element={<InterviewsPage />} />
              <Route path="analytics" element={<AnalyticsPage />} />
              <Route path="settings" element={<SettingsPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
          <ToastContainer />
        </BrowserRouter>
      </ApplicationsProvider>
    </ToastProvider>
  );
}

export default App;
