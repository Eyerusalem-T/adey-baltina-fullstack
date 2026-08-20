'use client';

import { useEffect, useState } from 'react';
import { Plus, Trash2, X } from 'lucide-react';
import { api } from '@/lib/api';

export default function AdminAdsPage() {
  const [ads, setAds] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: '', imageUrl: '', linkUrl: '', position: 0 });

  const load = () => {
    api.get("/ads").then(setAds);
  };
  useEffect(() => {
    load();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.post('/ads', form);
    setForm({ title: '', imageUrl: '', linkUrl: '', position: 0 });
    setShowForm(false);
    load();
  };

  const toggleActive = async (ad: any) => {
    await api.patch(`/ads/${ad.id}`, { isActive: !ad.isActive });
    load();
  };

  const remove = async (id: string) => {
    if (!confirm('Delete this ad banner?')) return;
    await api.delete(`/ads/${id}`);
    load();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-3xl">Homepage ads</h1>
        <button onClick={() => setShowForm(true)} className="flex items-center gap-2 bg-forest text-ivory px-4 py-2 rounded-full text-sm font-semibold hover:bg-saffron hover:text-ink transition-colors">
          <Plus size={16} /> Add banner
        </button>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {ads.map((ad) => (
          <div key={ad.id} className="card-surface rounded-2xl overflow-hidden">
            <div className="relative aspect-[3/1] bg-ivory">
              {ad.imageUrl && <img src={ad.imageUrl} alt={ad.title} className="w-full h-full object-cover" />}
            </div>
            <div className="p-4 flex items-center justify-between">
              <div>
                <p className="font-semibold">{ad.title}</p>
                <p className="text-xs text-sage">{ad.isActive ? 'Active' : 'Hidden'} · position {ad.position}</p>
              </div>
              <div className="flex items-center gap-3">
                <button onClick={() => toggleActive(ad)} className="text-xs text-saffron hover:underline">
                  {ad.isActive ? 'Hide' : 'Show'}
                </button>
                <button onClick={() => remove(ad.id)} className="text-berbere"><Trash2 size={16} /></button>
              </div>
            </div>
          </div>
        ))}
        {ads.length === 0 && <p className="text-sage">No banners yet — add your first promo.</p>}
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-ink/50 flex items-center justify-center z-50 p-4">
          <div className="card-surface rounded-2xl p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-xl">Add banner</h2>
              <button onClick={() => setShowForm(false)}><X size={20} /></button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-3">
              <input required placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full rounded-lg border border-[var(--border)] bg-transparent px-3 py-2 text-sm" />
              <input required placeholder="Image URL" value={form.imageUrl} onChange={(e) => setForm({ ...form, imageUrl: e.target.value })} className="w-full rounded-lg border border-[var(--border)] bg-transparent px-3 py-2 text-sm" />
              <input placeholder="Link URL (optional)" value={form.linkUrl} onChange={(e) => setForm({ ...form, linkUrl: e.target.value })} className="w-full rounded-lg border border-[var(--border)] bg-transparent px-3 py-2 text-sm" />
              <input type="number" placeholder="Display position" value={form.position} onChange={(e) => setForm({ ...form, position: Number(e.target.value) })} className="w-full rounded-lg border border-[var(--border)] bg-transparent px-3 py-2 text-sm" />
              <button type="submit" className="w-full bg-forest text-ivory py-2.5 rounded-full font-semibold hover:bg-saffron hover:text-ink transition-colors">
                Save banner
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
