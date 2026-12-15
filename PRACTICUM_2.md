# Practicum No. 2 — Reusable UI Component Design for BMI Calculator and Student Registry

**Course Manual Reference:** *OBCFC - Practicum Manual (2026-27)* — Division of Computer Science and Engineering, Karunya Institute of Technology and Sciences  
**Integrated Repository:** `FocusFlow/my-app`  
**Route:** `/practicum-2` (Sidebar → **Practicum 2**)

---

## 1. Code Snippets & Explanations

### 1.1 `src/App.jsx` *(Modified — mounts `/practicum-2`)*

```jsx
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
```

**Explanation:**  
`App.jsx` preserves the entire existing FocusFlow architecture (`MotionConfig`, `BrowserRouter`, `AppLayout`, `PublicLayout`, and all 11 Practicum 1 routes) and adds a single lazy-loaded route at `/practicum-2`. Matching the existing `lazy()` + `Suspense` pattern keeps the main bundle under 500 kB (`488.90 kB`), preventing Vite chunk-size warnings. Also note two corrections compared to the manual's illustrative `App.jsx` snippet: the manual showed spaces after `./` (`"./ BMI"`, `"./ StudentRegistry"`) and imported `Student` while rendering `<StudentRegistry />`; this implementation uses clean ES module paths and matching identifiers.

---

### 1.2 `src/main.jsx` *(Unmodified — shown for completeness)*

```jsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles/tokens.css';
import './styles/theme.css';
import './styles/global.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
```

**Explanation:**  
`main.jsx` loads Bootstrap 5 CSS first, followed by FocusFlow's design tokens (`tokens.css`), Bootstrap theme overrides (`theme.css`), and shared component styles (`global.css`), then mounts `<App />` inside React `<StrictMode>`. No changes were required because Bootstrap CSS and theme layers were already configured.

---

### 1.3 `index.html` *(Not modified)*

`index.html` did **not** require modification. It already defines the responsive viewport meta tag, `Plus Jakarta Sans` Google Font, FocusFlow metadata/title, `#root` mount node, and module entry script `/src/main.jsx`.

---

### 1.4 `src/pages/PracticumTwoPage.jsx` *(New — page container for `/practicum-2`)*

```jsx
import { motion } from 'framer-motion';
import { pageTransition } from '../animations/motionVariants.js';
import { BMI } from '../components/practicum2/BMI/BMI.jsx';
import { StudentRegistry } from '../components/practicum2/StudentRegistry/StudentRegistry.jsx';

export default function PracticumTwoPage() {
  return (
    <motion.div
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
      className="d-flex flex-column gap-4"
    >
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
        <div>
          <h2 className="h4 fw-semibold mb-1">Reusable UI Component Design</h2>
          <p className="small text-body-secondary mb-0">
            Practicum 2 — Independent BMI Calculator and Student Registry built
            with React <span className="fw-medium text-body">useState()</span>,
            event handling, conditional rendering, and list rendering.
          </p>
        </div>
        <span className="ff-badge ff-badge-matcha">Practicum No. 2</span>
      </div>

      <div className="row g-4 align-items-stretch">
        <div className="col-12 col-xl-6">
          <BMI />
        </div>
        <div className="col-12 d-xl-none">
          <hr className="my-0 opacity-25" />
        </div>
        <div className="col-12 col-xl-6">
          <StudentRegistry />
        </div>
      </div>
    </motion.div>
  );
}
```

**Explanation:**  
`PracticumTwoPage.jsx` imports and composes the two independent components (`<BMI />` and `<StudentRegistry />`) under the manual's *"Reusable UI Component Design"* heading. Bootstrap's responsive grid displays both cards side-by-side on extra-large screens (`col-xl-6`) and stacked with a clean `<hr />` separator on smaller viewports (`d-xl-none`). Wrapping the root in `motion.div` with `pageTransition` keeps transitions consistent with every other FocusFlow workspace page.

---

### 1.5 `src/components/practicum2/BMI/BMI.jsx` *(New)*

