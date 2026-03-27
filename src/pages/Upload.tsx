import { useMemo, useState } from 'react'
import type { Difficulty } from '../types'
import { apiUrl } from '../config'

type FormState = {
  title: string
  author: string
  difficulty: Difficulty
  minutes: string
  servings: string
  category: 'Veg' | 'Non‑Veg' | 'Desserts' | 'Quick Meals'
  imageUrl: string
  description: string
  ingredients: string
  steps: string
}

const initial: FormState = {
  title: '',
  author: '',
  difficulty: 'Easy',
  minutes: '20',
  servings: '2',
  category: 'Quick Meals',
  imageUrl: '',
  description: '',
  ingredients: '2 cups ...\n1 tsp ...',
  steps: 'Step 1...\nStep 2...',
}

export default function Upload() {
  const [state, setState] = useState<FormState>(initial)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState<string | null>(null)

  const canSubmit = useMemo(() => {
    return state.title.trim().length >= 3 && state.author.trim().length >= 2 && state.description.trim().length >= 10
  }, [state])

  const onSubmit = async () => {
    try {
      setSaving(true)
      setMessage(null)

      const tags = [state.category, state.difficulty]
      const ingredients = state.ingredients.split('\n').map((s) => s.trim()).filter(Boolean)
      const steps = state.steps.split('\n').map((s) => s.trim()).filter(Boolean)

      const res = await fetch(apiUrl('/api/recipes'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: state.title.trim(),
          author: state.author.trim(),
          image: state.imageUrl.trim() || undefined,
          minutes: Number(state.minutes) || 20,
          servings: Number(state.servings) || 2,
          difficulty: state.difficulty,
          tags,
          description: state.description.trim(),
          ingredients,
          steps,
        }),
      })

      if (!res.ok) {
        const msg = (await res.json().catch(() => null)) as { message?: string } | null
        throw new Error(msg?.message ?? 'Failed to upload recipe')
      }

      setMessage('Recipe uploaded successfully! (Saved in backend)')
      setState(initial)
    } catch (e) {
      setMessage(e instanceof Error ? e.message : 'Failed to upload recipe')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <section className="card-soft glow p-6">
        <div className="section-title dark:text-white">Upload Recipe</div>
        <p className="mt-2 muted dark:text-slate-300">Share your dish in a few simple steps.</p>

        <div className="mt-6 grid gap-4">
          <div className="grid gap-2">
            <label className="text-sm font-semibold text-slate-900 dark:text-white">Title</label>
            <input className="input focus-ring-warm" value={state.title} onChange={(e) => setState({ ...state, title: e.target.value })} placeholder="e.g., Lemon Pepper Chicken" />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid gap-2">
              <label className="text-sm font-semibold text-slate-900 dark:text-white">Author</label>
              <input className="input focus-ring-warm" value={state.author} onChange={(e) => setState({ ...state, author: e.target.value })} placeholder="Your name" />
            </div>
            <div className="grid gap-2">
              <label className="text-sm font-semibold text-slate-900 dark:text-white">Category</label>
              <select className="input focus-ring-warm" value={state.category} onChange={(e) => setState({ ...state, category: e.target.value as FormState['category'] })}>
                <option value="Veg">Veg</option>
                <option value="Non‑Veg">Non‑Veg</option>
                <option value="Desserts">Desserts</option>
                <option value="Quick Meals">Quick Meals</option>
              </select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid gap-2">
              <label className="text-sm font-semibold text-slate-900 dark:text-white">Difficulty</label>
              <select className="input focus-ring-warm" value={state.difficulty} onChange={(e) => setState({ ...state, difficulty: e.target.value as Difficulty })}>
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>
            <div className="grid gap-2">
              <label className="text-sm font-semibold text-slate-900 dark:text-white">Image URL</label>
              <input className="input focus-ring-warm" value={state.imageUrl} onChange={(e) => setState({ ...state, imageUrl: e.target.value })} placeholder="https://…" />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid gap-2">
              <label className="text-sm font-semibold text-slate-900 dark:text-white">Time (minutes)</label>
              <input className="input focus-ring-warm" inputMode="numeric" value={state.minutes} onChange={(e) => setState({ ...state, minutes: e.target.value })} />
            </div>
            <div className="grid gap-2">
              <label className="text-sm font-semibold text-slate-900 dark:text-white">Servings</label>
              <input className="input focus-ring-warm" inputMode="numeric" value={state.servings} onChange={(e) => setState({ ...state, servings: e.target.value })} />
            </div>
          </div>

          <div className="grid gap-2">
            <label className="text-sm font-semibold text-slate-900 dark:text-white">Short description</label>
            <textarea className="input min-h-[110px] focus-ring-warm" value={state.description} onChange={(e) => setState({ ...state, description: e.target.value })} placeholder="What makes this recipe special?" />
          </div>

          <div className="grid gap-2">
            <label className="text-sm font-semibold text-slate-900 dark:text-white">Ingredients (one per line)</label>
            <textarea className="input min-h-[140px] focus-ring-warm" value={state.ingredients} onChange={(e) => setState({ ...state, ingredients: e.target.value })} />
          </div>

          <div className="grid gap-2">
            <label className="text-sm font-semibold text-slate-900 dark:text-white">Steps (one per line)</label>
            <textarea className="input min-h-[160px] focus-ring-warm" value={state.steps} onChange={(e) => setState({ ...state, steps: e.target.value })} />
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <button type="button" className="btn-primary btn-pill focus-ring-warm disabled:cursor-not-allowed disabled:opacity-60" disabled={!canSubmit || saving} onClick={onSubmit}>
              {saving ? 'Submitting…' : 'Submit'}
            </button>
            <button type="button" className="btn-soft btn-pill focus-ring-warm" onClick={() => setState(initial)}>
              Reset
            </button>
            {!canSubmit ? (
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Tip: Add title, author, and a longer description.</span>
            ) : null}
          </div>

          {message ? (
            <div className="card glass glow p-4 text-sm text-slate-700 dark:text-slate-200">
              {message}
            </div>
          ) : null}
        </div>
      </section>

      <section className="card-soft glow overflow-hidden">
        <div className="bg-orange-50 border-b border-orange-200 p-6 dark:bg-slate-900/60 dark:border-slate-800/70">
          <div className="text-sm font-extrabold text-orange-900 dark:text-white">Preview</div>
          <div className="mt-1 text-xs text-slate-600 dark:text-slate-300">UI preview (updates as you type)</div>
        </div>
        <div className="p-6 space-y-3">
          <div className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">{state.title.trim() || 'Your Recipe Title'}</div>
          <div className="flex flex-wrap gap-2">
            <span className="chip">by {state.author.trim() || 'Author'}</span>
            <span className="chip">⏱ {state.minutes || '0'} min</span>
            <span className="chip">🍽 {state.servings || '0'} servings</span>
            <span className="chip">{state.difficulty}</span>
          </div>
          <p className="text-sm text-slate-700 dark:text-slate-200">
            {state.description.trim() || 'Write a short description to show here in the preview.'}
          </p>
        </div>
      </section>
    </div>
  )
}
