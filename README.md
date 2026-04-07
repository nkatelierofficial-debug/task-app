# TaskFlow — Premium Task Management (Frontend Demo)

TaskFlow is a **premium SaaS-style task management web app UI** built with **React + Vite + Tailwind CSS**.  
It is **frontend-only** (no backend API): authentication, tasks, theme preference, and profile edits are **simulated and persisted in your browser using `localStorage`**.

This README is written in **simple, beginner-friendly language** and explains:

- **What the project is** and what it can do
- **All features** and how they work
- **All packages** installed and why
- **Folder structure** and what each file does
- **Component breakdown**
- **How `localStorage` is used**
- **How to run and build** the project
- A short **portfolio-ready project description**

---

## Project overview (what you built)

TaskFlow provides a modern workflow UI similar to a real product:

- A **Landing page** with a “SaaS marketing” look
- **Login / Signup** forms (demo auth)
- A protected **Dashboard** area with:
  - **Dashboard Home**: stats and “next due”
  - **Tasks**: create/edit/delete tasks + search/filter + status updates
  - **Profile**: update name/email/avatar URL (stored locally)
  - **Settings**: toggle light/dark theme (stored locally)
- **Toast notifications** for feedback after actions

Even though there is no backend, the app behaves like one by:

- Storing a “session” object in `localStorage`
- Storing tasks as JSON in `localStorage`
- Storing theme preference in `localStorage`

---

## Features (detailed)

- **Landing page**
  - Explains the product and features.
  - Provides links to `Login` and `Get Started (Signup)`.

- **Authentication (demo)**
  - **Signup** validates name/email/password and then “creates” a user locally.
  - **Login** validates email/password and then “signs in” locally.
  - **Logout** clears the local session.
  - **Protected routes**: `/app/*` is only accessible if you are logged in.

- **Dashboard layout**
  - Responsive layout with **Navbar** and **Sidebar**.
  - On mobile, the sidebar opens as an overlay drawer.

- **Task management (CRUD)**
  - **Create** tasks via a modal form.
  - **Edit** tasks (same modal, pre-filled).
  - **Delete** tasks.
  - **Update status**: `Todo` → `In Progress` → `Done`.
  - **Search**: matches title/description/status.
  - **Filter**: All / Pending / Completed.
  - **Empty state** when no tasks match.
  - Tasks are persisted to `localStorage` automatically.

- **Dashboard analytics**
  - Shows counts for `Todo`, `In Progress`, `Done`.
  - Finds the “next due” task by sorting due dates.

- **Profile editor**
  - Lets you change `name`, `email`, and `avatarUrl`.
  - Validates inputs and saves them to the local session.

- **Theme (dark/light)**
  - Toggle from settings or navbar menu.
  - Theme is persisted in `localStorage`.
  - Uses Tailwind’s `dark` class on the `<html>` element.

- **Toast notifications**
  - Small popups at the bottom for success/error feedback.
  - Automatically disappear after a short time.

---

## Technical stack

- **React (19)**: UI library for building components and managing state.
- **React Router DOM (v7)**: Client-side routing (pages + protected routes).
- **Vite**: Fast dev server + build tool.
- **Tailwind CSS**: Utility-first CSS styling.
- **PostCSS + Autoprefixer**: CSS processing and vendor prefixing.
- **ESLint**: Code quality checks.

---

## Installed packages (what they are for)

This list comes from `package.json`.

### Dependencies (runtime)

- **`react`**: The core React library used to create components.
- **`react-dom`**: Renders React components into the DOM (the browser page).
- **`react-router-dom`**: Provides `<Routes>`, `<Route>`, `<Link>`, `<NavLink>`, `useNavigate()`, etc.

### Dev dependencies (development/build tools)

- **`vite`**: Runs the dev server (`npm run dev`) and builds the production app (`npm run build`).
- **`@vitejs/plugin-react`**: Adds React support to Vite (JSX transform + fast refresh).

- **`tailwindcss`**: Tailwind framework.
- **`postcss`**: Tool that transforms CSS.
- **`autoprefixer`**: Adds browser vendor prefixes to generated CSS.

- **`eslint`**: Lints your code for errors and style issues.
- **`@eslint/js`**: Base ESLint recommended rules.
- **`eslint-plugin-react-hooks`**: Rules that ensure Hooks are used correctly.
- **`eslint-plugin-react-refresh`**: Helps with safe hot reload patterns in Vite + React.
- **`globals`**: Known global variables for different environments.

- **`@types/react`**, **`@types/react-dom`**: Type definitions (useful for editor IntelliSense).

