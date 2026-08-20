'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api';
import { useCart } from '@/context/CartContext';

export default function CheckoutPage() {
  const { items, total, refresh } = useCart();
  const router = useRouter();
  const [form, setForm] = useState({
    deliveryAddress: '',
    phone: '',
    deliveryZone: 'addis-ababa',
    paymentMethod: 'TELEBIRR',
  });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const order = await api.post('/orders', form);
      if (form.paymentMethod === 'TELEBIRR') {
        const payment = await api.post(`/payments/${order.id}/initiate`);
        await refresh();
        window.location.href = payment.checkoutUrl;
      } else {
        await refresh();
        router.push(`/orders/${order.id}`);
      }
    } catch (err: any) {
      setError(err.message || 'Could not place order');
    } finally {
      setBusy(false);
    }
  };

  if (items.length === 0) {
    return <div className="max-w-lg mx-auto px-6 py-24 text-center text-[var(--text-muted)]">Your cart is empty.</div>;
  }

  return (
    <div className="max-w-2xl mx-auto px-6 py-12">
      <h1 className="font-display text-4xl mb-8">Checkout</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input required placeholder="Delivery address" value={form.deliveryAddress} onChange={(e) => setForm({ ...form, deliveryAddress: e.target.value })} className="w-full rounded-lg border border-[var(--border)] bg-transparent px-4 py-3" />
        <input required placeholder="Phone number" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full rounded-lg border border-[var(--border)] bg-transparent px-4 py-3" />

        <select value={form.deliveryZone} onChange={(e) => setForm({ ...form, deliveryZone: e.target.value })} className="w-full rounded-lg border border-[var(--border)] bg-transparent px-4 py-3">
          <option value="addis-ababa">Addis Ababa (100 ETB delivery)</option>
          <option value="other">Other region (250 ETB delivery)</option>
        </select>

        <select value={form.paymentMethod} onChange={(e) => setForm({ ...form, paymentMethod: e.target.value })} className="w-full rounded-lg border border-[var(--border)] bg-transparent px-4 py-3">
          <option value="TELEBIRR">Telebirr</option>
          <option value="CBE_BIRR">CBE Birr</option>
          <option value="BANK_TRANSFER">Bank transfer</option>
          <option value="CASH_ON_DELIVERY">Cash on delivery</option>
        </select>

        <div className="card-surface rounded-2xl p-4 flex justify-between font-mono">
          <span>Items subtotal</span>
          <span>{total.toFixed(2)} ETB</span>
        </div>

        {error && <p className="text-berbere text-sm">{error}</p>}

        <button disabled={busy} type="submit" className="w-full bg-forest text-ivory py-3 rounded-full font-semibold hover:bg-saffron hover:text-ink transition-colors disabled:opacity-60">
          {busy ? 'Placing order…' : 'Place order'}
        </button>
      </form>
    </div>
  );
}
