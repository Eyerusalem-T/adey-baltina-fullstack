'use client';

import { useEffect, useState, useCallback } from 'react';
import { api } from '@/lib/api';
import ProductCard from '@/components/ProductCard';
import ProductFilters, { Filters } from '@/components/ProductFilters';
import { Product } from '@/types';

export default function ShopPage() {
  const [filters, setFilters] = useState<Filters>({});
  const [items, setItems] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (filters.search) params.set('search', filters.search);
    if (filters.category) params.set('category', filters.category);
    if (filters.minPrice) params.set('minPrice', filters.minPrice);
    if (filters.maxPrice) params.set('maxPrice', filters.maxPrice);
    if (filters.inStock) params.set('inStock', 'true');
    if (filters.sort) params.set('sort', filters.sort);

    try {
      const res = await api.get(`/products?${params.toString()}`);
      setItems(res.items);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    const timeout = setTimeout(load, 300); // debounce search typing
    return () => clearTimeout(timeout);
  }, [load]);

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h1 className="font-display text-4xl mb-8">Shop all products</h1>
      <div className="flex flex-col sm:flex-row gap-8">
        <ProductFilters value={filters} onChange={setFilters} />
        <div className="flex-1">
          {loading ? (
            <p className="text-sage">Loading products…</p>
          ) : items.length === 0 ? (
            <p className="text-sage">No products match your filters.</p>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-5">
              {items.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
