import { useMemo, useState } from 'react'
import type { Difficulty } from '../types'

type FormState = {
  title: string
  author: string
  minutes: string
  servings: string
  difficulty: Difficulty
  tags: string
  description: string
  ingredients: string
  steps: string
}

const initial: FormState = {
  title: '',
  author: '',
  minutes: '20',
  servings: '2',
  difficulty: 'Easy',
  tags: 'Quick, Homemade',
  description: '',
  ingredients: '2 cups ...\n1 tsp ...',
  steps: 'Step 1...\nStep 2...',
}

export default function Submit() {
  const [state, setState] = useState<FormState>(initial)
  const [submitted, setSubmitted] = useState(false)
  const [saving, setSaving] = useState(false)
  const [saveError, setSaveError] = useState<string | null>(null)

  const canSubmit = useMemo(() => {
    return (
      state.title.trim().length >= 3 &&
      state.author.trim().length >= 2 &&
      state.description.trim().length >= 10
    )
  }, [state])

  const onSubmit = async () => {
    try {
      setSaving(true)
      setSaveError(null)
      const tags = state.tags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean)

      const ingredients = state.ingredients
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean)

      const steps = state.steps
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean)

      const res = await fetch('/api/recipes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: state.title.trim(),
          author: state.author.trim(),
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
        throw new Error(msg?.message ?? 'Failed to submit recipe')
      }

      setSubmitted(true)
    } catch (e) {
      setSaveError(e instanceof Error ? e.message : 'Failed to submit recipe')
      setSubmitted(false)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-6">
      <section className="card glass glow overflow-hidden">
        <div className="relative p-8">
          <div className="pointer-events-none absolute inset-0 bg-hero opacity-70 dark:opacity-40" />
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-3 py-1 text-xs font-semibold text-slate-700 dark:border-slate-800/80 dark:bg-slate-950/30 dark:text-slate-200">
              <span className="h-2 w-2 rounded-full bg-indigo-500" />
              Submit • UI-only Form
            </div>
            <div className="mt-4 text-4xl font-black tracking-tight text-slate-900 dark:text-white">
              Share your recipe.
              <span className="text-slate-700 dark:text-slate-300"> Preview it instantly.</span>
            </div>
            <p className="mt-3 text-sm text-slate-700 dark:text-slate-300">
              Designed for a strong UI/UX demo: clear hierarchy, good spacing,
              and accessible inputs (no backend required).
            </p>
          </div>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="card glass glow p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="text-xl font-black tracking-tight text-slate-900 dark:text-white">Recipe form</div>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                Fill out the details. This is a frontend-only demo to highlight
                layout, clarity, and interactions.
              </p>
            </div>
            {submitted ? <span className="chip bg-white">Submitted (demo)</span> : null}
          </div>

          <div className="mt-6 grid gap-4">
            <div className="grid gap-2">
              <label className="text-sm font-semibold">Recipe title</label>
              <input
                className="input focus-ring"
                value={state.title}
                onChange={(e) => setState({ ...state, title: e.target.value })}
                placeholder="e.g., Lemon Pepper Chicken"
              />
            </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid gap-2">
              <label className="text-sm font-semibold">Author</label>
              <input
                className="input focus-ring"
                value={state.author}
                onChange={(e) => setState({ ...state, author: e.target.value })}
                placeholder="Your name"
              />
            </div>
            <div className="grid gap-2">
              <label className="text-sm font-semibold">Difficulty</label>
              <select
                className="input focus-ring"
                value={state.difficulty}
                onChange={(e) =>
                  setState({ ...state, difficulty: e.target.value as Difficulty })
                }
              >
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid gap-2">
              <label className="text-sm font-semibold">Time (minutes)</label>
              <input
                className="input focus-ring"
                inputMode="numeric"
                value={state.minutes}
                onChange={(e) => setState({ ...state, minutes: e.target.value })}
              />
            </div>
            <div className="grid gap-2">
              <label className="text-sm font-semibold">Servings</label>
              <input
                className="input focus-ring"
                inputMode="numeric"
                value={state.servings}
                onChange={(e) => setState({ ...state, servings: e.target.value })}
              />
            </div>
          </div>

          <div className="grid gap-2">
            <label className="text-sm font-semibold">Tags (comma separated)</label>
            <input
              className="input focus-ring"
              value={state.tags}
              onChange={(e) => setState({ ...state, tags: e.target.value })}
              placeholder="Quick, Vegan, Dessert"
            />
          </div>

          <div className="grid gap-2">
            <label className="text-sm font-semibold">Short description</label>
            <textarea
              className="input min-h-[110px] focus-ring"
              value={state.description}
              onChange={(e) => setState({ ...state, description: e.target.value })}
              placeholder="What makes this recipe special?"
            />
          </div>

          <div className="grid gap-2">
            <label className="text-sm font-semibold">Ingredients (one per line)</label>
            <textarea
              className="input min-h-[140px] font-medium focus-ring"
              value={state.ingredients}
              onChange={(e) => setState({ ...state, ingredients: e.target.value })}
            />
          </div>

          <div className="grid gap-2">
            <label className="text-sm font-semibold">Steps (one per line)</label>
            <textarea
              className="input min-h-[160px] focus-ring"
              value={state.steps}
              onChange={(e) => setState({ ...state, steps: e.target.value })}
            />
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              type="button"
              className="btn-primary focus-ring disabled:cursor-not-allowed disabled:opacity-60"
              disabled={!canSubmit}
              onClick={onSubmit}
            >
              {saving ? 'Submitting…' : 'Submit recipe'}
            </button>
            <button
              type="button"
              className="btn-ghost focus-ring"
              onClick={() => {
                setState(initial)
                setSubmitted(false)
                setSaveError(null)
              }}
            >
              Reset
            </button>
            {!canSubmit ? (
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Tip: Add title, author, and a longer description.
              </span>
            ) : null}
          </div>

          {saveError ? (
            <div className="card glass glow p-4 text-sm text-slate-700 dark:text-slate-200">
              <div className="font-bold">Could not submit</div>
              <div className="mt-1 text-slate-600 dark:text-slate-300">{saveError}</div>
            </div>
          ) : null}
        </div>
        </section>

        <section className="card glass glow p-6">
          <div className="text-xl font-black tracking-tight text-slate-900 dark:text-white">Preview</div>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            Live preview updates as you type (great for UI/UX presentation).
          </p>

          <div className="mt-5 space-y-3">
          <div className="text-2xl font-black tracking-tight">
            {state.title.trim() || 'Your Recipe Title'}
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="chip">by {state.author.trim() || 'Author'}</span>
            <span className="chip">⏱ {state.minutes || '0'} min</span>
            <span className="chip">🍽 {state.servings || '0'} servings</span>
            <span className="chip">{state.difficulty}</span>
          </div>
          <p className="text-sm text-slate-700 dark:text-slate-200">
            {state.description.trim() ||
              'Write a short description to show here in the preview.'}
          </p>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="card overflow-hidden">
              <div className="bg-soft border-b border-slate-200 p-4">
                <div className="text-sm font-extrabold">Ingredients</div>
              </div>
              <ul className="p-4 list-disc space-y-1 pl-5 text-sm text-slate-700 dark:text-slate-200">
                {state.ingredients
                  .split('\n')
                  .map((s) => s.trim())
                  .filter(Boolean)
                  .slice(0, 6)
                  .map((line, idx) => (
                    <li key={`${line}-${idx}`}>{line}</li>
                  ))}
              </ul>
            </div>
            <div className="card overflow-hidden">
              <div className="bg-soft border-b border-slate-200 p-4">
                <div className="text-sm font-extrabold">Steps</div>
              </div>
              <ol className="p-4 list-decimal space-y-1 pl-5 text-sm text-slate-700 dark:text-slate-200">
                {state.steps
                  .split('\n')
                  .map((s) => s.trim())
                  .filter(Boolean)
                  .slice(0, 6)
                  .map((line, idx) => (
                    <li key={`${line}-${idx}`}>{line}</li>
                  ))}
              </ol>
            </div>
          </div>
          </div>
        </section>
      </div>
    </div>
  )
}
