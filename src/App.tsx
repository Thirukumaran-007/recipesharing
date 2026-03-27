import { Outlet } from 'react-router-dom'
import TopBar from './components/TopBar'

function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800/80 dark:bg-slate-950/40">
      <div className="container-app py-8">
        <div className="grid gap-3 sm:flex sm:items-center sm:justify-between">
          <div className="text-sm font-semibold text-slate-700 dark:text-slate-200">
            RecipeShare — UI/UX Project
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400">
            Built with React + Tailwind. Public demo (no backend).
          </div>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <div className="min-h-screen bg-warm dark:bg-mesh">
      <TopBar />

      <main className="container-app py-8">
        <div className="grid gap-6">
          <Outlet />
        </div>
      </main>

      <Footer />
    </div>
  )
}
