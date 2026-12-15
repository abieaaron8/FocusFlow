# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.

---

## Practicum 1 — FocusFlow Student Information Portal (Existing Workspace)

FocusFlow is a responsive university ERP and Student Information Portal built with **React 19**, **Vite 8**, **Bootstrap 5**, **React Router 7**, **Framer Motion**, and **Lucide React**, styled with a custom **Japanese Matcha & Washi** design system supporting both light and dark modes.

All Practicum 1 pages remain untouched:

- Public routes: `/`, `/contact`
- Workspace routes: `/dashboard`, `/students`, `/attendance`, `/courses`, `/faculty`, `/examinations`, `/analytics`, `/settings`, `/profile`

---

## Practicum 2 — Reusable UI Component Design (BMI Calculator & Student Registry)

Practicum 2 is integrated inside the existing FocusFlow application on a single dedicated route: **`/practicum-2`** (accessible from the sidebar under **Practicum 2**).

For complete code snippets, snippet explanations, actual resources used, procedure followed, observations, results, interpretation, conclusion, and viva Q&A, see [PRACTICUM_2.md](./PRACTICUM_2.md).

### Objectives

1. Divide a ReactJS application into independent, modular, and reusable functional components (`BMI`, `StudentRegistry`, and `StudentCard`).
2. Manage dynamic user inputs, calculated values, validation feedback, and arrays of records using the `useState()` Hook.
3. Handle user interactions cleanly through `onChange`, `onSubmit`, and `onClick` event handlers.
4. Apply conditional rendering to show validation notices, calculated BMI results/categories, and the empty-state message when no students are registered.
5. Render collections dynamically with JavaScript `Array.prototype.map()` and remove items immutably with `Array.prototype.filter()`.

### React Concepts Used

- **Reusable Functional Components:** `BMI`, `StudentRegistry`, and `StudentCard`, reusing FocusFlow's `Card`, `Button`, `EmptyState`, and `ToastBanner`.
- **State Management (`useState`):** Controlled inputs, calculated BMI score/category, inline errors, toast feedback, and an initially empty `students` array (`[]`).
- **Accessible Unique IDs (`useId`):** Generates collision-free `id` / `htmlFor` bindings so both components can be mounted multiple times safely.
- **Side-Effect Cleanup (`useEffect`):** Auto-dismisses toast notifications after 3 seconds with proper timer cleanup.
- **Event Handling:** `onChange` (controlled inputs), `onSubmit` with `event.preventDefault()` (form submission), and `onClick` (reset and delete actions).
- **Conditional Rendering:** Displays error alerts on invalid inputs, BMI score/category + 4-band visual scale only after calculation, Reset button only when state is non-empty, and an `EmptyState` (`"No students registered"`) when `students.length === 0`.
- **List Rendering & Immutable Updates:** Renders `StudentCard` components via `students.map()` with unique `key` props; appends via spread syntax (`[...prev, newStudent]`); deletes via `prev.filter()`.
- **Code Splitting & Routing:** `PracticumTwoPage` is lazy-loaded in `App.jsx` via React Router 7 and rendered inside `AppLayout`, matching the existing FocusFlow architecture.

### Component Hierarchy

```text
App (MotionConfig + BrowserRouter)
└── AppLayout (Sidebar + Topbar + AmbientBackground + Watermark)
    └── Suspense (PageSkeleton fallback)
        └── PracticumTwoPage (/practicum-2)
            ├── BMI
            │   ├── Card
            │   └── Button (Calculate BMI / Reset)
            └── StudentRegistry
                ├── Card
                ├── Button (Add Student)
                ├── EmptyState (when students.length === 0)
                ├── StudentCard × N (mapped from students[])
                │   └── Card (subtle) + Delete button
                └── ToastBanner
```

### Folder Structure (Practicum 2 Additions)

