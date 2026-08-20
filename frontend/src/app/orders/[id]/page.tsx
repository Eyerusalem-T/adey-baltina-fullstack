'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
import { api } from '@/lib/api';

const STATUS_STYLES: Record<string, string> = {
  PENDING: 'bg-saffron/20 text-saffron-dark',
  CONFIRMED: 'bg-sage/20 text-sage',
  SHIPPED: 'bg-sage/20 text-sage',
  DELIVERED: 'bg-forest text-ivory',
  CANCELLED: 'bg-berbere/10 text-berbere',
};

export default function OrderConfirmationPage({ params }: { params: { id: string } }) {
  const [order, setOrder] = useState<any>(null);

  useEffect(() => {
    api.get(`/orders/${params.id}`).then(setOrder);
  }, [params.id]);

  if (!order) return <div className="max-w-2xl mx-auto px-6 py-16 text-sage">Loading…</div>;

  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <div className="flex flex-col items-center text-center mb-8">
        <CheckCircle2 size={48} className="text-sage mb-3" />
        <h1 className="font-display text-3xl mb-1">Order placed!</h1>
        <p className="text-[var(--text-muted)]">Thanks — we've sent a confirmation to your email.</p>
      </div>

      <div className="card-surface rounded-2xl p-6">
        <div className="flex justify-between items-center mb-4">
          <span className="font-mono text-sm">#{order.id.slice(0, 8)}</span>
          <span className={`text-xs px-2 py-1 rounded-full ${STATUS_STYLES[order.status]}`}>{order.status}</span>
        </div>
        <ul className="space-y-2 mb-4">
          {order.items.map((i: any) => (
            <li key={i.id} className="flex justify-between text-sm">
              <span>{i.quantity}× {i.product?.name}</span>
              <span className="font-mono">{(Number(i.price) * i.quantity).toFixed(2)} ETB</span>
            </li>
          ))}
        </ul>
        <div className="border-t border-[var(--border)] pt-3 flex justify-between font-semibold">
          <span>Total</span>
          <span className="font-mono">{Number(order.totalAmount).toFixed(2)} ETB</span>
        </div>
      </div>

      <div className="flex gap-4 mt-6 justify-center">
        <Link href="/account" className="text-saffron font-semibold hover:underline">View my orders</Link>
        <Link href="/shop" className="text-saffron font-semibold hover:underline">Continue shopping</Link>
      </div>
    </div>
  );
}
