# Task Manager (React + Vite + Tailwind)

A simple task manager built with React, Vite, Tailwind CSS, and React Router. Add tasks, mark as completed, view details, and delete. Data is persisted in the browser via localStorage.

## Features
- Add tasks with title and description
- Toggle complete/incomplete
- View task details on a separate route (`/task?...`)
- Delete tasks
- Persist tasks to localStorage
- Tailwind CSS styling and Lucide icons

## Prerequisites
- Node.js 18+ (LTS recommended)
- npm 9+ (bundled with Node)

## Quick start
```powershell
# clone (optional if you already have the code)
git clone https://github.com/Medeiros000/Task-Manager.git
cd Task-Manager

# install deps
npm install

# start dev server (prints the local URL)
npm run dev
```
Open the printed URL (usually http://localhost:5173) in your browser.

## How to use (web app)
- Add a task: fill Title and Description, then click "Add Task".
- Complete a task: click a task item to toggle completion.
- View details: click the chevron button to navigate to the details page; use the back arrow to return.
- Delete: click the trash button on a task.
- Data is saved automatically in your browser (localStorage).

## Build for production
```powershell
# create optimized build in ./dist
npm run build

# preview the production build locally
npm run preview
```
Deploy the `dist/` folder to any static host (Netlify, Vercel, GitHub Pages, Cloudflare Pages, S3, etc.).

## Tech stack
- [React 18](https://reactjs.org/)
- [Vite 5](https://vitejs.dev/)
- [Tailwind CSS 3](https://tailwindcss.com/)
- [React Router](https://reactrouter.com/)
- [Lucide Icons](https://lucide.dev/)

## Troubleshooting
- Port in use: Vite will try another port automatically; or stop the other process, then `npm run dev` again.
- Styles not applied: ensure `src/index.css` contains Tailwind directives and is imported in `src/main.jsx`.
- Fresh install: delete `node_modules` and `package-lock.json`, then `npm install`.

---
Made by [Medeiros000](https://github.com/Medeiros000).