---

## How to run the project (step-by-step)

### Prerequisites

- **Node.js** installed (recommended: latest LTS).
- **npm** (comes with Node).

### Install dependencies

In the project folder, run:

```bash
npm install
```

### Start the dev server

```bash
npm run dev
```

Then open the URL Vite prints in the terminal (usually `http://localhost:5173`).

### Build for production

```bash
npm run build
```

Vite will output a production build into `dist/`.

### Preview the production build locally

```bash
npm run preview
```

---

## Setup notes (beginner-friendly)

- **No environment variables required**: this is a frontend-only demo.
- **No backend required**: “auth” and “data” are local-only.
- If you want to “reset” the app:
  - Open DevTools → Application/Storage → `localStorage`
  - Remove the keys starting with `taskflow.*` (explained below)

---

## How `localStorage` is used (important)

`localStorage` is a browser feature that stores small pieces of data as **key/value strings**.

In this project, we store JSON using:

- `localStorage.setItem(key, JSON.stringify(value))`
- `JSON.parse(localStorage.getItem(key))`

### Keys used in this project

- **`taskflow.session`**
  - Stores the “logged in user” (or `null`)
  - Used by the auth system and the protected routes guard

- **`taskflow.tasks`**
  - Stores the tasks array
  - Updated automatically whenever tasks change

- **`taskflow.theme`**
  - Stores `"dark"` or `"light"`
  - Used to toggle Tailwind’s `dark` mode class

### Where persistence is implemented

Persistence is centralized in one reusable hook:

- `src/hooks/useLocalStorageState.js`

That hook:

- Reads from `localStorage` once on initial render (inside `useState(() => ...)`)
- Writes to `localStorage` any time the value changes (inside `useEffect`)

This is why:

- Refreshing the page does **not** lose your tasks
- Logging out and back in keeps your last session state (until you clear storage)

---

## Folder structure (with explanation)

Top level:

- **`index.html`**: The single HTML page that loads the React app.
- **`package.json`**: Scripts + dependencies list.
- **`vite.config.js`**: Vite config (React plugin).
- **`tailwind.config.js`**: Tailwind scanning config (which files Tailwind reads).
- **`postcss.config.js`**: PostCSS plugins (Tailwind + Autoprefixer).
- **`eslint.config.js`**: ESLint rules/config.
- **`public/`**: Static files served as-is (favicons/icons).
- **`src/`**: All application code (React components, pages, contexts).

Inside `src/`:

- **`main.jsx`**: App bootstrap (mount React + wrap providers + router).
- **`App.jsx`**: All routes (landing/auth/dashboard).
- **`index.css`**: Tailwind directives + shared “premium UI” classes.
- **`App.css`**: Template CSS (not required for Tailwind UI; kept from Vite template).

Feature folders:

- **`components/`**: Reusable UI building blocks (layout, tasks, UI atoms).
- **`contexts/`**: Global state (auth, tasks, theme, toasts).
- **`hooks/`**: Reusable custom hooks (localStorage state).
- **`lib/`**: Small utilities (classnames, date formatting, uuid).
- **`pages/`**: Route-level pages (Landing/Login/Signup/Dashboard pages).
- **`routes/`**: Route guards (RequireAuth).

---

## Component breakdown (what each component does)

### Layout components (`src/components/layout/`)

- **`DashboardLayout.jsx`**
  - Wraps the dashboard pages with navbar + sidebar layout.
  - Uses `<Outlet />` from React Router to render the active nested route.
  - Handles mobile sidebar drawer state.

- **`Navbar.jsx`**
  - Top navigation bar.
  - Shows user menu (initials, name/email).
  - Provides theme toggle and logout action.

- **`Sidebar.jsx`**
  - Left navigation links using `<NavLink />`.
  - Highlights the active route.

### Task components (`src/components/tasks/`)

- **`TaskToolbar.jsx`**
  - Search input.
  - Filter buttons (All/Pending/Completed).
  - “New task” button.

- **`TaskCard.jsx`**
  - Displays one task (title, description, due date, status badge).
  - Buttons for Edit/Delete.
  - Quick status change buttons.

- **`TaskFormModal.jsx`**
  - Modal dialog for creating and editing tasks.
  - Validates title and normalizes due date into ISO string.

### UI components (`src/components/ui/`)

- **`Button.jsx`**
  - Reusable button with variants: `primary`, `secondary`, `ghost`, `danger`.

- **`Input.jsx`**
  - Reusable input with consistent Tailwind styling.

