'use client';

import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, X } from 'lucide-react';
import { api } from '@/lib/api';

const empty = { name: '', slug: '', description: '', imageUrl: '' };

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<any[]>([]);
  const [editing, setEditing] = useState<any>(null);
  const [form, setForm] = useState<any>(empty);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState('');

const load = () => {
  api.get("/categories").then(setCategories);
};
useEffect(() => {
  load();
}, []);

  const openCreate = () => { setEditing(null); setForm(empty); setShowForm(true); };
  const openEdit = (c: any) => { setEditing(c); setForm({ name: c.name, slug: c.slug, description: c.description || '', imageUrl: c.imageUrl || '' }); setShowForm(true); };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      if (editing) await api.patch(`/categories/${editing.id}`, form);
      else await api.post('/categories', form);
      setShowForm(false);
      load();
    } catch (err: any) {
      setError(err.message || 'Could not save category');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this category? Products in it will need reassigning.')) return;
    try {
      await api.delete(`/categories/${id}`);
      load();
    } catch (err: any) {
      alert(err.message || 'Could not delete — it may still have products assigned.');
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-3xl">Categories</h1>
        <button onClick={openCreate} className="flex items-center gap-2 bg-forest text-ivory px-4 py-2 rounded-full text-sm font-semibold hover:bg-saffron hover:text-ink transition-colors">
          <Plus size={16} /> Add category
        </button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((c) => (
          <div key={c.id} className="card-surface rounded-2xl p-5 flex items-start justify-between">
            <div>
              <h3 className="font-display text-lg">{c.name}</h3>
              <p className="text-xs text-sage mb-1">/{c.slug}</p>
              {c.description && <p className="text-sm text-[var(--text-muted)]">{c.description}</p>}
            </div>
            <div className="flex gap-2">
              <button onClick={() => openEdit(c)} className="p-1.5 hover:text-saffron"><Pencil size={15} /></button>
              <button onClick={() => handleDelete(c.id)} className="p-1.5 hover:text-berbere"><Trash2 size={15} /></button>
            </div>
          </div>
        ))}
        {categories.length === 0 && <p className="text-sage">No categories yet.</p>}
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-ink/50 flex items-center justify-center z-50 p-4">
          <div className="card-surface rounded-2xl p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-xl">{editing ? 'Edit category' : 'Add category'}</h2>
              <button onClick={() => setShowForm(false)}><X size={20} /></button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-3">
              <input required placeholder="Name (e.g. Honey)" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full rounded-lg border border-[var(--border)] bg-transparent px-3 py-2 text-sm" />
              <input required placeholder="Slug (e.g. honey)" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} className="w-full rounded-lg border border-[var(--border)] bg-transparent px-3 py-2 text-sm" />
              <textarea placeholder="Description (optional)" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={2} className="w-full rounded-lg border border-[var(--border)] bg-transparent px-3 py-2 text-sm" />
              <input placeholder="Image URL (optional)" value={form.imageUrl} onChange={(e) => setForm({ ...form, imageUrl: e.target.value })} className="w-full rounded-lg border border-[var(--border)] bg-transparent px-3 py-2 text-sm" />
              {error && <p className="text-berbere text-sm">{error}</p>}
              <button type="submit" className="w-full bg-forest text-ivory py-2.5 rounded-full font-semibold hover:bg-saffron hover:text-ink transition-colors">
                {editing ? 'Save changes' : 'Create category'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
