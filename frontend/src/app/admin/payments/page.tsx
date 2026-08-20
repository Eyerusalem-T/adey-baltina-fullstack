'use client';

import { useEffect, useState } from 'react';
import { api } from '@/lib/api';

const STATUS_STYLES: Record<string, string> = {
  PENDING: 'bg-saffron/20 text-saffron-dark',
  PAID: 'bg-forest text-ivory',
  FAILED: 'bg-berbere/10 text-berbere',
  REFUNDED: 'bg-sage/20 text-sage',
};

export default function AdminPaymentsPage() {
  const [payments, setPayments] = useState<any[]>([]);
  const [filter, setFilter] = useState('ALL');

const load = () => {
  api.get("/whatever").then(setPayments);
};
useEffect(() => {
  load();
}, []);

  const markPaid = async (orderId: string) => {
    await api.patch(`/payments/${orderId}/mark-paid`);
    load();
  };

  const filtered = filter === 'ALL' ? payments : payments.filter((p) => p.status === filter);
  const totalPaid = payments.filter((p) => p.status === 'PAID').reduce((s, p) => s + Number(p.amount), 0);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-3xl">Payments</h1>
        <div className="card-surface rounded-xl px-4 py-2">
          <span className="text-xs text-sage">Total collected</span>
          <p className="font-display text-lg">{totalPaid.toFixed(2)} ETB</p>
        </div>
      </div>

      <div className="flex gap-2 mb-4">
        {['ALL', 'PENDING', 'PAID', 'FAILED', 'REFUNDED'].map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium ${filter === s ? 'bg-forest text-ivory' : 'card-surface'}`}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="card-surface rounded-2xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="text-left text-sage text-xs uppercase">
            <tr>
              <th className="p-3">Order</th>
              <th className="p-3">Customer</th>
              <th className="p-3">Method</th>
              <th className="p-3">Amount</th>
              <th className="p-3">Status</th>
              <th className="p-3"></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr key={p.id} className="border-t border-[var(--border)]">
                <td className="p-3 font-mono">#{p.orderId.slice(0, 8)}</td>
                <td className="p-3">{p.order?.user?.fullName}</td>
                <td className="p-3">{p.method.replace('_', ' ')}</td>
                <td className="p-3 font-mono">{Number(p.amount).toFixed(2)} ETB</td>
                <td className="p-3">
                  <span className={`px-2 py-0.5 rounded-full text-xs ${STATUS_STYLES[p.status]}`}>{p.status}</span>
                </td>
                <td className="p-3">
                  {p.status !== 'PAID' && (
                    <button onClick={() => markPaid(p.orderId)} className="text-xs text-saffron hover:underline">Mark paid</button>
                  )}
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan={6} className="p-4 text-sage">No payments match this filter.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
