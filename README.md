# Learn With Fun - Boilerplate
This is a minimal full-stack starter for the "Learn With Fun" LMS.

## Backend
- Location: server/
- Install: `cd server && npm install`
- Start (dev): `npm run dev`
- Configure `.env` using `.env.example`

## Frontend
- Location: client/
- Install: `cd client && npm install`
- Start: `npm run dev`
- Vite dev server will proxy `/api` to the same host if you run backend on port 5000 and configure a proxy or use a reverse proxy.

This scaffold includes:
- JWT auth routes
- Course creation & enrollment routes
- React app with dark/light theme toggle and basic pages

Develop further by adding assessments, video upload integration (Cloudinary/YouTube), and polishing UI.
