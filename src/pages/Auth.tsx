export default function Auth() {
  return (
    <div className="space-y-6">
      <section className="card-soft glow overflow-hidden">
        <div className="relative p-8">
          <div className="pointer-events-none absolute inset-0 bg-beige" />
          <div className="pointer-events-none absolute inset-0 bg-warm opacity-60" />
          <div className="relative max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-orange-100/70 px-4 py-2 text-xs font-extrabold text-orange-900">
              Demo access
            </div>
            <div className="mt-4 section-title dark:text-white">Login / Signup</div>
            <p className="mt-2 muted dark:text-slate-300">
              UI-only screen for your UI/UX project. (No real authentication in demo mode.)
            </p>
          </div>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        <div className="card-soft glow p-6">
          <div className="text-sm font-extrabold text-slate-950 dark:text-white">Login</div>
          <div className="mt-4 grid gap-3">
            <input className="input focus-ring-warm" placeholder="Email" />
            <input className="input focus-ring-warm" placeholder="Password" type="password" />
            <button className="btn-primary btn-pill focus-ring-warm" type="button">Login</button>
          </div>
        </div>
        <div className="card-soft glow p-6">
          <div className="text-sm font-extrabold text-slate-950 dark:text-white">Signup</div>
          <div className="mt-4 grid gap-3">
            <input className="input focus-ring-warm" placeholder="Name" />
            <input className="input focus-ring-warm" placeholder="Email" />
            <input className="input focus-ring-warm" placeholder="Password" type="password" />
            <button className="btn-primary btn-pill focus-ring-warm" type="button">Create account</button>
          </div>
        </div>
      </section>
    </div>
  )
}
