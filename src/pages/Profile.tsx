import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import type { Recipe } from '../types'
import { apiUrl } from '../config'

export default function Profile() {
  const [recipes, setRecipes] = useState<Recipe[]>([])

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      const res = await fetch(apiUrl('/api/recipes')).catch(() => null)
      if (!res || !res.ok) return
      const data = (await res.json()) as Recipe[]
      if (!cancelled) setRecipes(data)
    })()
    return () => {
      cancelled = true
    }
  }, [])

  const uploaded = recipes.slice(0, 3)
  const saved = useMemo(() => recipes.slice(1, 3), [recipes])

  return (
    <div className="space-y-6">
      <section className="card-soft glow p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 rounded-2xl border border-orange-200 bg-orange-50 dark:border-slate-800/70 dark:bg-slate-950/25" />
            <div>
              <div className="section-title dark:text-white">Student Profile</div>
              <div className="mt-1 muted dark:text-slate-300">UI/UX demo profile (mocked)</div>
            </div>
          </div>
          <Link to="/upload" className="btn-primary btn-pill focus-ring-warm">
            Upload new recipe
          </Link>
        </div>

        <div className="mt-4 text-sm text-slate-700 dark:text-slate-200">
          Bio: Passionate about clean UI, warm aesthetics, and delicious food.
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="card-soft glow p-6">
          <div className="text-lg font-black tracking-tight text-slate-950 dark:text-white">Uploaded recipes</div>
          <div className="mt-4 grid gap-3">
            {uploaded.map((r) => (
              <Link key={r.id} to={`/recipes/${r.id}`} className="card-soft glow lift p-4 focus-ring-warm">
                <div className="text-sm font-extrabold text-slate-900 dark:text-white">{r.title}</div>
                <div className="mt-1 text-xs text-slate-600 dark:text-slate-300">⏱ {r.minutes} min • {r.difficulty}</div>
              </Link>
            ))}
            {uploaded.length === 0 ? (
              <div className="text-sm text-slate-600 dark:text-slate-300">No uploads yet.</div>
            ) : null}
          </div>
        </div>

        <div className="card-soft glow p-6">
          <div className="text-lg font-black tracking-tight text-slate-950 dark:text-white">Saved recipes</div>
          <div className="mt-4 grid gap-3">
            {saved.map((r) => (
              <Link key={r.id} to={`/recipes/${r.id}`} className="card-soft glow lift p-4 focus-ring-warm">
                <div className="text-sm font-extrabold text-slate-900 dark:text-white">{r.title}</div>
                <div className="mt-1 text-xs text-slate-600 dark:text-slate-300">by {r.author}</div>
              </Link>
            ))}
            {saved.length === 0 ? (
              <div className="text-sm text-slate-600 dark:text-slate-300">No saved recipes yet.</div>
            ) : null}
          </div>
        </div>
      </section>
    </div>
  )
}