```text
my-app/
├── PRACTICUM_2.md
├── README.md
└── src/
    ├── App.jsx                                  # Mounts /practicum-2 route
    ├── constants/
    │   └── navigation.js                        # Adds "Practicum 2" sidebar link
    ├── components/
    │   ├── common/
    │   │   └── IconMapper.jsx                   # Registers "Layers" icon
    │   └── practicum2/
    │       ├── BMI/
    │       │   ├── BMI.jsx                      # Reusable BMI Calculator
    │       │   └── BMI.css                      # Scoped BMI styles
    │       └── StudentRegistry/
    │           ├── StudentRegistry.jsx          # Reusable Student Registry
    │           ├── StudentCard.jsx              # Reusable individual student card
    │           └── StudentRegistry.css          # Scoped Registry & card styles
    └── pages/
        └── PracticumTwoPage.jsx                 # Page wrapper at /practicum-2
```

### State Management

| Component | State Variable | Initial Value | Purpose |
| :--- | :--- | :--- | :--- |
| `BMI` | `height` | `''` | Controlled Height input (cm) |
| `BMI` | `weight` | `''` | Controlled Weight input (kg) |
| `BMI` | `bmi` | `null` | Calculated BMI value rounded to 1 decimal |
| `BMI` | `category` | `''` | Category label (`Underweight`, `Normal Weight`, `Overweight`, `Obese`) |
| `BMI` | `error` | `''` | Inline validation message |
| `StudentRegistry` | `studentName` | `''` | Controlled Student Name input |
| `StudentRegistry` | `registerNumber` | `''` | Controlled Register Number input |
| `StudentRegistry` | `students` | `[]` | In-memory array of registered students (no `localStorage`, no seed data) |
| `StudentRegistry` | `error` | `''` | Inline validation / duplicate Register Number message |
| `StudentRegistry` | `toast` | `''` | Feedback message for `ToastBanner` on add/delete |

### Event Handling

- **BMI Calculator:**
  - `handleHeightChange` / `handleWeightChange` (`onChange`): updates controlled values, clears stale error and stale calculated result so displayed output never disagrees with edited inputs.
  - `handleCalculate` (`onSubmit`): prevents page reload, validates finite positive numbers, calculates `weightKg / (heightCm / 100)²`, rounds to 1 decimal, classifies into the 4 WHO categories, and updates state.
  - `handleReset` (`onClick`): clears all inputs, result, category, and errors.
- **Student Registry:**
  - `onChange` inline handlers: update `studentName` / `registerNumber` and clear active validation error.
  - `handleAddStudent` (`onSubmit`): prevents reload, trims inputs, rejects blanks and case-insensitive duplicate Register Numbers, appends a new `{ id, name, registerNumber }` object, resets form fields, and triggers toast feedback.
  - `handleDeleteStudent(id)` (`onClick` passed to `StudentCard`): removes the matching student immutably using `filter()` and triggers toast feedback.

### Conditional Rendering

- **BMI Calculator:**
  - `error && (...)`: shows inline alert banner (`role="alert"`).
  - `bmi !== null && activeBand ? (...) : (...)`: switches between the placeholder hint and the calculated score + category badge + 4-band reference scale.
  - `(height || weight || bmi !== null || error) && (...)`: shows the Reset button only when there is state to clear.
- **Student Registry:**
  - `error && (...)`: shows inline alert banner (`role="alert"`).
  - `students.length === 0 ? <EmptyState ... /> : <div role="list">...</div>`: shows `"No students registered"` initially and again whenever the last student is deleted.

### List Rendering

- `BMI` renders the 4 reference scale bands with `BMI_BANDS.map(...)` keyed by `band.key`.
- `StudentRegistry` renders each student card with `students.map((student) => <div role="listitem" key={student.id}><StudentCard student={student} onDelete={handleDeleteStudent} /></div>)`.

### Data Flow

```text
BMI (self-contained)
  User Input (height, weight) → onChange → useState
  Submit ("Calculate BMI") → validate → compute BMI → classify → useState → Conditional UI

StudentRegistry (unidirectional parent-to-child props + callback)
  User Input (name, registerNumber) → onChange → useState
  Submit ("Add Student") → validate & dedupe → [...prev, newStudent] → students[]
  students.map() ──props: { student, onDelete }──▶ StudentCard
  StudentCard Delete onClick ──calls onDelete(student.id)──▶ prev.filter() → students[]
```

