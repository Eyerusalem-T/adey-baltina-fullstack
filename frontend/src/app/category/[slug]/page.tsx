'use client';

import { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import ProductCard from '@/components/ProductCard';
import { Product } from '@/types';

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const [items, setItems] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/products?category=${params.slug}`).then((res) => {
      setItems(res.items);
      setLoading(false);
    });
  }, [params.slug]);

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h1 className="font-display text-4xl mb-8 capitalize">{params.slug.replace('-', ' ')}</h1>
      {loading ? (
        <p className="text-sage">Loading…</p>
      ) : items.length === 0 ? (
        <p className="text-sage">No products in this category yet.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