```jsx
import { useState, useId } from 'react';
import { Activity, AlertCircle, RotateCcw } from 'lucide-react';
import { Card } from '../../common/Card.jsx';
import { Button } from '../../common/Button.jsx';
import './BMI.css';

const BMI_BANDS = [
  {
    key: 'underweight',
    label: 'Underweight',
    range: '< 18.5',
    badgeClass: 'ff-badge-warning',
    guidance: 'Below the healthy range. Consider balanced, nutrient-dense meals.',
  },
  {
    key: 'normal',
    label: 'Normal Weight',
    range: '18.5 – 24.9',
    badgeClass: 'ff-badge-success',
    guidance: 'Within the standard healthy range. Keep up consistent habits.',
  },
  {
    key: 'overweight',
    label: 'Overweight',
    range: '25.0 – 29.9',
    badgeClass: 'ff-badge-warning',
    guidance: 'Slightly above the standard range. Regular movement can help.',
  },
  {
    key: 'obese',
    label: 'Obese',
    range: '30.0+',
    badgeClass: 'ff-badge-danger',
    guidance: 'Above the standard range. Consult a healthcare professional for advice.',
  },
];

function classifyBmi(bmiValue) {
  if (bmiValue < 18.5) return BMI_BANDS[0];
  if (bmiValue < 25) return BMI_BANDS[1];
  if (bmiValue < 30) return BMI_BANDS[2];
  return BMI_BANDS[3];
}

export function BMI() {
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [bmi, setBmi] = useState(null);
  const [category, setCategory] = useState('');
  const [error, setError] = useState('');

  const heightId = useId();
  const weightId = useId();
  const errorId = useId();

  const handleHeightChange = (event) => {
    setHeight(event.target.value);
    if (error) setError('');
    if (bmi !== null) {
      setBmi(null);
      setCategory('');
    }
  };

  const handleWeightChange = (event) => {
    setWeight(event.target.value);
    if (error) setError('');
    if (bmi !== null) {
      setBmi(null);
      setCategory('');
    }
  };

  const handleCalculate = (event) => {
    event.preventDefault();

    const heightCm = Number.parseFloat(height);
    const weightKg = Number.parseFloat(weight);

    if (
      !Number.isFinite(heightCm) ||
      !Number.isFinite(weightKg) ||
      heightCm <= 0 ||
      weightKg <= 0
    ) {
      setBmi(null);
      setCategory('');
      setError('Please enter valid positive numbers for height (cm) and weight (kg).');
      return;
    }

    const heightMeters = heightCm / 100;
    const rawBmi = weightKg / (heightMeters * heightMeters);

    if (!Number.isFinite(rawBmi)) {
      setBmi(null);
      setCategory('');
      setError('Unable to calculate BMI with those values. Please check your inputs.');
      return;
    }

    const roundedBmi = Number(rawBmi.toFixed(1));
    const matchedBand = classifyBmi(roundedBmi);

    setError('');
    setBmi(roundedBmi);
    setCategory(matchedBand.label);
  };

  const handleReset = () => {
    setHeight('');
    setWeight('');
    setBmi(null);
    setCategory('');
    setError('');
  };

  const activeBand =
    bmi !== null ? BMI_BANDS.find((band) => band.label === category) : null;

  return (
    <Card className="p-4 p-md-4 h-100 p2-bmi-card">
      <div className="d-flex align-items-start justify-content-between gap-3">
        <div>
          <h3 className="h5 fw-semibold mb-1">BMI Calculator</h3>
          <p className="small text-body-secondary mb-0">
            Calculate Body Mass Index from height (cm) and weight (kg).
          </p>
        </div>
        <div className="ff-icon-badge" aria-hidden="true">
          <Activity size={18} strokeWidth={1.7} />
        </div>
      </div>

      <form onSubmit={handleCalculate} noValidate className="d-flex flex-column gap-3">
        <div className="row g-3">
          <div className="col-12 col-sm-6">
            <label htmlFor={heightId} className="form-label small fw-medium">
              Height (cm)
            </label>
            <input
              id={heightId}
              type="number"
              inputMode="decimal"
              min="1"
              step="any"
              className="form-control ff-tabular"
              placeholder="e.g. 170"
              value={height}
              onChange={handleHeightChange}
              aria-describedby={error ? errorId : undefined}
              aria-invalid={Boolean(error)}
              required
            />
          </div>

          <div className="col-12 col-sm-6">
            <label htmlFor={weightId} className="form-label small fw-medium">
              Weight (kg)
            </label>
            <input
              id={weightId}
              type="number"
              inputMode="decimal"
              min="1"
              step="any"
              className="form-control ff-tabular"
              placeholder="e.g. 65"
              value={weight}
              onChange={handleWeightChange}
              aria-describedby={error ? errorId : undefined}
              aria-invalid={Boolean(error)}
              required
            />
          </div>
        </div>

        {error && (
          <div id={errorId} className="p2-bmi-alert" role="alert">
            <AlertCircle size={16} className="flex-shrink-0" aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}

        <div className="d-flex flex-wrap gap-2 pt-1">
          <Button type="submit" variant="primary">
            Calculate BMI
          </Button>
          {(height || weight || bmi !== null || error) && (
            <Button type="button" variant="secondary" onClick={handleReset}>
              <RotateCcw size={15} aria-hidden="true" />
              Reset
            </Button>
          )}
        </div>
      </form>

      {bmi !== null && activeBand ? (
        <div className="p2-bmi-result" role="status" aria-live="polite">
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-2">
            <div>
              <div className="small text-body-secondary">Calculated BMI</div>
              <div className="p2-bmi-score ff-tabular">{bmi.toFixed(1)}</div>
            </div>
            <span className={`ff-badge ${activeBand.badgeClass}`}>
              {category}
            </span>
          </div>

          <div className="p2-bmi-scale" aria-label="BMI category reference scale">
            {BMI_BANDS.map((band) => {
              const isActive = band.key === activeBand.key;
              return (
                <div
                  key={band.key}
                  className={`p2-bmi-band is-${band.key} ${isActive ? 'is-active' : ''}`}
                  aria-current={isActive ? 'true' : undefined}
                >
                  <div className="p2-bmi-band-bar" />
                  <span className="p2-bmi-band-label">{band.label}</span>
                  <span className="p2-bmi-band-range ff-tabular">{band.range}</span>
                </div>
              );
            })}
          </div>

          <p className="small text-body-secondary mb-0">{activeBand.guidance}</p>
        </div>
      ) : (
        <div className="p2-bmi-placeholder">
          Enter your height in centimeters and weight in kilograms, then select{' '}
          <strong className="text-body">Calculate BMI</strong> to view your score
          and category. Formula:{' '}
          <span className="ff-tabular">BMI = weight (kg) / (height (m))²</span>
        </div>
      )}
    </Card>
  );
}
```

