'use client';

import { useEffect, useState } from 'react';
import { api } from '@/lib/api';

export default function AdminReportsPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => {
    api.get('/orders').then(setOrders);
    api.get('/products?limit=100').then((r) => setProducts(r.items));
  }, []);

  // Sales grouped by day for the last 7 days
  const last7 = Array.from({ length: 7 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    return d;
  });
  const salesByDay = last7.map((d) => {
    const dayStr = d.toDateString();
    const dayTotal = orders
      .filter((o) => new Date(o.createdAt).toDateString() === dayStr)
      .reduce((sum, o) => sum + Number(o.totalAmount), 0);
    return { label: d.toLocaleDateString(undefined, { weekday: 'short' }), total: dayTotal };
  });
  const maxDay = Math.max(1, ...salesByDay.map((d) => d.total));

  // Best sellers by units sold
  const soldCounts: Record<string, { name: string; qty: number }> = {};
  for (const o of orders) {
    for (const item of o.items || []) {
      const id = item.productId;
      if (!soldCounts[id]) soldCounts[id] = { name: item.product?.name || 'Product', qty: 0 };
      soldCounts[id].qty += item.quantity;
    }
  }
  const bestSellers = Object.values(soldCounts).sort((a, b) => b.qty - a.qty).slice(0, 8);

  const lowStock = products.filter((p) => p.stock < 10).sort((a, b) => a.stock - b.stock);

  return (
    <div>
      <h1 className="font-display text-3xl mb-6">Reports</h1>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="card-surface rounded-2xl p-5">
          <h2 className="font-display text-lg mb-4">Sales — last 7 days</h2>
          <div className="flex items-end gap-3 h-40">
            {salesByDay.map((d) => (
              <div key={d.label} className="flex-1 flex flex-col items-center gap-2">
                <div
                  className="w-full bg-saffron rounded-t-md"
                  style={{ height: `${Math.max(4, (d.total / maxDay) * 100)}%` }}
                  title={`${d.total.toFixed(0)} ETB`}
                />
                <span className="text-xs text-sage">{d.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card-surface rounded-2xl p-5">
          <h2 className="font-display text-lg mb-4">Best-selling products</h2>
          <div className="space-y-2">
            {bestSellers.length === 0 && <p className="text-sage text-sm">No sales yet.</p>}
            {bestSellers.map((p, i) => (
              <div key={i} className="flex items-center justify-between text-sm">
                <span>{p.name}</span>
                <span className="font-mono text-sage">{p.qty} sold</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card-surface rounded-2xl p-5 lg:col-span-2">
          <h2 className="font-display text-lg mb-4">Low stock alerts (under 10 units)</h2>
          {lowStock.length === 0 ? (
            <p className="text-sage text-sm">All products are well stocked.</p>
          ) : (
            <div className="grid sm:grid-cols-2 gap-2">
              {lowStock.map((p) => (
                <div key={p.id} className="flex items-center justify-between text-sm border-b border-[var(--border)] pb-2">
                  <span>{p.name}</span>
                  <span className={`font-mono ${p.stock === 0 ? 'text-berbere' : 'text-saffron-dark'}`}>{p.stock} left</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
