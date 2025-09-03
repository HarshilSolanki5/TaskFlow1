# TaskFlow — Local Kanban Starter (React + Vite)

## Setup (local)
1. Clone or create the project folder and paste the files above.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run in development:
   ```bash
   npm run dev
   ```
   Open http://localhost:5173

## Build
```bash
npm run build
npm run preview  # optional to preview production build
```

## Push to GitHub
1. Create a repository on GitHub.
2. Push local project:
```bash
git init
git add .
git commit -m "Initial TaskFlow"
# follow github instructions to add remote and push
```

## Deploy to Vercel (step-by-step)
1. Go to https://vercel.com and sign in with GitHub.
2. Click **New Project → Import Git Repository** and select your TaskFlow repo.
3. Vercel will auto-detect **Vite**. If not, set these:
   - Framework Preset: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Click **Deploy**. After build, Vercel will give you a live URL.

## Notes & next enhancements
- Implement CSV import by parsing rows and calling `addTask`.
- Add user profiles and simple auth (Magic Link or OAuth) if you want real users.
- Replace HTML5 drag-and-drop with `@dnd-kit` for better reorder behaviors and touch support.
