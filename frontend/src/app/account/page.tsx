'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Heart, Package, MapPin, User as UserIcon } from 'lucide-react';
import { api } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';

const STATUS_STYLES: Record<string, string> = {
  PENDING: 'bg-saffron/20 text-saffron-dark',
  CONFIRMED: 'bg-sage/20 text-sage',
  SHIPPED: 'bg-sage/20 text-sage',
  DELIVERED: 'bg-forest text-ivory',
  CANCELLED: 'bg-berbere/10 text-berbere',
};

const PAYMENT_STYLES: Record<string, string> = {
  PENDING: 'bg-saffron/20 text-saffron-dark',
  PAID: 'bg-forest text-ivory',
  FAILED: 'bg-berbere/10 text-berbere',
  REFUNDED: 'bg-sage/20 text-sage',
};

export default function AccountPage() {
  const { user, loading: authLoading } = useAuth();
  const [profile, setProfile] = useState({ fullName: '', phone: '', address: '' });
  const [orders, setOrders] = useState<any[]>([]);
  const [wishlist, setWishlist] = useState<any[]>([]);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [tab, setTab] = useState<'profile' | 'orders' | 'favorites'>('profile');

  useEffect(() => {
    if (!user) return;
    api.get('/users/me').then((u) => setProfile({ fullName: u.fullName || '', phone: u.phone || '', address: u.address || '' }));
    api.get('/orders/me').then(setOrders);
    api.get('/wishlist').then(setWishlist);
  }, [user]);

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

  if (!authLoading && !user) {
    return (
      <div className="max-w-lg mx-auto px-6 py-24 text-center">
        <h1 className="font-display text-3xl mb-4">Sign in to view your account</h1>
        <Link href="/login" className="bg-forest text-ivory px-6 py-3 rounded-full font-semibold hover:bg-saffron hover:text-ink transition-colors">
          Sign in
        </Link>
      </div>
    );
  }

  const tabs = [
    { id: 'profile', label: 'Profile & address', icon: UserIcon },
    { id: 'orders', label: 'Orders', icon: Package },
    { id: 'favorites', label: 'Favorites', icon: Heart },
  ] as const;

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="font-display text-4xl mb-8">My account</h1>

      <div className="flex gap-2 mb-8 border-b border-[var(--border)]">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 -mb-px transition-colors ${
              tab === id ? 'border-saffron text-saffron' : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text)]'
            }`}
          >
            <Icon size={16} /> {label}
          </button>
        ))}
      </div>

      {tab === 'profile' && (
        <form onSubmit={handleSave} className="card-surface rounded-2xl p-6 max-w-md space-y-4">
          <div>
            <label className="block text-sm font-semibold mb-1">Full name</label>
            <input value={profile.fullName} onChange={(e) => setProfile({ ...profile, fullName: e.target.value })} className="w-full rounded-lg border border-[var(--border)] bg-transparent px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1">Phone</label>
            <input value={profile.phone} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} className="w-full rounded-lg border border-[var(--border)] bg-transparent px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1 flex items-center gap-1"><MapPin size={14} /> Delivery address</label>
            <textarea value={profile.address} onChange={(e) => setProfile({ ...profile, address: e.target.value })} rows={3} className="w-full rounded-lg border border-[var(--border)] bg-transparent px-3 py-2 text-sm" />
          </div>
          {saved && <p className="text-sage text-sm">Saved!</p>}
          <button disabled={saving} type="submit" className="bg-forest text-ivory px-6 py-2.5 rounded-full font-semibold hover:bg-saffron hover:text-ink transition-colors disabled:opacity-60">
            {saving ? 'Saving…' : 'Save changes'}
          </button>
        </form>
      )}

      {tab === 'orders' && (
        <div className="space-y-4">
          {orders.length === 0 && <p className="text-sage">No orders yet.</p>}
          {orders.map((o) => (
            <div key={o.id} className="card-surface rounded-2xl p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="font-mono text-sm">#{o.id.slice(0, 8)}</span>
                <div className="flex gap-2">
                  <span className={`text-xs px-2 py-1 rounded-full ${PAYMENT_STYLES[o.payment?.status] || ''}`}>
                    Payment: {o.payment?.status}
                  </span>
                  <span className={`text-xs px-2 py-1 rounded-full ${STATUS_STYLES[o.status] || ''}`}>
                    Delivery: {o.status}
                  </span>
                </div>
              </div>
              <ul className="text-sm text-[var(--text-muted)] space-y-1 mb-2">
                {o.items.map((i: any) => (
                  <li key={i.id}>{i.quantity}× {i.product?.name}</li>
                ))}
              </ul>
              <p className="font-mono text-sm font-semibold">{Number(o.totalAmount).toFixed(2)} ETB</p>
            </div>
          ))}
        </div>
      )}

      {tab === 'favorites' && (
        <div>
          {wishlist.length === 0 ? (
            <p className="text-sage">You haven't favorited anything yet.</p>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {wishlist.map((w) => (
                <Link key={w.productId} href={`/product/${w.product.slug}`} className="card-surface rounded-xl overflow-hidden">
                  <div className="relative aspect-square bg-ivory">
                    {w.product.images?.[0] && <Image src={w.product.images[0]} alt={w.product.name} fill className="object-cover" />}
                  </div>
                  <div className="p-2">
                    <p className="text-sm font-medium truncate">{w.product.name}</p>
                    <p className="font-mono text-xs text-sage">{Number(w.product.price).toFixed(2)} ETB</p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
