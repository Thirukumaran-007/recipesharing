import type { Recipe } from '../types'

type Props = {
  recipe: Recipe
  onOpen: (id: string) => void
}

export default function RecipeCard({ recipe, onOpen }: Props) {
  return (
    <button
      type="button"
      onClick={() => onOpen(recipe.id)}
      className="card glow group w-full overflow-hidden text-left transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md dark:hover:shadow-[0_0_0_1px_rgba(148,163,184,0.18),0_18px_60px_-24px_rgba(99,102,241,0.55)] focus-ring-dark"
    >
      <div className="relative aspect-[16/9] w-full bg-soft">
        <div className="absolute inset-0 bg-hero" />
        {recipe.image ? (
          <img
            src={recipe.image}
            alt={recipe.title}
            loading="lazy"
            onError={(e) => {
              const img = e.currentTarget
              img.style.display = 'none'
            }}
            className="relative h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
          />
        ) : null}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/20 to-transparent" />
        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-3">
          <div className="min-w-0">
            <div className="truncate text-base font-black tracking-tight text-white">
              {recipe.title}
            </div>
            <div className="mt-0.5 truncate text-xs text-white/80">
              by <span className="font-semibold text-white">{recipe.author}</span>
            </div>
          </div>
          <div className="chip border-white/20 bg-white/10 text-white">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            {recipe.difficulty}
          </div>
        </div>
      </div>

      <div className="glass p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="text-sm font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
            Highlights
          </div>
          <div className="hidden text-xs font-semibold text-slate-500 dark:text-slate-400 sm:block">
            Open →
          </div>
        </div>

        <p className="mt-3 line-clamp-2 text-sm text-slate-600 dark:text-slate-300">
          {recipe.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          <span className="chip">⏱ {recipe.minutes} min</span>
          <span className="chip">🍽 {recipe.servings} servings</span>
          {recipe.tags.slice(0, 2).map((tag) => (
            <span key={tag} className="chip">
              #{tag}
            </span>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            Tap to view details
          </span>
          <span className="text-sm font-bold text-slate-900 dark:text-white transition group-hover:translate-x-0.5">
            View →
          </span>
        </div>
      </div>
    </button>
  )
}
