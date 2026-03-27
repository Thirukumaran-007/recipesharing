import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import type { Recipe } from '../types'
import { apiUrl } from '../config'

type Review = { name: string; stars: number; text: string }

export default function RecipeDetailPage() {
  const { id } = useParams<{ id: string }>()
  const [recipe, setRecipe] = useState<Recipe | null>(null)
  const [loading, setLoading] = useState(true)
  const [saved, setSaved] = useState(false)
  const [liked, setLiked] = useState(false)

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        setLoading(true)
        const res = await fetch(apiUrl(`/api/recipes/${id}`))
        if (!res.ok) throw new Error('Not found')
        const data = (await res.json()) as Recipe
        if (!cancelled) setRecipe(data)
      } finally {
        if (!cancelled) setLoading(false)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [id])

  const reviews = useMemo<Review[]>(
    () => [
      { name: 'Ayaan', stars: 5, text: 'Loved it — super easy and tasty.' },
      { name: 'Meera', stars: 4, text: 'Great flavor. I added extra herbs.' },
    ],
    [],
  )

  if (loading) {
    return <div className="card-soft glow p-8 text-sm text-slate-700 dark:text-slate-200">Loading…</div>
  }

  if (!recipe) {
    return (
      <div className="card-soft glow p-8 text-sm text-slate-700 dark:text-slate-200">
        Recipe not found. <Link className="underline" to="/recipes">Back to recipes</Link>
      </div>
    )
  }

  return (
    <article className="space-y-6">
      <section className="card-soft glow overflow-hidden">
        <div className="relative h-[380px] bg-soft">
          {recipe.image ? (
            <img
              src={recipe.image}
              alt={recipe.title}
              className="relative h-full w-full object-cover"
              loading="lazy"
              onError={(e) => {
                e.currentTarget.style.display = 'none'
              }}
            />
          ) : null}
          <div className="absolute inset-0 hero-overlay" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent" />

          <div className="absolute left-6 top-6">
            <Link to="/recipes" className="btn-ghost focus-ring-warm">
              ← Back
            </Link>
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-6">
            <div className="max-w-4xl">
              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex items-center gap-2 rounded-full bg-black/55 px-3 py-1 text-xs font-extrabold text-white">
                  {recipe.difficulty}
                </div>
                <div className="inline-flex items-center gap-2 rounded-full bg-green-600/85 px-3 py-1 text-xs font-extrabold text-white">
                  {(recipe.tags.find((t) => /dessert/i.test(t)) ? 'Desserts' : recipe.tags.find((t) => /veg/i.test(t)) ? 'Veg' : 'Non‑Veg')}
                </div>
              </div>

              <h2 className="mt-4 text-5xl font-black tracking-tight text-slate-950">{recipe.title}</h2>
              <div className="mt-2 flex flex-wrap items-center gap-2 text-white/85">
                <span className="text-sm">by <span className="font-semibold text-white">{recipe.author}</span></span>
                <span className="text-white/50">•</span>
                <span className="text-sm">⏱ {recipe.minutes} min</span>
                <span className="text-white/50">•</span>
                <span className="text-sm">🍽 {recipe.servings} servings</span>
              </div>
              <div className="mt-3 flex items-center gap-2 text-sm text-orange-700">
                <span>★ {(Math.random() * 1.2 + 3.8).toFixed(1)}</span>
                <span className="text-slate-600">({Math.floor(Math.random() * 700) + 90})</span>
                <span className="text-slate-400">•</span>
                <span className="text-slate-600">♡ {Math.floor(Math.random() * 3200) + 120}</span>
                <span className="text-slate-400">•</span>
                <span className="text-slate-600">💬 {Math.floor(Math.random() * 200) + 10}</span>
              </div>
              <p className="mt-3 max-w-3xl text-sm text-slate-700">{recipe.description}</p>

              <div className="mt-5 flex flex-wrap gap-2">
                <button type="button" className="btn-primary btn-pill focus-ring-warm" onClick={() => setSaved((s) => !s)}>
                  {saved ? 'Saved' : 'Save / Bookmark'}
                </button>
                <button type="button" className="btn-soft btn-pill focus-ring-warm" onClick={() => setLiked((s) => !s)}>
                  {liked ? 'Liked' : 'Like'}
                </button>
                <button type="button" className="btn-soft btn-pill focus-ring-warm">Comment</button>
                <button type="button" className="btn-soft btn-pill focus-ring-warm">Share</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="card-soft glow overflow-hidden">
          <div className="bg-orange-50 border-b border-orange-200 p-5 dark:bg-slate-900/60 dark:border-slate-800/70">
            <div className="text-sm font-extrabold text-orange-900 dark:text-white">Ingredients</div>
            <div className="mt-1 text-xs text-slate-600 dark:text-slate-300">Everything you’ll need</div>
          </div>
          <ul className="p-5 list-disc space-y-2 pl-5 text-sm text-slate-700 dark:text-slate-200">
            {recipe.ingredients.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </div>

        <div className="card-soft glow overflow-hidden">
          <div className="bg-orange-50 border-b border-orange-200 p-5 dark:bg-slate-900/60 dark:border-slate-800/70">
            <div className="text-sm font-extrabold text-orange-900 dark:text-white">Steps</div>
            <div className="mt-1 text-xs text-slate-600 dark:text-slate-300">Cook step-by-step</div>
          </div>
          <ol className="p-5 list-decimal space-y-2 pl-5 text-sm text-slate-700 dark:text-slate-200">
            {recipe.steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </div>
      </section>

      <section className="card-soft glow p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-lg font-black tracking-tight text-slate-950 dark:text-white">Ratings & reviews</div>
            <div className="mt-1 muted dark:text-slate-300">UI demo section (mocked data)</div>
          </div>
          <button type="button" className="btn-primary btn-pill focus-ring-warm">Write a review</button>
        </div>

        <div className="mt-5 grid gap-3">
          {reviews.map((r) => (
            <div key={r.name} className="card-soft glow p-4">
              <div className="flex items-center justify-between gap-3">
                <div className="text-sm font-bold text-slate-900 dark:text-white">{r.name}</div>
                <div className="text-xs text-slate-600 dark:text-slate-300">{'⭐'.repeat(r.stars)}</div>
              </div>
              <div className="mt-2 text-sm text-slate-700 dark:text-slate-200">{r.text}</div>
            </div>
          ))}
        </div>
      </section>
    </article>
  )
}
