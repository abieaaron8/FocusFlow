import { lazy, Suspense, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { useTheme } from './hooks/useTheme.js';
import { useDisclosure } from './hooks/useDisclosure.js';
import { ACADEMIC_TERMS } from './constants/mockData.js';
import { PublicLayout } from './components/layout/PublicLayout.jsx';
import { AppLayout } from './components/layout/AppLayout.jsx';
import { LoginModal } from './components/landing/LoginModal.jsx';
import { PageSkeleton } from './components/common/LoadingSkeleton.jsx';
import LandingPage from './pages/LandingPage.jsx';

const DashboardPage = lazy(() => import('./pages/DashboardPage.jsx'));
const StudentsPage = lazy(() => import('./pages/StudentsPage.jsx'));
const AttendancePage = lazy(() => import('./pages/AttendancePage.jsx'));
const ExaminationsPage = lazy(() => import('./pages/ExaminationsPage.jsx'));
const CoursesPage = lazy(() => import('./pages/CoursesPage.jsx'));
const FacultyPage = lazy(() => import('./pages/FacultyPage.jsx'));
const AnalyticsPage = lazy(() => import('./pages/AnalyticsPage.jsx'));
const SettingsPage = lazy(() => import('./pages/SettingsPage.jsx'));
const ProfilePage = lazy(() => import('./pages/ProfilePage.jsx'));
const ContactPage = lazy(() => import('./pages/ContactPage.jsx'));
const PracticumTwoPage = lazy(() => import('./pages/PracticumTwoPage.jsx'));

function AppRoutes() {
  const { isDark, toggleTheme } = useTheme();
  const [term, setTerm] = useState(ACADEMIC_TERMS[0]);
  const loginModal = useDisclosure(false);

  const renderWorkspace = (title, node) => (
    <AppLayout
      pageTitle={title}
      term={term}
      onTermChange={setTerm}
      isDark={isDark}
      onToggleTheme={toggleTheme}
    >
      <Suspense fallback={<PageSkeleton />}>{node}</Suspense>
    </AppLayout>
  );

  return (
    <>
      <Routes>
        <Route
          path="/"
          element={
            <PublicLayout
              isDark={isDark}
              onToggleTheme={toggleTheme}
              onOpenLogin={loginModal.open}
            >
              <LandingPage onOpenLogin={loginModal.open} />
            </PublicLayout>
          }
        />

        <Route
          path="/contact"
          element={
            <PublicLayout
              isDark={isDark}
              onToggleTheme={toggleTheme}
              onOpenLogin={loginModal.open}
            >
              <Suspense fallback={<PageSkeleton />}>
                <ContactPage />
              </Suspense>
            </PublicLayout>
          }
        />

        <Route
          path="/dashboard"
          element={renderWorkspace('Dashboard', <DashboardPage term={term} />)}
        />
        <Route
          path="/students"
          element={renderWorkspace('Students', <StudentsPage />)}
        />
        <Route
          path="/attendance"
          element={renderWorkspace('Attendance', <AttendancePage />)}
        />
        <Route
          path="/examinations"
          element={renderWorkspace('Examinations', <ExaminationsPage />)}
        />
        <Route
          path="/courses"
          element={renderWorkspace('Courses', <CoursesPage />)}
        />
        <Route
          path="/faculty"
          element={renderWorkspace('Faculty', <FacultyPage />)}
        />
        <Route
          path="/analytics"
          element={renderWorkspace('Analytics', <AnalyticsPage term={term} />)}
        />
        <Route
          path="/settings"
          element={renderWorkspace(
            'Settings',
            <SettingsPage
              isDark={isDark}
              onToggleTheme={toggleTheme}
              term={term}
              onTermChange={setTerm}
            />,
          )}
        />
        <Route
          path="/profile"
          element={renderWorkspace('Profile', <ProfilePage />)}
        />
        <Route
          path="/practicum-2"
          element={renderWorkspace('Practicum 2', <PracticumTwoPage />)}
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <LoginModal isOpen={loginModal.isOpen} onClose={loginModal.close} />
    </>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </MotionConfig>
  );
}
