import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import type { Recipe } from '../types'
import { apiUrl } from '../config'

type Difficulty = 'Easy' | 'Medium' | 'Hard'

type Filters = {
  category: '' | 'Veg' | 'Non‑Veg' | 'Desserts' | 'Breakfast' | 'Dinner' | 'Quick Meals'
  cuisine: string
  difficulty: '' | Difficulty
  maxMinutes: '' | number
  ingredient: string
}

export default function Recipes() {
  const [searchParams] = useSearchParams()
  const initialQ = searchParams.get('q') ?? ''

  const [recipes, setRecipes] = useState<Recipe[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [query, setQuery] = useState(initialQ)
  const [filters, setFilters] = useState<Filters>({
    category: '',
    cuisine: '',
    difficulty: '',
    maxMinutes: '',
    ingredient: '',
  })

  useEffect(() => {
    setQuery(initialQ)
  }, [initialQ])

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        setLoading(true)
        setError(null)
        const res = await fetch(apiUrl('/api/recipes'))
        if (!res.ok) throw new Error('Failed to load recipes')
        const data = (await res.json()) as Recipe[]
        if (!cancelled) setRecipes(data)
      } catch (e) {
        if (!cancelled) setError(e instanceof Error ? e.message : 'Failed to load recipes')
      } finally {
        if (!cancelled) setLoading(false)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    const ingredientQ = filters.ingredient.trim().toLowerCase()

    return recipes.filter((r) => {
      const haystack = [r.title, r.author, r.description, r.difficulty, r.tags.join(' ')].join(' ').toLowerCase()
      if (q && !haystack.includes(q)) return false
      if (filters.category) {
        const tagStr = r.tags.join(' ').toLowerCase()
        if (!tagStr.includes(filters.category.toLowerCase().replace('‑', '-')) && !tagStr.includes(filters.category.toLowerCase())) {
          return false
        }
      }
      if (filters.difficulty && r.difficulty !== filters.difficulty) return false
      if (typeof filters.maxMinutes === 'number' && r.minutes > filters.maxMinutes) return false
      if (ingredientQ) {
        const ingredients = r.ingredients.join(' ').toLowerCase()
        if (!ingredients.includes(ingredientQ)) return false
      }
      // cuisine filter is UI-only placeholder (no cuisine data in model)
      return true
    })
  }, [recipes, query, filters])

  return (
    <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
      <aside className="card-soft glow p-6">
        <div className="text-lg font-black tracking-tight text-slate-950 dark:text-white">Filters</div>

        <div className="mt-5 grid gap-4">
          <div className="grid gap-2">
            <label className="text-xs font-extrabold tracking-wide text-slate-700 dark:text-slate-200">CATEGORY</label>
            <div className="flex flex-wrap gap-2">
              {(['', 'Veg', 'Non‑Veg', 'Desserts', 'Breakfast', 'Dinner', 'Quick Meals'] as const).map((c) => (
                <button
                  key={c || 'All'}
                  type="button"
                  className={c === filters.category ? 'pill-on' : 'pill-off'}
                  onClick={() => setFilters((s) => ({ ...s, category: c }))}
                >
                  {c || 'All'}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-2">
            <label className="text-xs font-extrabold tracking-wide text-slate-700 dark:text-slate-200">CUISINE</label>
            <select
              className="input focus-ring-warm"
              value={filters.cuisine}
              onChange={(e) => setFilters((s) => ({ ...s, cuisine: e.target.value }))}
            >
              <option value="">All</option>
              <option value="Indian">Indian</option>
              <option value="Italian">Italian</option>
              <option value="Mexican">Mexican</option>
              <option value="Asian">Asian</option>
            </select>
          </div>

          <div className="grid gap-2">
            <label className="text-xs font-extrabold tracking-wide text-slate-700 dark:text-slate-200">DIFFICULTY</label>
            <div className="flex flex-wrap gap-2">
              {(['', 'Easy', 'Medium', 'Hard'] as const).map((d) => (
                <button
                  key={d || 'All'}
                  type="button"
                  className={d === filters.difficulty ? 'pill-on' : 'pill-off'}
                  onClick={() => setFilters((s) => ({ ...s, difficulty: d }))}
                >
                  {d || 'All'}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-2">
            <label className="text-xs font-extrabold tracking-wide text-slate-700 dark:text-slate-200">MAX COOK TIME</label>
            <select
              className="input focus-ring-warm"
              value={String(filters.maxMinutes)}
              onChange={(e) => {
                const v = e.target.value
                setFilters((s) => ({ ...s, maxMinutes: v ? Number(v) : '' }))
              }}
            >
              <option value="">Any</option>
              <option value="10">≤ 10 min</option>
              <option value="20">≤ 20 min</option>
              <option value="30">≤ 30 min</option>
              <option value="45">≤ 45 min</option>
            </select>
          </div>

          <div className="grid gap-2">
            <label className="text-sm font-semibold text-slate-900 dark:text-white">Ingredient</label>
            <input
              className="input focus-ring-warm"
              value={filters.ingredient}
              onChange={(e) => setFilters((s) => ({ ...s, ingredient: e.target.value }))}
              placeholder="garlic, yogurt…"
            />
          </div>

          <button
            type="button"
            className="btn-soft focus-ring-warm"
            onClick={() => setFilters({ category: '', cuisine: '', difficulty: '', maxMinutes: '', ingredient: '' })}
          >
            Clear filters
          </button>

          <div className="text-xs text-slate-500 dark:text-slate-400">
            Cuisine filter is UI-only in this demo.
          </div>
        </div>
      </aside>

      <section className="space-y-4">
        <div className="card-soft glow p-6">
          <div className="text-2xl font-black tracking-tight text-slate-950 dark:text-white">Recipes</div>
          <div className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            {loading ? 'Loading…' : `${filtered.length} recipes found`}
          </div>
        </div>

        {error ? (
          <div className="card glass glow p-6 text-sm text-slate-700 dark:text-slate-200">{error}</div>
        ) : null}

        {loading ? (
          <div className="card glass glow p-6 text-sm text-slate-700 dark:text-slate-200">Loading recipes…</div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((r) => (
              <Link
                key={r.id}
                to={`/recipes/${r.id}`}
                className="card-soft glow lift overflow-hidden focus-ring-warm"
              >
                <div className="relative aspect-[4/3] bg-soft">
                  {r.image ? (
                    <img
                      src={r.image}
                      alt={r.title}
                      className="relative h-full w-full object-cover"
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none'
                      }}
                    />
                  ) : null}
                  <div className="absolute left-3 top-3 rounded-full bg-black/55 px-3 py-1 text-xs font-extrabold text-white">
                    {r.difficulty}
                  </div>
                  <div className="absolute bottom-3 left-3 rounded-full bg-green-600/85 px-3 py-1 text-xs font-extrabold text-white">
                    {(r.tags.find((t) => /dessert/i.test(t)) ? 'Desserts' : r.tags.find((t) => /veg/i.test(t)) ? 'Veg' : 'Non‑Veg')}
                  </div>
                </div>

                <div className="p-5">
                  <div className="text-lg font-black tracking-tight text-slate-950 dark:text-white">{r.title}</div>
                  <div className="mt-2 flex items-center gap-2 text-sm text-orange-700">
                    <span>★ {(Math.random() * 1.2 + 3.8).toFixed(1)}</span>
                    <span className="text-slate-400">({Math.floor(Math.random() * 700) + 90})</span>
                  </div>

                  <div className="mt-4 h-px w-full bg-orange-200/70 dark:bg-slate-800/70" />

                  <div className="mt-3 flex items-center justify-between gap-3 text-xs text-slate-600 dark:text-slate-300">
                    <div className="min-w-0 truncate font-semibold">{r.author}</div>
                    <div className="flex items-center gap-3">
                      <span>♡ {Math.floor(Math.random() * 3200) + 120}</span>
                      <span>💬 {Math.floor(Math.random() * 200) + 10}</span>
                      <span>⏱ {r.minutes}m</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}

            {filtered.length === 0 ? (
              <div className="card glass glow p-8 text-center text-sm text-slate-600 dark:text-slate-300 sm:col-span-2 xl:col-span-3">
                No recipes match your filters.
              </div>
            ) : null}
          </div>
        )}
      </section>
    </div>
  )
}