- **`Modal.jsx`**
  - Reusable modal.
  - Closes on backdrop click or `Escape`.

- **`Spinner.jsx`**
  - Small loading spinner.

- **`EmptyState.jsx`**
  - Friendly placeholder when there’s nothing to show, with an optional action button.

---

## Pages (routes) and what they do

### Public pages (`src/pages/`)

- **`Landing.jsx`** (`/`)
  - Marketing style landing page.

- **`Login.jsx`** (`/login`)
  - Uses `AuthShell` layout.
  - Calls `login()` from `AuthContext`.
  - Shows toasts on success and navigates to `/app`.

- **`Signup.jsx`** (`/signup`)
  - Similar to login.
  - Calls `signup()` from `AuthContext`.

- **`AuthShell.jsx`**
  - Shared layout for login/signup pages.

### Dashboard pages (`src/pages/dashboard/`)

- **`DashboardHome.jsx`** (`/app`)
  - Shows stats and next due task.

- **`TasksPage.jsx`** (`/app/tasks`)
  - Main task management page (CRUD + search/filter).

- **`ProfilePage.jsx`** (`/app/profile`)
  - Edits user profile information stored in the session.

- **`SettingsPage.jsx`** (`/app/settings`)
  - Theme toggle page (dark/light).

- **`DashboardRedirect.jsx`**
  - Redirect helper (currently redirects to `/app`).

---

## Global state (Contexts) — how features are connected

Contexts are “global stores” that any component can read using a custom hook.

### `src/contexts/AuthContext.jsx`

- Stores **`session`** in `localStorage` under `taskflow.session`.
- Provides:
  - `login({ email, password })`
  - `signup({ name, email, password })`
  - `logout()`
  - `updateProfile(patch)`

Important notes:

- It uses a **dummy user template** (`DUMMY_USER`) so you can demo the UI without backend.

### `src/contexts/TasksContext.jsx`

- Stores **`tasks`** in `localStorage` under `taskflow.tasks`.
- Seeds initial tasks the first time you run the app.
- Provides:
  - `addTask(input)`
  - `updateTask(id, patch)`
  - `deleteTask(id)`

### `src/contexts/ThemeContext.jsx`

- Stores theme `mode` in `localStorage` under `taskflow.theme`.
- Adds/removes the `dark` class on `<html>` so Tailwind dark mode works.

### `src/contexts/ToastContext.jsx`

- Stores toasts in React state (not persisted).
- Provides:
  - `push({ title, message, variant, ttlMs })`
  - `remove(id)`

---

## Routing (how navigation works)

Routing is defined in `src/App.jsx` using React Router:

- Public routes:
  - `/` → `Landing`
  - `/login` → `Login`
  - `/signup` → `Signup`

- Protected routes:
  - `/app/*` → `DashboardLayout` (wrapped in `RequireAuth`)
    - `/app` → `DashboardHome`
    - `/app/tasks` → `TasksPage`
    - `/app/profile` → `ProfilePage`
    - `/app/settings` → `SettingsPage`

The protection is handled by:

- `src/routes/RequireAuth.jsx`

If `session.user` is missing, it redirects to `/login`.

---

## “Line-by-line” code explanation (beginner-friendly)

Below is a practical line-by-line explanation of the most important files (the “spine” of the app).  
For smaller components, the same patterns repeat (props in → JSX out).

### `src/main.jsx` (app bootstrap)

What it does: mounts React into the page and wraps the app with Router + Providers.

- **Imports**
  - `StrictMode`: helps find bugs in development.
  - `createRoot`: attaches React to `<div id="root">`.
  - `BrowserRouter`: enables URL-based routing.
  - `ThemeProvider`, `ToastProvider`, `AuthProvider`, `TasksProvider`: global state providers.
- **Render**
  - `createRoot(document.getElementById('root')).render(...)` tells React where to render.
  - Providers are nested so any page/component can call the matching `useX()` hook.

### `src/App.jsx` (routes)

What it does: defines all pages and which URL shows which page.

- `<Routes>` contains all `<Route>` entries.
- The `/app` route:
  - Wraps `DashboardLayout` with `RequireAuth`, so only logged-in users can access it.
  - Contains nested routes (index, tasks, profile, settings).
- The `*` route is a fallback (unknown paths go to the landing page).

### `src/routes/RequireAuth.jsx` (route guard)

What it does: blocks protected pages if you are not logged in.

- Reads `session` from `useAuth()`.
- If `session.user` is missing:
  - returns `<Navigate to="/login" ... />`
- Otherwise:
  - returns `children` (the protected UI).