### Step-by-Step Implementation

1. Added the **Practicum 2** navigation entry (`/practicum-2`, icon `Layers`) in `src/constants/navigation.js` and registered `Layers` in `src/components/common/IconMapper.jsx`.
2. Created `src/components/practicum2/BMI/BMI.jsx` and `BMI.css` using FocusFlow design tokens, Bootstrap grid/form utilities, `useState`, `useId`, validation, calculation on click/submit, and conditional 4-category display (`Underweight`, `Normal Weight`, `Overweight`, `Obese`).
3. Created `src/components/practicum2/StudentRegistry/StudentCard.jsx` as a reusable card displaying initials avatar, student name, register number badge, and accessible delete control.
4. Created `src/components/practicum2/StudentRegistry/StudentRegistry.jsx` and `StudentRegistry.css` starting with an empty `useState([])`, adding validated records, showing `EmptyState` when empty, rendering via `map()`, and deleting via `filter()`.
5. Created `src/pages/PracticumTwoPage.jsx` combining `<BMI />` and `<StudentRegistry />` in a responsive Bootstrap two-column layout.
6. Registered the lazy-loaded `/practicum-2` route inside `src/App.jsx` while keeping every Practicum 1 page and route untouched.
7. Verified with `npm run lint` (`oxlint`), `npm run build` (`vite build`), and headless browser testing across light mode, dark mode, and mobile viewport.

### Running Locally

```bash
npm install
npm run dev      # Start local Vite dev server and navigate to /practicum-2
npm run lint     # Run Oxlint static analysis
npm run build    # Build production bundle
```

### Screenshots (Placeholders)

| # | Screenshot Description | File Placeholder |
| :-: | :--- | :--- |
| 1 | Project folder structure in VS Code showing `src/components/practicum2/` | `docs/screenshots/01-folder-structure.png` |
| 2 | Terminal output showing `node -v`, `npm -v`, and `npm run dev` | `docs/screenshots/02-terminal-dev-server.png` |
| 3 | Initial `/practicum-2` page (light mode) with empty BMI Calculator and `"No students registered"` state | `docs/screenshots/03-initial-empty-state.png` |
| 4 | BMI Calculator — **Underweight** category (`175 cm`, `50 kg` → `16.3`) | `docs/screenshots/04-bmi-underweight.png` |
| 5 | BMI Calculator — **Normal Weight** category (`175 cm`, `70 kg` → `22.9`) | `docs/screenshots/05-bmi-normal.png` |
| 6 | BMI Calculator — **Overweight** category (`175 cm`, `82 kg` → `26.8`) | `docs/screenshots/06-bmi-overweight.png` |
| 7 | BMI Calculator — **Obese** category (`175 cm`, `100 kg` → `32.7`) | `docs/screenshots/07-bmi-obese.png` |
| 8 | BMI Calculator & Student Registry inline validation error states | `docs/screenshots/08-validation-errors.png` |
| 9 | Student Registry populated with multiple `StudentCard` entries (light mode) | `docs/screenshots/09-registry-populated-light.png` |
| 10 | Combined `/practicum-2` page in dark mode | `docs/screenshots/10-practicum2-dark-mode.png` |
| 11 | Responsive mobile layout (`390×844`) | `docs/screenshots/11-practicum2-mobile.png` |
| 12 | Student Registry after deleting records back to empty state | `docs/screenshots/12-registry-after-delete.png` |

### Learning Outcomes

- Designing modular, reusable React components that integrate cleanly into an existing production-style architecture without duplicating styles or breaking existing features.
- Applying `useState()` for controlled forms, derived feedback, and immutable array CRUD operations (`[...prev, item]` and `prev.filter(...)`).
- Implementing accessible form labeling (`useId`), keyboard-friendly form submission (`onSubmit`), semantic roles (`role="alert"`, `role="status"`, `role="list"`), and clear validation UX.
- Using conditional rendering and `map()` with stable keys to keep UI synchronized with application state.
- Delivering responsive light/dark interfaces by pairing Bootstrap 5 layout utilities with custom CSS design tokens.
