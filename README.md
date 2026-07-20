# Live Frontend

https://screen-recorder-frontend-seven.vercel.app/

# Screen Recorder Frontend

A production-ready React frontend for a screen recording workspace. The app lets users register, sign in, capture their screen, preview recordings locally, upload videos to the backend, and manage a personal recording library from a polished dashboard.

## Highlights

- Browser-based screen recording with preview before upload
- Protected authentication flow for login, registration, and private workspace routes
- Dashboard with recent recordings, storage usage, public clip counts, and quick actions
- Recording library with detail pages, playback, metadata, privacy controls, and analytics views
- Responsive Vite + React interface styled for a focused productivity workflow
- Vercel-ready configuration with SPA route rewrites

## Tech Stack

- React 19
- Vite
- React Router
- Zustand
- Axios
- Tailwind CSS
- Lucide React
- HLS.js
- Oxlint

## Backend

This frontend is connected to the deployed Render backend:

```text
https://screen-recorder-backend-2lml.onrender.com
```

The production fallback API URL is already configured in `src/lib/api.js`. For Vercel, you can also set this environment variable explicitly:

```text
VITE_API_URL=https://screen-recorder-backend-2lml.onrender.com
```

## Local Development

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Run lint checks:

```bash
npm run lint
```

## Environment Variables

Create a local `.env` file when developing against a local or deployed backend:

```text
VITE_API_URL=http://localhost:5000
VITE_APP_NAME=Screen Recorder
```

For production on Vercel:

```text
VITE_API_URL=https://screen-recorder-backend-2lml.onrender.com
VITE_APP_NAME=Screen Recorder
```

## Vercel Deployment

Recommended Vercel settings:

```text
Framework Preset: Vite
Build Command: npm run build
Output Directory: dist
```

The included `vercel.json` rewrites all routes to `index.html`, so direct links such as `/dashboard`, `/recorder`, and `/recordings/:id` work correctly after deployment.

## Project Structure

```text
src/
  components/      Reusable UI, layout, recorder, upload, and player components
  hooks/           Recording workflow hooks
  lib/             API client and formatting helpers
  pages/           Route-level screens
  store/           Auth and toast state
  App.jsx          Application routes
  main.jsx         React entrypoint
```

## Notes

- The browser must support screen capture APIs for recording.
- Render backend CORS must include the deployed Vercel origin:

```text
https://screen-recorder-frontend-seven.vercel.app
```
