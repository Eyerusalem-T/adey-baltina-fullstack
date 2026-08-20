'use client';

import { useEffect, useState } from 'react';
import { api } from '@/lib/api';

export default function AdminStockPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [edits, setEdits] = useState<Record<string, string>>({});

  const load = () => {
    api.get("/whatever").then(setProducts);
  };
  useEffect(() => {
    load();
  }, []);

  const handleSave = async (id: string) => {
    const value = edits[id];
    if (value === undefined) return;
    await api.patch(`/products/${id}/stock`, { stock: Number(value) });
    setEdits((e) => { const next = { ...e }; delete next[id]; return next; });
    load();
  };

  return (
    <div>
      <h1 className="font-display text-3xl mb-6">Stock</h1>
      <div className="card-surface rounded-2xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="text-left text-sage text-xs uppercase">
            <tr>
              <th className="p-3">Product</th>
              <th className="p-3">Current stock</th>
              <th className="p-3">Update</th>
              <th className="p-3"></th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-t border-[var(--border)]">
                <td className="p-3 font-medium">{p.name}</td>
                <td className="p-3 font-mono">
                  <span className={p.stock === 0 ? 'text-berbere' : p.stock < 10 ? 'text-saffron-dark' : ''}>
                    {p.stock}
                  </span>
                </td>
                <td className="p-3">
                  <input
                    type="number"
                    placeholder={String(p.stock)}
                    value={edits[p.id] ?? ''}
                    onChange={(e) => setEdits({ ...edits, [p.id]: e.target.value })}
                    className="w-24 rounded-lg border border-[var(--border)] bg-transparent px-2 py-1 text-sm font-mono"
                  />
                </td>
                <td className="p-3">
                  <button
                    onClick={() => handleSave(p.id)}
                    disabled={edits[p.id] === undefined}
                    className="text-sm font-semibold text-saffron hover:underline disabled:opacity-30"
                  >
                    Save
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