**Explanation:**  
- Five `useState()` hooks manage `height`, `weight`, `bmi`, `category`, and `error`.
- `useId()` creates unique `id` / `htmlFor` pairs so multiple `<BMI />` instances can coexist safely without DOM ID collisions.
- Calculation runs only on **Calculate BMI** submission (never live on keystroke), matching the manual requirement. Inputs are validated for finite positive values before applying `weightKg / (heightCm / 100)²`.
- Rounding to 1 decimal before calling `classifyBmi()` ensures the displayed BMI score and category badge never contradict at boundary values (e.g., `18.5`, `25.0`, `30.0`).
- Conditional rendering switches between the instruction placeholder and the calculated result card (with exact manual labels: `Underweight`, `Normal Weight`, `Overweight`, `Obese`), plus an inline `role="alert"` error banner and optional Reset button.
- Editing either input clears any stale result so the UI always stays accurate.

---

### 1.6 `src/components/practicum2/StudentRegistry/StudentCard.jsx` *(New)*

```jsx
import { Trash2 } from 'lucide-react';
import { Card } from '../../common/Card.jsx';

function getInitials(name) {
  return name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0].toUpperCase())
    .join('')
    .slice(0, 2) || 'ST';
}

export function StudentCard({ student, onDelete }) {
  const initials = getInitials(student.name);

  return (
    <Card subtle className="p2-student-card">
      <div className="d-flex align-items-center gap-3 min-w-0">
        <div className="ff-avatar" aria-hidden="true">
          {initials}
        </div>
        <div className="min-w-0">
          <div className="fw-semibold text-break">{student.name}</div>
          <div className="mt-1">
            <span className="ff-badge ff-badge-stone ff-tabular">
              Reg No: {student.registerNumber}
            </span>
          </div>
        </div>
      </div>

      <button
        type="button"
        className="btn ff-btn ff-btn-sm p2-delete-btn"
        onClick={() => onDelete(student.id)}
        aria-label={`Delete ${student.name} (${student.registerNumber})`}
      >
        <Trash2 size={14} aria-hidden="true" />
        <span>Delete</span>
      </button>
    </Card>
  );
}
```

