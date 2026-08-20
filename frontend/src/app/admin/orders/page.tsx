'use client';

import { useEffect, useState } from 'react';
import { api } from '@/lib/api';

const STATUSES = ['PENDING', 'CONFIRMED', 'SHIPPED', 'DELIVERED', 'CANCELLED'];

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [expanded, setExpanded] = useState<string | null>(null);

const load = () => {
  api.get("/whatever").then(setOrders);
};
useEffect(() => {
  load();
}, []);

  const handleStatusChange = async (id: string, status: string) => {
    await api.patch(`/orders/${id}/status`, { status });
    load();
  };

  const handleMarkPaid = async (orderId: string) => {
    await api.patch(`/payments/${orderId}/mark-paid`);
    load();
  };

  return (
    <div>
      <h1 className="font-display text-3xl mb-6">Orders</h1>
      <div className="card-surface rounded-2xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="text-left text-sage text-xs uppercase">
            <tr>
              <th className="p-3">Order</th>
              <th className="p-3">Customer</th>
              <th className="p-3">Total</th>
              <th className="p-3">Payment</th>
              <th className="p-3">Status</th>
              <th className="p-3"></th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <>
                <tr key={o.id} className="border-t border-[var(--border)]">
                  <td className="p-3 font-mono">#{o.id.slice(0, 8)}</td>
                  <td className="p-3">{o.user?.fullName}<br /><span className="text-xs text-sage">{o.phone}</span></td>
                  <td className="p-3 font-mono">{Number(o.totalAmount).toFixed(2)} ETB</td>
                  <td className="p-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs ${o.payment?.status === 'PAID' ? 'bg-sage/30' : 'bg-berbere/10 text-berbere'}`}>
                      {o.payment?.method} · {o.payment?.status}
                    </span>
                    {o.payment?.status !== 'PAID' && o.payment?.method !== 'TELEBIRR' && (
                      <button onClick={() => handleMarkPaid(o.id)} className="ml-2 text-xs text-saffron hover:underline">
                        Mark paid
                      </button>
                    )}
                  </td>
                  <td className="p-3">
                    <select
                      value={o.status}
                      onChange={(e) => handleStatusChange(o.id, e.target.value)}
                      className="rounded-lg border border-[var(--border)] bg-transparent px-2 py-1 text-xs"
                    >
                      {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </td>
                  <td className="p-3">
                    <button onClick={() => setExpanded(expanded === o.id ? null : o.id)} className="text-xs text-saffron hover:underline">
                      {expanded === o.id ? 'Hide' : 'Items'}
                    </button>
                  </td>
                </tr>
                {expanded === o.id && (
                  <tr className="bg-[var(--bg)]">
                    <td colSpan={6} className="p-3">
                      <ul className="text-xs space-y-1">
                        {o.items.map((i: any) => (
                          <li key={i.id}>{i.quantity}× {i.product?.name} — {Number(i.price).toFixed(2)} ETB each</li>
                        ))}
                      </ul>
                      <p className="text-xs text-sage mt-2">Deliver to: {o.deliveryAddress}</p>
                    </td>
                  </tr>
                )}
              </>
            ))}
            {orders.length === 0 && (
              <tr><td colSpan={6} className="p-4 text-sage">No orders yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
