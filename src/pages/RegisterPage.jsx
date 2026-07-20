import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { AuthFrame } from './LoginPage.jsx';
import { Button } from '../components/ui/Button.jsx';
import { Field, Input } from '../components/ui/Field.jsx';
import { useAuthStore } from '../store/authStore.js';

export function RegisterPage() {
  const navigate = useNavigate();
  const { register, isLoading, error } = useAuthStore();
  const [form, setForm] = useState({ username: '', email: '', password: '' });

  async function handleSubmit(event) {
    event.preventDefault();
    await register(form);
    navigate('/dashboard');
  }

  return (
    <AuthFrame title="Create account" subtitle="Start saving and managing screen recordings.">
      <form className="grid gap-4" onSubmit={handleSubmit}>
        <Field label="Username">
          <Input value={form.username} onChange={(event) => setForm({ ...form, username: event.target.value })} minLength={3} required />
        </Field>
        <Field label="Email">
          <Input type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} required />
        </Field>
        <Field label="Password">
          <Input type="password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} minLength={8} required />
        </Field>
        {error ? <p className="rounded-md border border-rose-400/20 bg-rose-500/10 px-3 py-2 text-sm font-medium text-rose-200">{error}</p> : null}
        <Button type="submit" disabled={isLoading} className="mt-1 min-h-11">{isLoading ? 'Creating...' : 'Create account'}</Button>
        <p className="text-sm text-slate-400">
          Already registered? <Link className="font-semibold text-cyan-300 hover:text-cyan-200" to="/login">Sign in</Link>
        </p>
      </form>
    </AuthFrame>
  );
}