**Explanation:**  
`StudentCard.jsx` is a focused, stateless, reusable presentational component fulfilling Procedure step 14 of the manual. It receives a single `student` object and an `onDelete` callback prop, reuses FocusFlow's subtle `Card` and `ff-avatar` styling, protects against long-name overflow (`min-w-0`, `text-break`), and exposes an accessible delete button whose `aria-label` uniquely identifies the student and register number.

---

### 1.7 `src/components/practicum2/StudentRegistry/StudentRegistry.jsx` *(New)*

```jsx
import { useState, useEffect, useId } from 'react';
import { AlertCircle, ClipboardList, UserPlus } from 'lucide-react';
import { Card } from '../../common/Card.jsx';
import { Button } from '../../common/Button.jsx';
import { EmptyState } from '../../common/EmptyState.jsx';
import { ToastBanner } from '../../common/ToastBanner.jsx';
import { StudentCard } from './StudentCard.jsx';
import './StudentRegistry.css';

function createStudentId() {
  if (typeof globalThis.crypto?.randomUUID === 'function') {
    return globalThis.crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function StudentRegistry() {
  const [studentName, setStudentName] = useState('');
  const [registerNumber, setRegisterNumber] = useState('');
  const [students, setStudents] = useState([]);
  const [error, setError] = useState('');
  const [toast, setToast] = useState('');

  const nameId = useId();
  const regNoId = useId();
  const errorId = useId();

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(''), 3000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const handleAddStudent = (event) => {
    event.preventDefault();

    const trimmedName = studentName.trim();
    const trimmedRegNo = registerNumber.trim();

    if (!trimmedName || !trimmedRegNo) {
      setError('Please enter both Student Name and Register Number.');
      return;
    }

    const isDuplicate = students.some(
      (student) =>
        student.registerNumber.toLowerCase() === trimmedRegNo.toLowerCase(),
    );

    if (isDuplicate) {
      setError(`Register Number "${trimmedRegNo}" is already registered.`);
      return;
    }

    const newStudent = {
      id: createStudentId(),
      name: trimmedName,
      registerNumber: trimmedRegNo,
    };

    setStudents((prev) => [...prev, newStudent]);
    setStudentName('');
    setRegisterNumber('');
    setError('');
    setToast(`Registered ${trimmedName} (${trimmedRegNo})`);
  };

  const handleDeleteStudent = (id) => {
    const target = students.find((student) => student.id === id);
    setStudents((prev) => prev.filter((student) => student.id !== id));
    if (target) {
      setToast(`Removed ${target.name} (${target.registerNumber})`);
    }
  };

  return (
    <Card className="p-4 p-md-4 h-100 p2-sr-card">
      <div className="d-flex align-items-start justify-content-between gap-3">
        <div>
          <div className="d-flex flex-wrap align-items-center gap-2 mb-1">
            <h3 className="h5 fw-semibold mb-0">Student Registry</h3>
            <span className="ff-badge ff-badge-matcha ff-tabular">
              {students.length} {students.length === 1 ? 'student' : 'students'}
            </span>
          </div>
          <p className="small text-body-secondary mb-0">
            Add and manage student records dynamically in memory.
          </p>
        </div>
        <div className="ff-icon-badge" aria-hidden="true">
          <ClipboardList size={18} strokeWidth={1.7} />
        </div>
      </div>

      <form onSubmit={handleAddStudent} noValidate className="d-flex flex-column gap-3">
        <div className="row g-3">
          <div className="col-12 col-sm-6">
            <label htmlFor={nameId} className="form-label small fw-medium">
              Student Name
            </label>
            <input
              id={nameId}
              type="text"
              className="form-control"
              placeholder="e.g. Aoi Takahashi"
              value={studentName}
              onChange={(event) => {
                setStudentName(event.target.value);
                if (error) setError('');
              }}
              aria-describedby={error ? errorId : undefined}
              aria-invalid={Boolean(error)}
              required
            />
          </div>

          <div className="col-12 col-sm-6">
            <label htmlFor={regNoId} className="form-label small fw-medium">
              Register Number
            </label>
            <input
              id={regNoId}
              type="text"
              className="form-control ff-tabular"
              placeholder="e.g. URK24CS1001"
              value={registerNumber}
              onChange={(event) => {
                setRegisterNumber(event.target.value);
                if (error) setError('');
              }}
              aria-describedby={error ? errorId : undefined}
              aria-invalid={Boolean(error)}
              required
            />
          </div>
        </div>

        {error && (
          <div id={errorId} className="p2-sr-alert" role="alert">
            <AlertCircle size={16} className="flex-shrink-0" aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}

        <div>
          <Button type="submit" variant="primary">
            <UserPlus size={15} aria-hidden="true" />
            Add Student
          </Button>
        </div>
      </form>

      <div className="flex-grow-1">
        <div className="d-flex align-items-center justify-content-between mb-2">
          <h4 className="small fw-semibold text-body-secondary mb-0">
            Registered Students
          </h4>
        </div>

        {students.length === 0 ? (
          <EmptyState
            title="No students registered"
            description="Enter a Student Name and Register Number above to add your first record."
            icon={UserPlus}
          />
        ) : (
          <div className="p2-sr-list" role="list" aria-label="Registered student records">
            {students.map((student) => (
              <div role="listitem" key={student.id}>
                <StudentCard student={student} onDelete={handleDeleteStudent} />
              </div>
            ))}
          </div>
        )}
      </div>

      <ToastBanner message={toast} onDismiss={() => setToast('')} />
    </Card>
  );
}
```

