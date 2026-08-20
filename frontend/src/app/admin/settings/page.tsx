'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import { api } from '@/lib/api';

export default function AdminSettingsPage() {
  const { user } = useAuth();
  const { theme, toggle } = useTheme();
  const [profile, setProfile] = useState({ fullName: '', phone: '' });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    api.get('/users/me').then((u) => setProfile({ fullName: u.fullName || '', phone: u.phone || '' }));
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSaved(false);
    try {
      await api.patch('/users/me', profile);
      setSaved(true);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-xl">
      <h1 className="font-display text-3xl mb-6">Settings</h1>

      <div className="card-surface rounded-2xl p-6 mb-6">
        <h2 className="font-display text-lg mb-1">Admin account</h2>
        <p className="text-sm text-sage mb-4">{user?.email}</p>
        <form onSubmit={handleSave} className="space-y-3">
          <div>
            <label className="block text-sm font-semibold mb-1">Full name</label>
            <input value={profile.fullName} onChange={(e) => setProfile({ ...profile, fullName: e.target.value })} className="w-full rounded-lg border border-[var(--border)] bg-transparent px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1">Phone</label>
            <input value={profile.phone} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} className="w-full rounded-lg border border-[var(--border)] bg-transparent px-3 py-2 text-sm" />
          </div>
          {saved && <p className="text-sage text-sm">Saved!</p>}
          <button disabled={saving} type="submit" className="bg-forest text-ivory px-6 py-2.5 rounded-full font-semibold hover:bg-saffron hover:text-ink transition-colors disabled:opacity-60">
            {saving ? 'Saving…' : 'Save changes'}
          </button>
        </form>
      </div>

      <div className="card-surface rounded-2xl p-6">
        <h2 className="font-display text-lg mb-4">Appearance</h2>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium">Dashboard theme</p>
            <p className="text-xs text-sage">Currently: {theme === 'dark' ? 'Dark' : 'Light'}</p>
          </div>
          <button onClick={toggle} className="bg-forest text-ivory px-4 py-2 rounded-full text-sm font-semibold hover:bg-saffron hover:text-ink transition-colors">
            Switch to {theme === 'dark' ? 'light' : 'dark'}
          </button>
        </div>
      </div>
    </div>
  );
}
