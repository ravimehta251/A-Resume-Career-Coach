import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiCheckCircle, FiFileText, FiMessageSquare, FiBriefcase, FiMap, FiZap } from 'react-icons/fi';

const features = [
  { icon: FiFileText, title: 'Resume Intelligence', color: 'text-emerald-400 bg-emerald-400/10', description: 'Upload your PDF and get a real ATS score, formatting feedback, and skill gap analysis.' },
  { icon: FiBriefcase, title: 'Interview Prep', color: 'text-cyan-400 bg-cyan-400/10', description: 'Generate role-specific mock interviews and receive scored AI evaluation on each answer.' },
  { icon: FiMap, title: 'Skill Roadmaps', color: 'text-violet-400 bg-violet-400/10', description: 'Get a 4, 8, or 12-week plan with projects, resources, and daily goals for your target role.' },
  { icon: FiMessageSquare, title: 'Career Coach', color: 'text-amber-400 bg-amber-400/10', description: 'Ask anything — resume advice, salary negotiation, project ideas, or interview strategy.' }
];

const testimonials = [
  { name: 'Aarav S.', role: 'CS Student', text: 'The ATS analysis helped me understand exactly why I was getting rejected. Landed 3 interviews after fixing my resume.' },
  { name: 'Priya M.', role: 'Backend Developer', text: 'Mock interview feedback was more precise than anything I got from YouTube. Helped me explain system design way better.' },
  { name: 'Kabir R.', role: 'Fresher', text: 'The roadmap feature removed all the confusion about what to learn next. Clear, weekly, and actionable.' }
];

export const LandingPage = () => {
  return (
    <div className="min-h-screen bg-[#0a0f1e] text-slate-100">
      {/* Background */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(52,211,153,0.07),transparent)]" />
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.8) 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
      </div>

      {/* Nav */}
      <header className="sticky top-0 z-30 border-b border-slate-800/60 bg-[#0a0f1e]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-cyan-500">
              <FiZap className="text-white text-sm" />
            </div>
            <span className="text-sm font-semibold text-white">Career OS</span>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/login" className="text-sm font-medium text-slate-400 transition hover:text-white">
              Sign in
            </Link>
            <Link to="/register" className="btn-primary py-2 text-xs">
              Get started free
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Hero */}
        <section className="py-20 text-center md:py-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/5 px-4 py-1.5 text-xs font-medium text-emerald-300">
              <FiZap size={11} /> Powered by Mistral AI
            </div>
            <h1 className="mx-auto max-w-3xl text-4xl font-black tracking-tight text-white md:text-6xl lg:text-7xl">
              Land your next role{' '}
              <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-violet-400 bg-clip-text text-transparent">
                faster
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-400 md:text-lg">
              AI-powered resume analysis, mock interviews, skill roadmaps, and a personal career coach — all in one place.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link to="/register" className="btn-primary px-6 py-3 text-sm">
                Start for free <FiArrowRight size={14} />
              </Link>
              <Link to="/login" className="btn-secondary px-6 py-3 text-sm">
                Sign in to dashboard
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-5 text-xs text-slate-500">
              {['No credit card', 'Mistral AI', 'Docker ready', 'Role-based access'].map((t) => (
                <span key={t} className="flex items-center gap-1.5">
                  <FiCheckCircle className="text-emerald-400" size={12} /> {t}
                </span>
              ))}
            </div>
          </motion.div>
        </section>

        {/* ATS preview */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mb-20"
        >
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 shadow-2xl shadow-black/40 backdrop-blur-sm">
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="sm:col-span-2 rounded-xl border border-slate-800 bg-slate-950/60 p-5">
                <div className="flex items-center justify-between text-xs text-slate-500 mb-3">
                  <span>ATS Score — Frontend Developer</span>
                  <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-emerald-300 font-medium">Excellent</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-4xl font-black text-white">87</span>
                  <div className="flex-1">
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
                      <div className="h-full w-[87%] rounded-full bg-gradient-to-r from-emerald-500 to-cyan-400" />
                    </div>
                    <p className="mt-1.5 text-xs text-slate-500">Strong keyword match for target role</p>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-1">
                {[
                  { label: 'Interview score', value: '8.4/10' },
                  { label: 'Roadmap weeks', value: '8 wks' }
                ].map((s) => (
                  <div key={s.label} className="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
                    <p className="text-xs text-slate-500">{s.label}</p>
                    <p className="mt-1.5 text-xl font-bold text-white">{s.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.section>

        {/* Features */}
        <section className="mb-20">
          <div className="mb-10 text-center">
            <h2 className="text-2xl font-bold text-white md:text-3xl">Everything you need to grow</h2>
            <p className="mt-2 text-sm text-slate-500">Four powerful tools, one clean interface.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 + i * 0.05 }}
                className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 transition hover:border-slate-700"
              >
                <div className={`mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl ${f.color}`}>
                  <f.icon size={18} />
                </div>
                <h3 className="text-sm font-semibold text-white">{f.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-500">{f.description}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Testimonials */}
        <section className="mb-20">
          <div className="mb-8 text-center">
            <h2 className="text-2xl font-bold text-white">What users say</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.2 + i * 0.05 }}
                className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5"
              >
                <p className="text-sm leading-relaxed text-slate-400">"{t.text}"</p>
                <div className="mt-4 flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-cyan-500 text-xs font-bold text-white">
                    {t.name[0]}
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white">{t.name}</p>
                    <p className="text-[11px] text-slate-500">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="mb-20">
          <div className="rounded-2xl border border-emerald-500/20 bg-gradient-to-br from-emerald-500/5 to-cyan-500/5 p-10 text-center">
            <h2 className="text-2xl font-bold text-white md:text-3xl">Ready to level up?</h2>
            <p className="mt-3 text-sm text-slate-400">Create your free account and get your first resume analyzed in minutes.</p>
            <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <Link to="/register" className="btn-primary px-8 py-3 text-sm">
                Get started free <FiArrowRight size={14} />
              </Link>
              <Link to="/login" className="btn-secondary px-8 py-3 text-sm">
                Sign in
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-800 py-8 text-center text-xs text-slate-600">
        <p>AI Resume & Career Coach — Built with React, Express, MongoDB & Mistral AI</p>
        <p className="mt-1">
          <Link to="/register" className="text-emerald-500 hover:text-emerald-400 transition">Create account</Link>
          {' · '}
          <Link to="/login" className="text-emerald-500 hover:text-emerald-400 transition">Sign in</Link>
        </p>
      </footer>
    </div>
  );
};
