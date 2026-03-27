import { NavLink } from 'react-router-dom'
import { useMemo, useState } from 'react'

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/recipes', label: 'Recipes' },
  { to: '/categories', label: 'Categories' },
  { to: '/upload', label: 'Upload Recipe' },
  { to: '/profile', label: 'Profile' },
] as const

function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ')
}

export default function TopBar() {
  const [notifOpen, setNotifOpen] = useState(false)

  const isDark = typeof document !== 'undefined' && document.documentElement.classList.contains('dark')

  const notifications = useMemo(
    () => [
      { title: 'New recipes available', body: 'Fresh picks added to Featured.' },
      { title: 'Tip', body: 'Try searching by ingredient (e.g., garlic).' },
    ],
    [],
  )

  const toggleDark = () => {
    const root = document.documentElement
    root.classList.toggle('dark')
    try {
      localStorage.setItem('theme', root.classList.contains('dark') ? 'dark' : 'light')
    } catch {
      // ignore
    }
  }

  return (
    <header className="sticky top-0 z-30 border-b border-orange-200/70 bg-[#F6E7D5]/80 backdrop-blur dark:border-slate-800/70 dark:bg-slate-950/35">
      <div className="container-wide flex h-16 items-center justify-between gap-3">
        <NavLink to="/" className="group flex items-center gap-3 focus-ring-warm" aria-label="Go to Home">
          <div className="relative grid h-10 w-10 place-items-center overflow-hidden rounded-2xl border border-orange-200/70 bg-orange-50/70 backdrop-blur dark:border-slate-800/70 dark:bg-slate-950/25">
            <div className="absolute inset-0 opacity-0 transition group-hover:opacity-100 bg-hero" />
            <span className="relative text-sm font-black tracking-tight text-orange-900 dark:text-white">RS</span>
          </div>
          <div className="leading-tight">
            <div className="text-sm font-extrabold tracking-tight text-slate-900 dark:text-white">RecipeShare</div>
            <div className="text-xs text-slate-500 dark:text-slate-400">Discover • Cook • Share</div>
          </div>
        </NavLink>

        <nav className="hidden items-center gap-6 lg:flex">
          {navItems.slice(0, 3).map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cx(
                  'text-sm font-semibold text-slate-700 hover:text-slate-900 dark:text-slate-200 dark:hover:text-white',
                  isActive && 'text-orange-700 dark:text-orange-300 underline underline-offset-8 decoration-orange-500',
                )
              }
              end={item.to === '/'}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden flex-1 justify-center px-6 lg:flex">
          <div className="relative w-full max-w-xl">
            <div className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">⌕</div>
            <input className="input py-2 pl-10 focus-ring-warm" placeholder="Search recipes…" aria-label="Search" />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <NavLink to="/upload" className="btn-primary btn-pill focus-ring-warm">
            ⤒ Upload
          </NavLink>

          <div className="relative">
            <button
              type="button"
              className="btn-ghost focus-ring-warm"
              onClick={() => setNotifOpen((s) => !s)}
              aria-label="Notifications"
              aria-expanded={notifOpen}
            >
              🔔
            </button>
            {notifOpen ? (
              <div className="absolute right-0 mt-2 w-80 overflow-hidden rounded-3xl border border-orange-200/60 bg-white/85 shadow-sm backdrop-blur dark:border-slate-800/70 dark:bg-slate-950/35">
                <div className="bg-orange-50 px-4 py-3 text-xs font-extrabold text-slate-950 dark:bg-slate-900/60 dark:text-slate-100">
                  Notifications
                </div>
                <div className="grid gap-2 p-3">
                  {notifications.map((n) => (
                    <div key={n.title} className="card-soft glow p-3">
                      <div className="text-sm font-extrabold text-slate-950 dark:text-white">{n.title}</div>
                      <div className="mt-1 text-xs text-slate-600 dark:text-slate-300">{n.body}</div>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          <button
            type="button"
            onClick={toggleDark}
            className="btn-ghost focus-ring-warm"
            aria-label="Toggle dark mode"
            title="Toggle theme"
          >
            {isDark ? '☀' : '☾'}
          </button>

          <NavLink to="/auth" className="btn-ghost focus-ring-warm">
            Login
          </NavLink>

          <div className="lg:hidden">
            <select
              className="input py-2 focus-ring-warm"
              aria-label="Navigate"
              defaultValue=""
              onChange={(e) => {
                const value = e.target.value
                if (!value) return
                window.location.assign(value)
              }}
            >
              <option value="" disabled>
                Menu
              </option>
              {navItems.map((i) => (
                <option key={i.to} value={i.to}>
                  {i.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </header>
  )
}