### `src/hooks/useLocalStorageState.js` (persistence hook)

What it does: keeps React state synced with `localStorage`.

- Creates state with `useState(() => { ... })`
  - This “lazy initializer” runs **once** on first render.
  - It tries to read `localStorage.getItem(key)`
  - If nothing exists, uses `initialValue`
  - If JSON parsing fails, also falls back to `initialValue`
- Uses `useEffect(() => { ... }, [key, value])`
  - Every time `value` changes, it writes JSON to `localStorage`.
  - It catches errors (quota/private mode).
- Returns `[value, setValue]` so it feels like normal `useState`.

### `src/contexts/AuthContext.jsx` (auth flow)

What it does: simulates login/signup/logout using local state.

- Creates a context `AuthContext`.
- Stores `session` in localStorage key `taskflow.session`.
- Defines `login()`:
  - validates required fields and password length
  - sets `session.user` to a dummy user object
- Defines `signup()`:
  - validates name/email/password
  - sets `session.user` with the provided name/email
- Defines `logout()`:
  - sets `session.user` to `null`
- Defines `updateProfile(patch)`:
  - merges new profile fields into `session.user`
- Exposes `useAuth()` hook so components can access these functions.

### `src/contexts/TasksContext.jsx` (task CRUD)

What it does: stores tasks in localStorage key `taskflow.tasks`.

- Defines `SEED_TASKS` for first-time users (demo content).
- Stores tasks with `useLocalStorageState("taskflow.tasks", SEED_TASKS)`.
- `addTask(input)`:
  - builds a new task object (id, title, description, status, dueDate, timestamps)
  - inserts it at the top of the list
- `updateTask(id, patch)`:
  - maps the array and replaces the matching task
  - updates `updatedAt`
- `deleteTask(id)`:
  - filters out the task

### `src/pages/dashboard/TasksPage.jsx` (feature orchestration)

What it does: connects the UI components to the Tasks context.

- Reads task data and CRUD functions from `useTasks()`.
- Stores UI state:
  - search string
  - filter mode (`all`, `completed`, `pending`)
  - modal open/close
  - which task is being edited
- Computes `visible` tasks using `useMemo()`:
  - first filters by search query
  - then filters by completion status
- Handles actions:
  - `onSave()` calls `addTask()` or `updateTask()`
  - `onDelete()` calls `deleteTask()`
  - `onStatus()` calls `updateTask()` with a new status
- Uses toast notifications after each action.

---

## What each file does (file-by-file map)

This is the “connection map” of your app:

- **Entry**
  - `index.html` loads `/src/main.jsx`
  - `src/main.jsx` renders `App` and wraps providers/router
- **Routing**
  - `src/App.jsx` defines which page is shown for each route
  - `src/routes/RequireAuth.jsx` protects `/app/*`
- **Global state**
  - `src/contexts/AuthContext.jsx` stores session (localStorage)
  - `src/contexts/TasksContext.jsx` stores tasks (localStorage)
  - `src/contexts/ThemeContext.jsx` stores theme (localStorage)
  - `src/contexts/ToastContext.jsx` shows toasts (memory only)
- **UI**
  - `src/components/layout/*` creates the dashboard shell
  - `src/components/tasks/*` implements task UI pieces
  - `src/components/ui/*` provides reusable primitives
- **Utilities**
  - `src/lib/utils.js` has `cn()`, `formatDateISO()`, and `uuid()`
- **Styling**
  - `src/index.css` is Tailwind + premium background + glass utility
  - `src/App.css` is leftover template CSS (safe to remove if unused)

---

## Usage guide (how to use the app)

- **Start**
  - Open the landing page.
  - Click **Get Started** to sign up (demo).
- **Go to dashboard**
  - After signup/login you will be navigated to `/app`.
- **Manage tasks**
  - Go to **Tasks** in the sidebar.
  - Click **+ New task**.
  - Edit status using the status buttons.
  - Use **Search** and **filters** to narrow tasks.
- **Edit profile**
  - Go to **Profile**, change fields, click **Save changes**.
- **Change theme**
  - Go to **Settings** and toggle theme (or use navbar menu).
- **Log out**
  - Open the user menu in the navbar → **Log out**.

---

## Portfolio description (short, professional)

TaskFlow is a premium SaaS-style task management frontend built with React, React Router, Vite, and Tailwind CSS. It features protected routes, a responsive dashboard layout, task CRUD with search and filtering, toast notifications, and persistent local state via `localStorage` (session, tasks, and theme). The project demonstrates modern component design, reusable UI primitives, and clean state management using React Context and custom hooks.

