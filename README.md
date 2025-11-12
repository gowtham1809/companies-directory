# Companies Directory

A small, client-side React app (Vite) for browsing and filtering a static JSON dataset of companies. It demonstrates list and grid views, client-side filtering/searching, and a simple component architecture suitable for demos, prototypes, or learning projects.

Deployed URL : [https://companies-directory-beta.vercel.app/](https://companies-directory-beta.vercel.app/)

---

## Features

- Load company data from `public/companies.json` (static JSON).
- Two display modes: Table view (`src/TableView.jsx`) and Grid/Card view (`src/GridView.jsx` + `src/CompanyCard.jsx`).
- Client-side search and multi-field filters via `src/Filters.jsx`.
- Data loading and filtering encapsulated in `src/useCompanies.js` (custom hook).
- Responsive layout and minimal styling in `src/index.css`.
- Simple, easy-to-extend codebase intended for demos and learning.

## Functionality / Components used

- `App.jsx` — top-level layout and routing/view switching.
- `CompanyList.jsx` — orchestrates loading, filtering, and view selection.
- `CompanyCard.jsx` — card component used in grid mode.
- `GridView.jsx` / `TableView.jsx` — two presentation layers for the same data.
- `Filters.jsx` — search input + filter controls (industry, location, size, etc.).
- `useCompanies.js` — hook that fetches `companies.json` and provides filtered results and helper methods.

## Tech stack

- React (JSX)
- Vite (dev server / build)
- Plain CSS for styling (MUI CSS library)
- Node.js / npm for development scripts

## Project structure (important files)

- `public/companies.json` — sample company data.
- `src/main.jsx` — React entry point.
- `src/App.jsx` — app shell.
- `src/CompanyList.jsx` — main page that wires filters and views.
- `src/CompanyCard.jsx`, `src/GridView.jsx`, `src/TableView.jsx` — UI components.
- `src/Filters.jsx` — filtering UI.
- `src/useCompanies.js` — data hook.
- `src/index.css` — global styles.
- `package.json`, `vite.config.js`, `eslint.config.js` — tooling.

## Quick start — download and run

Prerequisites
- Node.js (v20 or newer recommended)
- npm (comes with Node.js)

Clone the repository

```powershell
git clone https://github.com/gowtham1809/companies-directory.git
cd companies-directory
```

Install dependencies

```powershell
npm install
```

Run the development server

```powershell
npm run dev
```

Build for production

```powershell
npm run build
```

Preview production build

```powershell
npm run preview
```

Notes: If your environment uses a different Node version manager (nvm, Volta), prefer that to pin a consistent version.

## How to use the app

1. Start the dev server (`npm run dev`).
2. Open the app in your browser (Vite prints the local URL, usually `http://localhost:5173`).
3. Use the search box and filters (Industry, Location, Size) to narrow the results.
4. Toggle between Table and Grid views using the view controls in the UI.
5. If the dataset is empty or filters return no matches, the app shows a friendly "No results" state.

## Data format (expected)

The app expects `public/companies.json` to be an array of objects. Typical fields:

```json
{
  "id": "1",
  "name": "Acme Corp",
  "industry": "Manufacturing",
  "location": "Austin, TX",
  "employees": "200",
  "website": "https://acmecorp",
  "founded": "1997"
}
```

If fields are missing, the UI will show safe fallbacks (for example, "Unknown").

## Troubleshooting

- If `npm run dev` fails, check you have a supported Node.js version and run `npm install` again.
- If the app shows an error loading `companies.json`, open the browser devtools network tab to inspect the request and ensure `public/companies.json` is present.
- For styling glitches, clear the browser cache or restart the dev server.

## Testing & linting

- No tests are included by default. Suggestions:
  - Add unit tests for `useCompanies.js` and `CompanyList.jsx` using Jest + React Testing Library.
  - Add ESLint/Prettier rules (project already includes `eslint.config.js`).

## Next steps / Improvements

- Replace static JSON with a remote API and update `useCompanies.js` to accept a URL.
- Add pagination or virtualization (react-window) for large datasets.
- Add keyboard accessibility improvements and ARIA attributes.
- Persist filters to the URL so views are shareable.


