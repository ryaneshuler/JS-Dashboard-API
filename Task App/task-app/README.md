# Task App

Task App is a React single-page application for organizing tasks into lists. Users can sign up or log in with Auth0, open a task list, add new tasks, edit existing tasks, mark tasks complete, and create, update, or delete entire task lists.

Task data is stored in the browser with localStorage, so the app works without a backend API. It also ships with a few default task lists to make the interface usable on first launch.

## What This App Does

- Authenticates users with Auth0
- Shows a dashboard of task lists after login
- Lets users create new task lists with optional starter tasks
- Lets users edit task list names and descriptions
- Lets users add, edit, and delete individual tasks
- Lets users mark tasks as complete by removing them from the list
- Persists task lists in localStorage between browser sessions

## Built With

- React 19
- TypeScript
- Vite
- React Router DOM
- Auth0 React SDK
- React Bootstrap and Bootstrap 5
- ESLint

## Project Setup

### Prerequisites

- Node.js 18 or newer
- npm
- An Auth0 application configured for a single-page app

### 1. Install dependencies

```bash
npm install
```

### 2. Create the environment file

Create a `.env.local` file in the project root with these variables:

```env
VITE_AUTH0_DOMAIN=your-auth0-domain
VITE_AUTH0_CLIENT_ID=your-auth0-client-id
VITE_AUTH0_CALLBACK_URL=http://localhost:5173
```

### 3. Configure Auth0

In your Auth0 application settings, make sure these URLs are allowed:

- Allowed Callback URLs: `http://localhost:5173`
- Allowed Logout URLs: `http://localhost:5173`
- Allowed Web Origins: `http://localhost:5173`

If you run the app on a different port or deploy it, update both your Auth0 settings and `.env.local` to match that URL.

### 4. Start the development server

```bash
npm run dev
```

Open the local URL shown by Vite, usually `http://localhost:5173`.

## Available Scripts

```bash
npm run dev
```

Starts the Vite development server.

```bash
npm run build
```

Builds the app for production.

```bash
npm run preview
```

Serves the production build locally for testing.

```bash
npm run lint
```

Runs ESLint across the project.

## Notes

- This app currently stores task data in localStorage, not a database.
- Signing in controls access to the task-list experience, but task data is still browser-local.
- Clearing browser storage will remove saved task lists and tasks.
