const levels = [
  {
    name: "Première",
    detail: "Consolide tes bases et découvre de nouvelles méthodes.",
    topics: ["Fonctions", "Dérivation", "Suites", "Probabilités"],
    tone: "from-blue-50 to-white",
  },
  {
    name: "Terminale",
    detail: "Approfondis les notions et prépare tes épreuves.",
    topics: ["Limites", "Primitives", "Intégrales", "Combinatoire"],
    tone: "from-indigo-50 to-white",
  },
];

function BookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-5 w-5">
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5v-16Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M4 18.5A2.5 2.5 0 0 1 6.5 16H20M8 7h8M8 10h6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-10 border-b border-slate-200/80 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
          <a href="/" className="flex items-center gap-2.5" aria-label="ThinkWork, accueil">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-600 text-white shadow-sm">
              <BookIcon />
            </span>
            <span className="text-lg font-bold tracking-tight">ThinkWork</span>
          </a>
          <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">MVP · Maths</span>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 pb-16 pt-10 sm:px-6 sm:pt-16">
        <section className="max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-brand-600">Apprendre · S'entraîner · Progresser</p>
          <h1 className="text-3xl font-bold leading-tight tracking-tight text-brand-950 sm:text-5xl">
            Les maths, à ton rythme.
          </h1>
          <p className="mt-4 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
            Retrouve tes cours et entraîne-toi avec des exercices et des quiz adaptés à ton niveau.
          </p>
        </section>

        <section className="mt-10 sm:mt-14" aria-labelledby="levels-title">
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <h2 id="levels-title" className="text-xl font-bold tracking-tight sm:text-2xl">Choisis ton niveau</h2>
              <p className="mt-1 text-sm text-slate-500">Sélectionne ta classe pour commencer.</p>
            </div>
            <span className="hidden rounded-full border border-slate-200 bg-white px-3 py-1 text-xs text-slate-500 sm:inline-flex">2 niveaux</span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {levels.map((level) => (
              <article key={level.name} className={`rounded-2xl border border-slate-200 bg-gradient-to-br ${level.tone} p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:p-6`}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-brand-700">Mathématiques</p>
                    <h3 className="mt-1 text-2xl font-bold text-brand-950">{level.name}</h3>
                  </div>
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-white text-brand-600 shadow-sm"><BookIcon /></span>
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-600">{level.detail}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {level.topics.map((topic) => (
                    <span key={topic} className="rounded-full border border-brand-100 bg-white/80 px-3 py-1 text-xs font-medium text-slate-600">{topic}</span>
                  ))}
                </div>
                <button type="button" disabled className="mt-6 flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-brand-600 px-4 text-sm font-semibold text-white opacity-70">
                  Bientôt disponible <span aria-hidden="true">→</span>
                </button>
              </article>
            ))}
          </div>
        </section>

        <p className="mt-10 text-center text-xs text-slate-400">ThinkWork · Une étape à la fois.</p>
      </main>
    </div>
  );
}

export default App;