'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Trash2, Minus, Plus } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';

export default function CartPage() {
  const { user, loading: authLoading } = useAuth();
  const { items, total, updateQuantity, removeItem, loading } = useCart();

  if (!authLoading && !user) {
    return (
      <div className="max-w-lg mx-auto px-6 py-24 text-center">
        <h1 className="font-display text-3xl mb-4">Sign in to view your cart</h1>
        <p className="text-[var(--text-muted)] mb-6">Browsing is open to everyone — you just need an account to check out.</p>
        <Link href="/login" className="bg-forest text-ivory px-6 py-3 rounded-full font-semibold hover:bg-saffron hover:text-ink transition-colors">
          Sign in
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="font-display text-4xl mb-8">Your cart</h1>

      {loading ? (
        <p className="text-sage">Loading…</p>
      ) : items.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-[var(--text-muted)] mb-4">Your cart is empty.</p>
          <Link href="/shop" className="text-saffron font-semibold hover:underline">Browse products →</Link>
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-4">
            {items.map((item) => (
              <div key={item.productId} className="card-surface rounded-2xl p-4 flex gap-4 items-center">
                <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-ivory shrink-0">
                  {item.product.images?.[0] && (
                    <Image src={item.product.images[0]} alt={item.product.name} fill className="object-cover" />
                  )}
                </div>
                <div className="flex-1">
                  <Link href={`/product/${item.product.slug}`} className="font-semibold hover:text-saffron">
                    {item.product.name}
                  </Link>
                  <p className="font-mono text-sm text-[var(--text-muted)]">{Number(item.product.price).toFixed(2)} ETB</p>
                </div>
                <div className="flex items-center gap-2 border border-[var(--border)] rounded-full px-2 py-1">
                  <button onClick={() => updateQuantity(item.productId, item.quantity - 1)} aria-label="Decrease quantity">
                    <Minus size={14} />
                  </button>
                  <span className="w-6 text-center font-mono text-sm">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.productId, item.quantity + 1)} aria-label="Increase quantity">
                    <Plus size={14} />
                  </button>
                </div>
                <button onClick={() => removeItem(item.productId)} aria-label="Remove item" className="text-berbere p-2 hover:opacity-70">
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
          </div>

          <div className="card-surface rounded-2xl p-6 h-fit sticky top-24">
            <h2 className="font-display text-xl mb-4">Order summary</h2>
            <div className="flex justify-between mb-2 text-sm">
              <span>Subtotal</span>
              <span className="font-mono">{total.toFixed(2)} ETB</span>
            </div>
            <p className="text-xs text-[var(--text-muted)] mb-4">Delivery fee is calculated at checkout based on your zone.</p>
            <Link
              href="/checkout"
              className="block text-center bg-forest text-ivory py-3 rounded-full font-semibold hover:bg-saffron hover:text-ink transition-colors"
            >
              Proceed to checkout
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
