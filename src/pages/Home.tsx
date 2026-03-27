import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import type { Recipe } from '../types'
import { apiUrl } from '../config'

function CategoryPill({ label }: { label: string }) {
  return (
    <span className="chip-warm dark:chip">
      {label}
    </span>
  )
}

export default function Home() {
  const [recipes, setRecipes] = useState<Recipe[]>([])
  const [query, setQuery] = useState('')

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

  const featured = recipes.slice(0, 4)

  const heroImage =
    featured.find((r) => r.image)?.image ??
    'https://images.unsplash.com/photo-1523986371872-9d3ba2e2f642?auto=format&fit=crop&w=2000&q=80&fm=jpg'

  const trendingCategories = useMemo(
    () => [
      { label: 'Veg', hint: '42 recipes' },
      { label: 'Non‑Veg', hint: '78 recipes' },
      { label: 'Desserts', hint: '35 recipes' },
      { label: 'Quick Meals', hint: '56 recipes' },
    ],
    [],
  )

  return (
    <div className="space-y-6">
      <section className="card-soft glow overflow-hidden">
        <div className="relative">
          <div className="absolute inset-0">
            <img
              src={heroImage}
              alt="Delicious food"
              className="h-[420px] w-full object-cover"
              loading="lazy"
              onError={(e) => {
                e.currentTarget.style.display = 'none'
              }}
            />
          </div>
          <div className="absolute inset-0 hero-overlay" />

          <div className="relative px-8 py-12 sm:px-12">
            <div className="inline-flex items-center gap-2 rounded-full bg-orange-100/70 px-4 py-2 text-xs font-extrabold text-orange-900">
              ↗ TRENDING TODAY
            </div>

            <h1 className="mt-6 max-w-2xl text-5xl font-black tracking-tight text-slate-950">
              Discover, Cook &
              <span className="text-orange-700"> Share Delicious</span>
              <br /> Recipes
            </h1>
            <p className="mt-4 max-w-xl text-base text-slate-700">
              Join thousands of home chefs sharing their passion, one recipe at a time.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/recipes" className="btn-primary btn-pill focus-ring-warm">
                Browse Recipes →
              </Link>
              <Link to="/categories" className="btn-ghost btn-pill focus-ring-warm">
                Discover Categories
              </Link>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {['Veg', 'Non‑Veg', 'Desserts', 'Quick Meals'].map((t) => (
                <CategoryPill key={t} label={t} />
              ))}
            </div>
          </div>
        </div>

        <div className="bg-beige px-6 py-6">
          <div className="mx-auto flex max-w-3xl items-center gap-3 rounded-full bg-white/85 p-2 shadow-sm">
            <div className="ml-3 text-slate-400">⌕</div>
            <input
              className="w-full bg-transparent px-2 py-2 text-sm outline-none placeholder:text-slate-400"
              placeholder="Search for pasta, chicken, desserts…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search recipes"
            />
            <Link
              to={query.trim() ? `/recipes?q=${encodeURIComponent(query.trim())}` : '/recipes'}
              className="btn-primary btn-pill focus-ring-warm"
            >
              Search
            </Link>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="px-1 section-title">Trending Categories</div>
        <div className="grid gap-4 md:grid-cols-4">
        {trendingCategories.map((c) => (
          <Link
            key={c.label}
            to={`/categories?c=${encodeURIComponent(c.label)}`}
            className="card-soft glow lift p-6 text-center focus-ring-warm"
          >
            <div className="text-2xl">{c.label === 'Veg' ? '🥗' : c.label === 'Non‑Veg' ? '🍗' : c.label === 'Desserts' ? '🍰' : '⚡'}</div>
            <div className="mt-2 text-sm font-extrabold text-slate-900">{c.label}</div>
              <div className="mt-1 text-xs text-slate-600">{c.hint}</div>
          </Link>
        ))}
        </div>
      </section>

      <section className="card-soft glow p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="section-title">Featured Recipes</div>
          </div>
          <Link to="/recipes" className="text-sm font-semibold text-orange-700 hover:text-orange-800">
            View all
          </Link>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-4">
          {featured.slice(0, 4).map((r) => (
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
              </div>

              <div className="p-4">
                <div className="inline-flex items-center gap-2 rounded-full bg-green-600/90 px-3 py-1 text-xs font-extrabold text-white">
                  {r.tags.find((t) => /veg/i.test(t)) ? 'Veg' : r.tags.find((t) => /dessert/i.test(t)) ? 'Desserts' : 'Non‑Veg'}
                </div>
                <div className="mt-3 text-lg font-black tracking-tight text-slate-950">{r.title}</div>
                <div className="mt-2 flex items-center gap-2 text-sm text-orange-700">
                  <span>★ {(Math.random() * 1.2 + 3.8).toFixed(1)}</span>
                  <span className="text-slate-400">({Math.floor(Math.random() * 700) + 90})</span>
                </div>
                <div className="mt-3 flex items-center justify-between text-xs text-slate-600">
                  <span className="font-semibold">{r.author}</span>
                  <span className="flex items-center gap-3">
                    <span>♡ {Math.floor(Math.random() * 3200) + 120}</span>
                    <span>💬 {Math.floor(Math.random() * 200) + 10}</span>
                    <span>⏱ {r.minutes}m</span>
                  </span>
                </div>
              </div>
            </Link>
          ))}
          {featured.length === 0 ? (
            <div className="card-soft glow p-6 text-sm text-slate-700 md:col-span-4">
              No recipes available yet.
            </div>
          ) : null}
        </div>
      </section>
    </div>
  )
}