**Explanation:**  
- Initializes `students` strictly as `useState([])` with no `localStorage` and no preloaded mock records, so the required `"No students registered"` conditional state appears immediately on first load.
- `handleAddStudent` trims both fields, blocks empty/whitespace submissions and case-insensitive duplicate Register Numbers, generates a unique `id`, and appends immutably with `[...prev, newStudent]`.
- `handleDeleteStudent` removes the selected record immutably via `prev.filter((student) => student.id !== id)`.
- List rendering uses `students.map(...)` with `key={student.id}` to mount reusable `<StudentCard />` items inside an accessible `role="list"` container.
- Reuses FocusFlow's `Card`, `Button`, `EmptyState`, and `ToastBanner` (with timer cleanup in `useEffect`).

---

### 1.8 Small Supporting Updates

- **`src/constants/navigation.js`:** Added `{ label: 'Practicum 2', path: '/practicum-2', icon: 'Layers' }` to `SIDEBAR_PRIMARY_NAV`.
- **`src/components/common/IconMapper.jsx`:** Imported and registered `Layers` from `lucide-react`.
- **`src/components/layout/Topbar.jsx`:** Added `flex-wrap` and `min-w-0` classes to the topbar flex containers so narrow mobile screens (`390px`) wrap cleanly onto two rows instead of clipping controls or pushing workspace content off-screen. Desktop and tablet layouts remain visually identical.

---

## 2. Actual Resources Used

| S. No. | Resource | Actual Specification Used | Quantity |
| :-: | :--- | :--- | :-: |
| 1 | Computer / OS | Windows workstation | 1 |
| 2 | Code Editor | Visual Studio Code (workspace terminal & JSX support) | 1 |
| 3 | Node.js & npm | Node.js `v26.13.0`, npm `11.20.0` | 1 |
| 4 | ReactJS & Build Tool | React `19.3.1`, React DOM `19.3.1`, Vite `8.4.2`, React Router `7.18.7`, Oxlint `1.94.0` | 1 |
| 5 | Styling & UI Libraries | Bootstrap `5.3.9` (CSS), Lucide React `1.89.0`, Framer Motion `15.0.2` | 1 |

