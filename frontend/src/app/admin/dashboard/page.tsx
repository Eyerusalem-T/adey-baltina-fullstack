'use client';

import { useEffect, useState } from 'react';
import { TrendingUp, DollarSign, ShoppingBag, Users as UsersIcon, Package, Clock } from 'lucide-react';
import { api } from '@/lib/api';

export default function AdminDashboard() {
  const [orders, setOrders] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => {
    api.get('/orders').then(setOrders).catch(() => {});
    api.get('/users').then(setUsers).catch(() => {});
    api.get('/products?limit=100').then((r) => setProducts(r.items)).catch(() => {});
  }, []);

  const today = new Date().toDateString();
  const todaysOrders = orders.filter((o) => new Date(o.createdAt).toDateString() === today);
  const todaysSales = todaysOrders.reduce((sum, o) => sum + Number(o.totalAmount), 0);
  const revenue = orders
    .filter((o) => o.payment?.status === 'PAID')
    .reduce((sum, o) => sum + Number(o.totalAmount), 0);
  const pending = orders.filter((o) => o.status === 'PENDING').length;

  const stats = [
    { label: "Today's Sales", value: `ETB ${todaysSales.toLocaleString()}`, icon: TrendingUp, bg: 'bg-sage/20' },
    { label: 'Revenue', value: `ETB ${revenue.toLocaleString()}`, icon: DollarSign, bg: 'bg-saffron/20' },
    { label: 'Orders', value: orders.length.toLocaleString(), icon: ShoppingBag, bg: 'bg-berbere/10' },
    { label: 'Customers', value: users.length.toLocaleString(), icon: UsersIcon, bg: 'bg-sage/20' },
    { label: 'Products', value: products.length.toLocaleString(), icon: Package, bg: 'bg-saffron/20' },
    { label: 'Pending Orders', value: pending.toLocaleString(), icon: Clock, bg: 'bg-berbere/10' },
  ];

  // Top products by units sold across all orders
  const soldCounts: Record<string, { name: string; qty: number; image?: string }> = {};
  for (const o of orders) {
    for (const item of o.items || []) {
      const id = item.productId;
      if (!soldCounts[id]) soldCounts[id] = { name: item.product?.name || 'Product', qty: 0, image: item.product?.images?.[0] };
      soldCounts[id].qty += item.quantity;
    }
  }
  const topProducts = Object.values(soldCounts).sort((a, b) => b.qty - a.qty).slice(0, 5);

  return (
    <div>
      <h1 className="font-display text-3xl mb-6">Dashboard</h1>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="card-surface rounded-2xl p-5 flex items-center gap-4">
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${s.bg}`}>
                <Icon size={20} />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wide text-sage mb-0.5">{s.label}</p>
                <p className="font-display text-xl">{s.value}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="card-surface rounded-2xl overflow-hidden">
          <h2 className="font-display text-lg p-5 pb-0">Recent orders</h2>
          <table className="w-full text-sm mt-3">
            <thead className="text-left text-sage text-xs uppercase">
              <tr>
                <th className="p-3">Order</th>
                <th className="p-3">Customer</th>
                <th className="p-3">Total</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.slice(0, 6).map((o) => (
                <tr key={o.id} className="border-t border-[var(--border)]">
                  <td className="p-3 font-mono">#{o.id.slice(0, 8)}</td>
                  <td className="p-3">{o.user?.fullName || o.user?.email}</td>
                  <td className="p-3 font-mono">{Number(o.totalAmount).toFixed(0)} ETB</td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 rounded-full text-xs bg-sage/20">{o.status}</span>
                  </td>
                </tr>
              ))}
              {orders.length === 0 && (
                <tr><td colSpan={4} className="p-3 text-sage">No orders yet.</td></tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="card-surface rounded-2xl p-5">
          <h2 className="font-display text-lg mb-4">Top products</h2>
          <div className="space-y-3">
            {topProducts.length === 0 && <p className="text-sage text-sm">No sales yet.</p>}
            {topProducts.map((p, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-ivory overflow-hidden shrink-0">
                    {p.image && <img src={p.image} alt={p.name} className="w-full h-full object-cover" />}
                  </div>
                  <span className="text-sm font-medium">{p.name}</span>
                </div>
                <span className="text-xs text-sage">{p.qty} sold</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
