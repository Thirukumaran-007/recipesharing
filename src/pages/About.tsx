export default function About() {
  return (
    <div className="space-y-6">
      <section className="card-soft glow overflow-hidden">
        <div className="relative p-8">
          <div className="pointer-events-none absolute inset-0 bg-beige" />
          <div className="pointer-events-none absolute inset-0 bg-warm opacity-70" />
          <div className="relative max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-orange-100/70 px-4 py-2 text-xs font-extrabold text-orange-900">
              About
            </div>
            <div className="mt-4 text-4xl font-black tracking-tight text-slate-950 dark:text-white">
              Designed for clarity.
              <span className="text-orange-700 dark:text-orange-300"> Built for sharing.</span>
            </div>
            <p className="mt-3 muted dark:text-slate-300">
              RecipeShare is a UI/UX-focused recipe sharing platform demo. Recipes are loaded from a simple backend API,
              while social features (likes/comments) are presented as realistic UI.
            </p>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <div className="card-soft glow p-6">
          <div className="text-sm font-extrabold text-slate-950 dark:text-white">Information Architecture</div>
          <p className="mt-2 muted dark:text-slate-300">
            Home → listing → detail → upload, with consistent navigation and search.
          </p>
        </div>
        <div className="card-soft glow p-6">
          <div className="text-sm font-extrabold text-slate-950 dark:text-white">Accessible Inputs</div>
          <p className="mt-2 muted dark:text-slate-300">
            Clear labels, contrast, focus rings, and responsive layout across pages.
          </p>
        </div>
        <div className="card-soft glow p-6">
          <div className="text-sm font-extrabold text-slate-950 dark:text-white">Visual Consistency</div>
          <p className="mt-2 muted dark:text-slate-300">
            Warm beige palette, soft shadows, pill controls, and hover lift.
          </p>
        </div>
      </section>

      <section className="card-soft glow overflow-hidden">
        <div className="bg-orange-50 border-b border-orange-200 p-6 dark:bg-slate-900/60 dark:border-slate-800/70">
          <div className="text-sm font-extrabold text-slate-950 dark:text-white">Public deployment</div>
          <p className="mt-2 muted dark:text-slate-300">
            Frontend is a static build; backend is a small API service.
          </p>
        </div>
        <div className="p-6 text-sm text-slate-700 dark:text-slate-200">
          Frontend: <span className="chip">Vercel</span>, <span className="chip">Netlify</span>, or <span className="chip">GitHub Pages</span>
          <span className="text-slate-400"> • </span>
          Backend: <span className="chip">Render</span> / <span className="chip">Railway</span>
        </div>
      </section>
    </div>
  )
}
