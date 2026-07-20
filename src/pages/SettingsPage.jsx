import { useState } from 'react';
import { Button } from '../components/ui/Button.jsx';
import { Field, Input, Select } from '../components/ui/Field.jsx';
import { useAuthStore } from '../store/authStore.js';
import { useToastStore } from '../store/toastStore.js';

export function SettingsPage() {
  const { user } = useAuthStore();
  const pushToast = useToastStore((state) => state.push);
  const [form, setForm] = useState({
    username: user?.username || '',
    email: user?.email || '',
    defaultPrivacy: user?.defaultPrivacy || 'private'
  });

  function handleSubmit(event) {
    event.preventDefault();
    pushToast('Settings screen is ready. Profile update endpoint can be extended next.', 'info');
  }

  return (
    <div className="grid gap-6">
      <div>
        <h1 className="text-3xl font-bold text-white">Settings</h1>
        <p className="mt-1 text-slate-400">Account, privacy, and storage defaults.</p>
      </div>
      <form className="grid max-w-2xl gap-5 rounded-md border border-slate-200 bg-white p-5 shadow-sm" onSubmit={handleSubmit}>
        <Field label="Username">
          <Input value={form.username} onChange={(event) => setForm({ ...form, username: event.target.value })} />
        </Field>
        <Field label="Email">
          <Input value={form.email} disabled />
        </Field>
        <Field label="Default video privacy">
          <Select value={form.defaultPrivacy} onChange={(event) => setForm({ ...form, defaultPrivacy: event.target.value })}>
            <option value="private">Private</option>
            <option value="public">Public</option>
          </Select>
        </Field>
        <Button type="submit">Save settings</Button>
      </form>
    </div>
  );
}