---

## 3. Procedure Followed

1. Reviewed the official Practicum 2 manual completely and extracted every objective, required concept, component requirement, assessment criterion, and viva question.
2. Audited the existing FocusFlow (Practicum 1) repository to understand its React 19 + Vite 8 + Bootstrap 5 architecture, lazy-loaded routing, reusable components, CSS tokens, light/dark theming, and Oxlint rules.
3. Kept every Practicum 1 page completely untouched and added a single navigation link (**Practicum 2** → `/practicum-2`) in `src/constants/navigation.js`, registering the `Layers` icon in `src/components/common/IconMapper.jsx`.
4. Created modular component folders under `src/components/practicum2/BMI/` and `src/components/practicum2/StudentRegistry/` following FocusFlow's architecture and styling conventions.
5. Implemented `BMI.jsx` and `BMI.css` using `useState()`, `useId()`, controlled inputs for height (cm) and weight (kg), positive-number validation, click/submit calculation (`weight / (height / 100)²`), stale-result clearing, Reset button, and conditional display for `Underweight`, `Normal Weight`, `Overweight`, and `Obese`.
6. Implemented reusable `StudentCard.jsx` displaying an initials avatar, student name, tabular register number badge, and an accessible Delete button wired to a parent callback prop.
7. Implemented `StudentRegistry.jsx` and `StudentRegistry.css` starting with an empty `useState([])` array (no `localStorage`, no seed data), validated form submission (`onSubmit`), duplicate Register Number checking, conditional `EmptyState` rendering (`"No students registered"`), `map()` list rendering of `StudentCard`, immutable deletion with `filter()`, and auto-dismissing `ToastBanner` notifications.
8. Created `src/pages/PracticumTwoPage.jsx` combining `<BMI />` and `<StudentRegistry />` in a responsive Bootstrap two-column grid and mounted it at `/practicum-2` inside `src/App.jsx` using the project's existing lazy-loaded route pattern.
9. Ran `npm run lint` (`oxlint`) and `npm run build` (`vite build`), identifying and resolving a main-bundle `>500 kB` Vite chunk warning by keeping `PracticumTwoPage` lazy-loaded.
10. Executed automated headless Chrome E2E verification across desktop (`1440×950`) light/dark modes and mobile (`390×844`), caught and fixed a pre-existing `Topbar.jsx` mobile horizontal overflow (`87px` → `0px`), refined subtitle `<code>` styling and empty-state copy wrapping, and re-verified with zero console errors.
11. Updated `README.md` with Practicum 2 documentation and compiled this `PRACTICUM_2.md` practical record reference.

---

## 4. Observations

