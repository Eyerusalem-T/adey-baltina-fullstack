'use client';

import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, X } from 'lucide-react';
import { api } from '@/lib/api';

const emptyForm = {
  name: '', slug: '', description: '', price: '', compareAtPrice: '',
  stock: '', images: '', isBestSeller: false, categoryId: '',
};

export default function AdminProductsPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [editing, setEditing] = useState<any>(null);
  const [form, setForm] = useState<any>(emptyForm);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState('');

  const load = () => {
    api.get('/products?limit=100').then((r) => setProducts(r.items));
    api.get('/categories').then(setCategories);
  };

  useEffect(load, []);

  const openCreate = () => {
    setEditing(null);
    setForm(emptyForm);
    setShowForm(true);
  };

  const openEdit = (p: any) => {
    setEditing(p);
    setForm({
      name: p.name, slug: p.slug, description: p.description,
      price: p.price, compareAtPrice: p.compareAtPrice || '',
      stock: p.stock, images: (p.images || []).join(', '),
      isBestSeller: p.isBestSeller, categoryId: p.categoryId || p.category?.id,
    });
    setShowForm(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const payload = {
      ...form,
      price: Number(form.price),
      compareAtPrice: form.compareAtPrice ? Number(form.compareAtPrice) : undefined,
      stock: Number(form.stock),
      images: form.images.split(',').map((s: string) => s.trim()).filter(Boolean),
    };
    try {
      if (editing) {
        await api.patch(`/products/${editing.id}`, payload);
      } else {
        await api.post('/products', payload);
      }
      setShowForm(false);
      load();
    } catch (err: any) {
      setError(err.message || 'Could not save product');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Remove this product from the store?')) return;
    await api.delete(`/products/${id}`);
    load();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-3xl">Products</h1>
        <button onClick={openCreate} className="flex items-center gap-2 bg-forest text-ivory px-4 py-2 rounded-full text-sm font-semibold hover:bg-saffron hover:text-ink transition-colors">
          <Plus size={16} /> Add product
        </button>
      </div>

      <div className="card-surface rounded-2xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="text-left text-sage text-xs uppercase">
            <tr>
              <th className="p-3">Name</th>
              <th className="p-3">Category</th>
              <th className="p-3">Price</th>
              <th className="p-3">Stock</th>
              <th className="p-3"></th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-t border-[var(--border)]">
                <td className="p-3 font-medium">{p.name}</td>
                <td className="p-3">{p.category?.name}</td>
                <td className="p-3 font-mono">{Number(p.price).toFixed(2)} ETB</td>
                <td className="p-3 font-mono">{p.stock}</td>
                <td className="p-3 flex gap-2 justify-end">
                  <button onClick={() => openEdit(p)} className="p-2 hover:text-saffron"><Pencil size={16} /></button>
                  <button onClick={() => handleDelete(p.id)} className="p-2 hover:text-berbere"><Trash2 size={16} /></button>
                </td>
              </tr>
            ))}
            {products.length === 0 && (
              <tr><td colSpan={5} className="p-4 text-sage">No products yet — add your first one.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-ink/50 flex items-center justify-center z-50 p-4">
          <div className="card-surface rounded-2xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-xl">{editing ? 'Edit product' : 'Add product'}</h2>
              <button onClick={() => setShowForm(false)}><X size={20} /></button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-3">
              <input required placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full rounded-lg border border-[var(--border)] bg-transparent px-3 py-2 text-sm" />
              <input required placeholder="Slug (url-friendly, e.g. wild-forest-honey)" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} className="w-full rounded-lg border border-[var(--border)] bg-transparent px-3 py-2 text-sm" />
              <textarea required placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={3} className="w-full rounded-lg border border-[var(--border)] bg-transparent px-3 py-2 text-sm" />
              <div className="grid grid-cols-2 gap-3">
                <input required type="number" step="0.01" placeholder="Price (ETB)" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} className="rounded-lg border border-[var(--border)] bg-transparent px-3 py-2 text-sm" />
                <input type="number" step="0.01" placeholder="Compare-at price (optional)" value={form.compareAtPrice} onChange={(e) => setForm({ ...form, compareAtPrice: e.target.value })} className="rounded-lg border border-[var(--border)] bg-transparent px-3 py-2 text-sm" />
              </div>
              <input required type="number" placeholder="Stock quantity" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} className="w-full rounded-lg border border-[var(--border)] bg-transparent px-3 py-2 text-sm" />
              <input placeholder="Image URLs, comma-separated" value={form.images} onChange={(e) => setForm({ ...form, images: e.target.value })} className="w-full rounded-lg border border-[var(--border)] bg-transparent px-3 py-2 text-sm" />
              <select required value={form.categoryId} onChange={(e) => setForm({ ...form, categoryId: e.target.value })} className="w-full rounded-lg border border-[var(--border)] bg-transparent px-3 py-2 text-sm">
                <option value="">Select category</option>
                {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={form.isBestSeller} onChange={(e) => setForm({ ...form, isBestSeller: e.target.checked })} />
                Mark as best seller
              </label>
              {error && <p className="text-berbere text-sm">{error}</p>}
              <button type="submit" className="w-full bg-forest text-ivory py-2.5 rounded-full font-semibold hover:bg-saffron hover:text-ink transition-colors">
                {editing ? 'Save changes' : 'Create product'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
