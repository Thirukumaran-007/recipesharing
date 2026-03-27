import type { Recipe } from '../types'

type Props = {
  recipe: Recipe
  onBack: () => void
}

export default function RecipeDetail({ recipe, onBack }: Props) {
  return (
    <article className="card glow overflow-hidden">
      <div className="relative border-b border-slate-200">
        <div className="absolute inset-0 bg-hero" />
        {recipe.image ? (
          <img
            src={recipe.image}
            alt={recipe.title}
            className="h-64 w-full object-cover"
            loading="lazy"
            onError={(e) => {
              const img = e.currentTarget
              img.style.display = 'none'
            }}
          />
        ) : (
          <div className="h-64 w-full" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/25 to-transparent" />

        <div className="relative p-6">
          <button type="button" className="btn-ghost focus-ring-dark" onClick={onBack}>
            ← Back
          </button>
          <div className="mt-5 flex flex-col gap-3">
            <div className="text-3xl font-black tracking-tight text-white">
              {recipe.title}
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="chip border-white/20 bg-white/10 text-white">
                by {recipe.author}
              </span>
              <span className="chip border-white/20 bg-white/10 text-white">
                ⏱ {recipe.minutes} min
              </span>
              <span className="chip border-white/20 bg-white/10 text-white">
                🍽 {recipe.servings} servings
              </span>
              <span className="chip border-white/20 bg-white/10 text-white">
                {recipe.difficulty}
              </span>
            </div>
            <p className="max-w-3xl text-sm text-white/85">
              {recipe.description}
            </p>
          </div>
        </div>
      </div>

      <div className="grid gap-6 p-6 md:grid-cols-2">
        <section className="card glass glow overflow-hidden">
          <div className="bg-soft border-b border-slate-200 p-5 dark:border-slate-800/70">
            <div className="text-sm font-extrabold text-slate-900 dark:text-white">Ingredients</div>
            <div className="mt-1 text-xs text-slate-600 dark:text-slate-300">Everything you’ll need</div>
          </div>
          <ul className="p-5 list-disc space-y-2 pl-5 text-sm text-slate-700 dark:text-slate-200">
            {recipe.ingredients.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="card glass glow overflow-hidden">
          <div className="bg-soft border-b border-slate-200 p-5 dark:border-slate-800/70">
            <div className="text-sm font-extrabold text-slate-900 dark:text-white">Steps</div>
            <div className="mt-1 text-xs text-slate-600 dark:text-slate-300">Follow along in order</div>
          </div>
          <ol className="p-5 list-decimal space-y-2 pl-5 text-sm text-slate-700 dark:text-slate-200">
            {recipe.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>
      </div>
    </article>
  )
}
