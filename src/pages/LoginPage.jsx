import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Activity, Cloud, ShieldCheck, Sparkles, VideoIcon } from 'lucide-react';
import { Button } from '../components/ui/Button.jsx';
import { Field, Input } from '../components/ui/Field.jsx';
import { useAuthStore } from '../store/authStore.js';

const trustSignals = [
  { label: 'Instant capture', value: 'Screen + audio' },
  { label: 'Cloud storage', value: 'Signed uploads' },
  { label: 'Access control', value: 'JWT sessions' }
];

const capabilityNotes = [
  {
    icon: Activity,
    title: 'Capture with context',
    description: 'Launch recordings quickly, review them locally, then move only the clips worth keeping.'
  },
  {
    icon: Cloud,
    title: 'Store cleanly',
    description: 'Video assets land in Cloudinary while metadata stays organized in your workspace library.'
  },
  {
    icon: ShieldCheck,
    title: 'Stay in control',
    description: 'Private-by-default sharing and account-scoped storage keep the dashboard operational.'
  }
];

export function LoginPage() {
  const navigate = useNavigate();
  const { login, isLoading, error } = useAuthStore();
  const [form, setForm] = useState({ email: '', password: '' });

  async function handleSubmit(event) {
    event.preventDefault();
    await login(form.email, form.password);
    navigate('/dashboard');
  }

  return (
    <AuthFrame title="Sign in" subtitle="Access your recordings, usage metrics, and workspace controls.">
      <form className="grid gap-4" onSubmit={handleSubmit}>
        <Field label="Email">
          <Input type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} required />
        </Field>
        <Field label="Password">
          <Input type="password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} required />
        </Field>
        {error ? <p className="rounded-md border border-rose-400/20 bg-rose-500/10 px-3 py-2 text-sm font-medium text-rose-200">{error}</p> : null}
        <Button type="submit" disabled={isLoading} className="mt-1 min-h-11">
          {isLoading ? 'Signing in...' : 'Enter workspace'}
        </Button>
        <p className="text-sm text-slate-400">
          No account? <Link className="font-semibold text-cyan-300 hover:text-cyan-200" to="/register">Create one</Link>
        </p>
      </form>
    </AuthFrame>
  );
}

export function AuthFrame({ title, subtitle, children }) {
  return (
    <main className="relative min-h-screen overflow-hidden px-4 py-8">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.16),transparent_28%),radial-gradient(circle_at_78%_22%,rgba(250,204,21,0.14),transparent_16%)]" />
      <section className="relative mx-auto grid min-h-[calc(100vh-4rem)] w-full max-w-6xl items-stretch gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="relative overflow-hidden rounded-lg border border-white/10 bg-slate-950/70 p-6 shadow-[0_30px_80px_rgba(2,6,23,0.45)] backdrop-blur xl:p-8">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/80 to-transparent" />
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="grid size-12 place-items-center rounded-md bg-cyan-300 text-slate-950 shadow-[0_12px_30px_rgba(34,211,238,0.25)]">
                <VideoIcon size={24} />
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-200/80">Screen Recorder</p>
                <p className="text-sm text-slate-400">Operational capture workspace</p>
              </div>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-200">
              <span className="size-2 rounded-full bg-emerald-300" />
              Live session ready
            </div>
          </div>

          <div className="mt-12 max-w-xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-slate-300">
              <Sparkles size={14} />
              Capture operations
            </div>
            <h1 className="text-4xl font-semibold leading-tight text-white md:text-5xl">
              Review recordings with the same discipline you use to create them.
            </h1>
            <p className="mt-4 max-w-lg text-base leading-7 text-slate-300">
              One place to record, upload, monitor storage, and keep screen-share assets organized without losing context.
            </p>
          </div>

          <div className="mt-10 grid gap-3 sm:grid-cols-3">
            {trustSignals.map((signal) => (
              <div key={signal.label} className="rounded-md border border-white/10 bg-white/5 p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">{signal.label}</p>
                <p className="mt-2 text-sm font-semibold text-slate-100">{signal.value}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 grid gap-4">
            {capabilityNotes.map((note) => (
              <div key={note.title} className="grid gap-3 rounded-md border border-white/8 bg-slate-900/70 p-4 sm:grid-cols-[auto_1fr] sm:items-start">
                <div className="grid size-10 place-items-center rounded-md bg-white/8 text-cyan-200">
                  <note.icon size={18} />
                </div>
                <div>
                  <p className="font-semibold text-white">{note.title}</p>
                  <p className="mt-1 text-sm leading-6 text-slate-400">{note.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center">
          <section className="w-full rounded-lg border border-white/10 bg-slate-950/82 p-6 shadow-[0_24px_70px_rgba(2,6,23,0.4)] backdrop-blur xl:p-8">
            <div className="mb-6 flex items-center justify-between gap-4">
              <div>
                <h2 className="text-3xl font-semibold text-white">{title}</h2>
                <p className="mt-2 max-w-sm text-sm leading-6 text-slate-400">{subtitle}</p>
              </div>
              <div className="hidden rounded-md border border-white/10 bg-white/5 px-3 py-2 text-right md:block">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">Session mode</p>
                <p className="mt-1 text-sm font-semibold text-slate-100">Private workspace</p>
              </div>
            </div>
            {children}
          </section>
        </div>
      </section>
    </main>
  );
}
