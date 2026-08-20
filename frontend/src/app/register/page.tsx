'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';

export default function RegisterPage() {
  const { register } = useAuth();
  const router = useRouter();
  const [form, setForm] = useState({ fullName: '', email: '', phone: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      await register(form);
      router.push('/');
    } catch (err: any) {
      setError(err.message || 'Could not create account');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-6 py-20">
      <h1 className="font-display text-3xl mb-2">Create your account</h1>
      <p className="text-[var(--text-muted)] mb-8">Sign up to save favorites and place orders.</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input required placeholder="Full name" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} className="w-full rounded-lg border border-[var(--border)] bg-transparent px-4 py-3" />
        <input required type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full rounded-lg border border-[var(--border)] bg-transparent px-4 py-3" />
        <input placeholder="Phone (optional)" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full rounded-lg border border-[var(--border)] bg-transparent px-4 py-3" />
        <input required type="password" placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="w-full rounded-lg border border-[var(--border)] bg-transparent px-4 py-3" />
        {error && <p className="text-berbere text-sm">{error}</p>}
        <button disabled={busy} type="submit" className="w-full bg-forest text-ivory py-3 rounded-full font-semibold hover:bg-saffron hover:text-ink transition-colors disabled:opacity-60">
          {busy ? 'Creating account…' : 'Create account'}
        </button>
      </form>

      <p className="mt-6 text-sm text-[var(--text-muted)]">
        Already have an account? <Link href="/login" className="text-saffron font-semibold">Sign in</Link>
      </p>
    </div>
  );
}
