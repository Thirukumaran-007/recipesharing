import { Link, useSearchParams } from 'react-router-dom'

const categories = [
  { name: 'Veg', desc: 'Fresh & wholesome meals', count: 42, icon: '🥗' },
  { name: 'Non‑Veg', desc: 'Chicken, meat & seafood', count: 78, icon: '🍗' },
  { name: 'Desserts', desc: 'Cakes, parfaits & sweets', count: 35, icon: '🍰' },
  { name: 'Quick Meals', desc: 'Fast recipes under 30 minutes', count: 56, icon: '⚡' },
] as const

export default function Categories() {
  const [params] = useSearchParams()
  const active = params.get('c')

  return (
    <div className="space-y-6">
      <section className="card-soft glow p-6">
        <div className="section-title dark:text-white">Categories</div>
        <p className="mt-2 muted dark:text-slate-300">Browse recipe collections.</p>
        {active ? (
          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-900 dark:border-slate-800/70 dark:bg-slate-950/25 dark:text-slate-200">
            Viewing: {active}
          </div>
        ) : null}
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {categories.map((c) => (
          <Link
            key={c.name}
            to={`/categories?c=${encodeURIComponent(c.name)}`}
            className="card-soft glow lift p-6 text-center focus-ring-warm"
          >
            <div className="text-2xl">{c.icon}</div>
            <div className="mt-2 text-base font-extrabold tracking-tight text-slate-950 dark:text-white">{c.name}</div>
            <div className="mt-1 text-xs text-slate-600 dark:text-slate-300">{c.count} recipes</div>
          </Link>
        ))}
      </section>
    </div>
  )
}