1. **Modular reuse reduced boilerplate and kept visual consistency high:** Reusing FocusFlow's `Card`, `Button`, `EmptyState`, `ToastBanner`, and `--ff-*` color tokens made Practicum 2 match both light and dark modes natively with only two small scoped CSS files (`BMI.css` and `StudentRegistry.css`).
2. **Code splitting eliminated the Vite bundle warning:** Eagerly importing `BMI` and `StudentRegistry` inside `App.jsx` initially pushed `index-*.js` to `500.73 kB` (triggering Vite's `>500 kB` warning). Moving those imports into the lazy-loaded `PracticumTwoPage.jsx` brought `index-*.js` back down to `488.90 kB` with **0 build warnings**.
3. **Rounding BMI before classification prevents boundary contradictions:** Computing `roundedBmi = Number(rawBmi.toFixed(1))` before applying WHO thresholds guarantees that a displayed value like `18.5` is always categorized as `Normal Weight`, `25.0` as `Overweight`, and `30.0` as `Obese`.
4. **Clearing stale BMI results on input edit improves accuracy:** When a user modifies height or weight after calculating BMI, clearing the old score prevents misleading pairs of updated inputs alongside outdated output.
5. **Empty initial state (`useState([])`) makes conditional rendering immediately verifiable:** Launching with an empty array proves the `"No students registered"` state right on load, transitions cleanly to mapped `StudentCard` elements upon adding students, and restores the empty state when the final record is deleted.
6. **Topbar wrapping fixed real mobile overflow:** At `390×844`, the original non-wrapping `Topbar.jsx` caused `87px` of horizontal overflow (`maxCardRight: 461.1px`). Adding `flex-wrap` and `min-w-0` reduced horizontal overflow to **`0px`** (`maxCardRight: 374px`, matching the `16px` page padding) with zero change to desktop layout.
7. **Controlled inputs remain the single source of truth:** During automated testing, invoking WebDriver `.clear()` (which mutates the DOM value without emitting React's synthetic `onChange`) left the prior React state intact, confirming that React state—not the raw DOM—drives submission values.
8. **Manual sample `App.jsx` defects identified:** The official manual template contained whitespace inside relative import strings (`"./ BMI"`, `"./ StudentRegistry"`) and a mismatched identifier (`Student` vs `<StudentRegistry />`), both corrected in the actual implementation.

---

## 5. Results

- **`npm run lint` (`oxlint`):** `Found 0 warnings and 0 errors` across `55` files (`104` rules).
- **`npm run build` (`vite build`):** Clean production build in `788ms` with **0 warnings and 0 errors**:
  - `dist/assets/index-CnmgtBhC.js`: `488.90 kB` (`gzip: 155.06 kB`)
  - `dist/assets/PracticumTwoPage-xKeHfCQr.js`: `11.79 kB` (`gzip: 3.73 kB`)
  - `dist/assets/PracticumTwoPage-B193AD9g.css`: `3.10 kB` (`gzip: 0.79 kB`)
- **Headless Chrome E2E Verification (`vite preview` at `http://localhost:4173`):**
  - Initial load (`/practicum-2`): rendered *"Reusable UI Component Design"*, `BMI Calculator`, `Student Registry`, `0 students`, and `"No students registered"`.
  - BMI invalid input guards: rejected blank, `0` height, and `-10` weight inputs with inline `role="alert"` error.
  - BMI accuracy & boundaries:
    - `175 cm / 50 kg` → `16.3` (`Underweight`)
    - `175 cm / 70 kg` → `22.9` (`Normal Weight`)
    - `175 cm / 82 kg` → `26.8` (`Overweight`)
    - `175 cm / 100 kg` → `32.7` (`Obese`)
    - `100 cm / 18.5 kg` → `18.5` (`Normal Weight`)
    - `100 cm / 25 kg` → `25.0` (`Overweight`)
    - `100 cm / 30 kg` → `30.0` (`Obese`)
  - Stale BMI result cleared on input edit; Reset cleared all fields and output.
  - Student Registry: rejected blank submit, added 2 students (`1 student` → `2 students`), rejected case-insensitive duplicate Register Number (`urk24cs1001`), deleted individual `StudentCard` entries via `filter()` until `"No students registered"` returned, and verified Enter-key form submission.
  - Responsive & Theme Checks: Dark mode toggle worked seamlessly; `390×844` mobile layout achieved **`docOverflow: 0`, `mainScrollOverflow: 0`, `maxCardRight: 374px`**.
  - Practicum 1 Regression & Navigation: Sidebar link navigated to `/practicum-2`; routes `/`, `/dashboard`, `/students`, and `/courses` loaded normally with **zero severe browser console errors**.

---

## 6. Interpretation of Outputs

The verification results confirm that both Practicum 2 modules behave deterministically under valid, boundary, and invalid user inputs while integrating cleanly into the existing FocusFlow application. Controlled state management (`useState`), explicit event handlers (`onChange`, `onSubmit`, `onClick`), conditional rendering, and array operations (`map()` and `filter()`) maintain exact synchronization between underlying application data and the rendered DOM across desktop, mobile, light, and dark themes. Code-splitting `PracticumTwoPage` keeps initial load performance unchanged for all existing FocusFlow users.

---

## 7. Conclusion

Practicum 2 (*Reusable UI Component Design for BMI Calculator and Student Registry*) was successfully implemented inside the existing FocusFlow repository without modifying any Practicum 1 pages or adding external dependencies. All manual objectives—reusable components (`BMI`, `StudentRegistry`, `StudentCard`), `useState()` state management, event handling, conditional rendering, list rendering with `map()`, immutable deletion with `filter()`, Bootstrap-assisted responsive design, accessibility, and clean builds—were achieved and verified with zero lint warnings, zero build warnings, and zero runtime console errors.

---

## 8. Viva Questions & Answers

1. **Define reusable components in ReactJS and mention their advantages.**  
   A reusable component is an independent, self-contained UI building block (usually a functional component) that accepts props and can be imported and rendered in multiple places without duplicating code. Advantages include modularity, easier maintenance, consistent UI, faster development, isolated testing, and cleaner separation of concerns (e.g., `StudentCard` rendered once per student, and FocusFlow's `Card`/`Button`/`EmptyState` reused across pages).

2. **Explain the purpose of the `useState()` Hook in ReactJS.**  
   `useState(initialValue)` lets a functional component store reactive state that persists across re-renders. It returns a pair `[state, setState]`. Calling `setState` schedules a re-render with the new value so the UI updates automatically whenever data changes (such as `height`, `weight`, `bmi`, or the `students` array).

3. **Identify the role of event handling in managing user interactions in ReactJS.**  
   Event handlers (`onChange`, `onClick`, `onSubmit`) respond to user actions like typing in inputs, clicking buttons, or submitting forms. In React, events are wrapped in a cross-browser `SyntheticEvent`, allowing handlers to call `event.preventDefault()`, read values via `event.target.value`, validate input, and trigger state updates.

4. **Differentiate between state variables and normal variables in ReactJS.**  
   Normal local variables reset on every render and changing them does **not** trigger React to re-render the DOM. State variables created with `useState()` are preserved between renders by React, and updating them via their setter function notifies React to re-render the component and reflect the updated UI.

5. **Describe how the `onChange` event is used to capture user input.**  
   In a controlled input, the element's `value` prop is bound to a state variable and `onChange` fires on every change. The handler reads `event.target.value` and passes it to the state setter (e.g., `setHeight(event.target.value)`), keeping React state continuously synchronized with the input field.

6. **Explain the purpose of conditional rendering in ReactJS with an example.**  
   Conditional rendering displays different JSX elements depending on current state or props using ternaries (`condition ? A : B`) or logical `&&`. In this practicum, `StudentRegistry` renders `<EmptyState title="No students registered" />` when `students.length === 0`, and renders the student card list otherwise; `BMI` shows the result panel only when `bmi !== null`.

7. **Identify the JavaScript array method used to dynamically display a list of student records.**  
   `Array.prototype.map()` is used to transform each student object in the `students` array into JSX (`<StudentCard student={student} onDelete={handleDeleteStudent} />`), with a unique `key` prop (`student.id`) so React can track insertions and deletions efficiently.

8. **Differentiate between the `map()` and `filter()` methods in JavaScript.**  
   - `map()` returns a **new array of the same length** by transforming each element (used to render the list of `StudentCard` components).  
   - `filter()` returns a **new array containing only elements that pass a condition**, potentially shorter (used in `handleDeleteStudent` as `prev.filter((s) => s.id !== id)` to remove a student immutably without mutating the original state array).

9. **Explain how BMI is calculated using height and weight.**  
   Height entered in centimeters is converted to meters (`heightMeters = heightCm / 100`), then BMI is computed as `weightKg / (heightMeters * heightMeters)`. Rounded to one decimal place, standard WHO categories are: `< 18.5` = **Underweight**, `18.5–24.9` = **Normal Weight**, `25.0–29.9` = **Overweight**, and `≥ 30.0` = **Obese**.

10. **Illustrate how a ReactJS component is imported and integrated into the `App.jsx` file.**  
    A component is exported from its module (named export `export function BMI()` or default export `export default BMI`), imported without erroneous spaces (e.g., `import { BMI } from './components/practicum2/BMI/BMI.jsx';`), and rendered in JSX as `<BMI />`. In FocusFlow, `App.jsx` lazy-loads `PracticumTwoPage` at `/practicum-2`, and `PracticumTwoPage.jsx` imports and renders both `<BMI />` and `<StudentRegistry />` side-by-side inside `AppLayout`.
