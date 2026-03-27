import { useEffect, useMemo, useState } from 'react'
import type { Recipe } from '../types'
import RecipeCard from '../components/RecipeCard'
import RecipeDetail from '../components/RecipeDetail'

export default function Explore() {
  const [query, setQuery] = useState('')
  const [activeId, setActiveId] = useState<string | null>(null)
  const [recipes, setRecipes] = useState<Recipe[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        setLoading(true)
        setError(null)
        const res = await fetch('/api/recipes')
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

  const activeRecipe = useMemo(
    () => recipes.find((r) => r.id === activeId) ?? null,
    [activeId],
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return recipes
    return recipes.filter((r) => {
      const haystack = [
        r.title,
        r.author,
        r.description,
        r.difficulty,
        r.tags.join(' '),
      ]
        .join(' ')
        .toLowerCase()
      return haystack.includes(q)
    })
  }, [query])

  const featured = filtered[0] ?? null
  const rest = featured ? filtered.slice(1) : filtered

  return (
    <div className="space-y-6">
      <section className="card glass glow overflow-hidden">
        <div className="relative p-8">
          <div className="pointer-events-none absolute inset-0 bg-hero opacity-70 dark:opacity-40" />
          <div className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-indigo-500/10 blur-3xl" />
          <div className="pointer-events-none absolute -right-24 -bottom-24 h-64 w-64 rounded-full bg-emerald-500/10 blur-3xl" />

          <div className="relative max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200/70 bg-white/60 px-3 py-1 text-xs font-semibold text-slate-700 dark:border-slate-800/70 dark:bg-slate-950/25 dark:text-slate-200">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Cinematic UI • Public Recipe Gallery
            </div>
            <div className="mt-4 text-4xl font-black tracking-tight text-slate-900 dark:text-white">
              Discover recipes.
              <span className="text-slate-700 dark:text-slate-300"> Save the vibe.</span>
            </div>
            <p className="mt-3 text-sm text-slate-700 dark:text-slate-300">
              A unique, dark-first UI with glass surfaces and smooth interactions—perfect for a standout UI/UX demo.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <input
                className="input focus-ring-dark"
                placeholder="Search recipes, tags, authors..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search recipes"
              />
              <button type="button" className="btn-primary focus-ring-dark" onClick={() => setQuery('')}>
                Clear
              </button>
            </div>
          </div>
        </div>
      </section>

      {activeRecipe ? (
        <RecipeDetail recipe={activeRecipe} onBack={() => setActiveId(null)} />
      ) : (
        <div className="space-y-4">
          {loading ? (
            <div className="card glass glow p-8 text-center text-sm text-slate-600 dark:text-slate-300">
              Loading recipes...
            </div>
          ) : error ? (
            <div className="card glass glow p-8 text-center text-sm text-slate-600 dark:text-slate-300">
              {error}
            </div>
          ) : featured ? (
            <section className="card glow overflow-hidden">
              <button
                type="button"
                onClick={() => setActiveId(featured.id)}
                className="group relative block w-full text-left focus-ring-dark"
                aria-label={`Open ${featured.title}`}
              >
                <div className="relative h-[360px] w-full bg-mesh">
                  {featured.image ? (
                    <img
                      src={featured.image}
                      alt={featured.title}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.02]"
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none'
                      }}
                    />
                  ) : null}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-slate-950/10" />
                  <div className="absolute left-6 right-6 top-6 flex items-center justify-between gap-3">
                    <span className="chip border-white/20 bg-white/10 text-white">Featured</span>
                    <span className="chip border-white/20 bg-white/10 text-white">
                      {featured.difficulty}
                    </span>
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <div className="max-w-3xl">
                      <div className="text-3xl font-black tracking-tight text-white">
                        {featured.title}
                      </div>
                      <div className="mt-2 flex flex-wrap items-center gap-2 text-white/85">
                        <span className="text-sm">by <span className="font-semibold text-white">{featured.author}</span></span>
                        <span className="text-white/50">•</span>
                        <span className="text-sm">⏱ {featured.minutes} min</span>
                        <span className="text-white/50">•</span>
                        <span className="text-sm">🍽 {featured.servings} servings</span>
                      </div>
                      <p className="mt-3 line-clamp-2 text-sm text-white/80">
                        {featured.description}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {featured.tags.slice(0, 4).map((t) => (
                          <span key={t} className="chip border-white/20 bg-white/10 text-white">#{t}</span>
                        ))}
                      </div>
                      <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white">
                        Read recipe <span className="transition group-hover:translate-x-0.5">→</span>
                      </div>
                    </div>
                  </div>
                </div>
              </button>
            </section>
          ) : (
            <div className="card glass glow p-8 text-center text-sm text-slate-600 dark:text-slate-300">
              No recipes yet.
            </div>
          )}

          {!loading && !error ? (
            <section className="grid gap-4 md:grid-cols-2">
              {rest.map((r) => (
                <RecipeCard key={r.id} recipe={r} onOpen={setActiveId} />
              ))}
              {filtered.length === 0 ? (
                <div className="card glass glow p-8 text-center text-sm text-slate-600 dark:text-slate-300 md:col-span-2">
                  No recipes match your search.
                </div>
              ) : null}
            </section>
          ) : null}
        </div>
      )}
    </div>
  )
}
