'use client';

import { useState, useEffect } from 'react';
import { Category } from '@/types';
import { api } from '@/lib/api';

export type Filters = {
  category?: string;
  minPrice?: string;
  maxPrice?: string;
  inStock?: boolean;
  sort?: string;
  search?: string;
};

export default function ProductFilters({
  value,
  onChange,
}: {
  value: Filters;
  onChange: (f: Filters) => void;
}) {
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    api.get('/categories').then(setCategories).catch(() => {});
  }, []);

  return (
    <aside className="w-full sm:w-64 shrink-0 space-y-6">
      <div>
        <label className="block text-sm font-semibold mb-2">Search</label>
        <input
          type="text"
          placeholder="Search products..."
          value={value.search || ''}
          onChange={(e) => onChange({ ...value, search: e.target.value })}
          className="w-full rounded-lg border border-[var(--border)] bg-transparent px-3 py-2 text-sm"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold mb-2">Category</label>
        <select
          value={value.category || ''}
          onChange={(e) => onChange({ ...value, category: e.target.value || undefined })}
          className="w-full rounded-lg border border-[var(--border)] bg-transparent px-3 py-2 text-sm"
        >
          <option value="">All categories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.slug}>{c.name}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-semibold mb-2">Price range (ETB)</label>
        <div className="flex gap-2">
          <input
            type="number"
            placeholder="Min"
            value={value.minPrice || ''}
            onChange={(e) => onChange({ ...value, minPrice: e.target.value || undefined })}
            className="w-1/2 rounded-lg border border-[var(--border)] bg-transparent px-2 py-2 text-sm font-mono"
          />
          <input
            type="number"
            placeholder="Max"
            value={value.maxPrice || ''}
            onChange={(e) => onChange({ ...value, maxPrice: e.target.value || undefined })}
            className="w-1/2 rounded-lg border border-[var(--border)] bg-transparent px-2 py-2 text-sm font-mono"
          />
        </div>
      </div>

      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={!!value.inStock}
          onChange={(e) => onChange({ ...value, inStock: e.target.checked })}
        />
        In stock only
      </label>

      <div>
        <label className="block text-sm font-semibold mb-2">Sort by</label>
        <select
          value={value.sort || 'newest'}
          onChange={(e) => onChange({ ...value, sort: e.target.value })}
          className="w-full rounded-lg border border-[var(--border)] bg-transparent px-3 py-2 text-sm"
        >
          <option value="newest">Newest</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
        </select>
      </div>
    </aside>
  );
}
