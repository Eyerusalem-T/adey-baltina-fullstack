'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Heart, ShoppingCart } from 'lucide-react';
import { useState } from 'react';
import { Product } from '@/types';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';
import { api } from '@/lib/api';
import { useRouter } from 'next/navigation';

export default function ProductCard({ product }: { product: Product }) {
  const { user } = useAuth();
  const { addItem } = useCart();
  const router = useRouter();
  const [favorited, setFavorited] = useState(false);
  const [busy, setBusy] = useState(false);

  const requireAuth = () => {
    router.push('/login');
  };

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!user) return requireAuth();
    setBusy(true);
    try {
      await addItem(product.id, 1);
    } finally {
      setBusy(false);
    }
  };

  const handleFavorite = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!user) return requireAuth();
    const res = await api.post('/wishlist/toggle', { productId: product.id });
    setFavorited(res.favorited);
  };

  const outOfStock = product.stock <= 0;

  return (
    <Link
      href={`/product/${product.slug}`}
      className="group card-surface rounded-2xl overflow-hidden flex flex-col transition-transform hover:-translate-y-1"
    >
      <div className="relative aspect-square bg-ivory">
        {product.images?.[0] ? (
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 50vw, 25vw"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-sage">No image</div>
        )}

        {/* Price badge directly on the image, as requested */}
        <span className="absolute bottom-2 left-2 font-mono text-sm bg-forest text-ivory px-2 py-1 rounded-md">
          {Number(product.price).toFixed(0)} ETB
        </span>

        <button
          onClick={handleFavorite}
          aria-label="Add to favorites"
          className="absolute top-2 right-2 p-2 rounded-full bg-ivory/90 hover:bg-berbere hover:text-white transition-colors"
        >
          <Heart size={16} fill={favorited ? 'currentColor' : 'none'} />
        </button>

        {product.isBestSeller && (
          <span className="absolute top-2 left-2 bg-saffron text-ink text-[11px] font-semibold px-2 py-0.5 rounded-full">
            Best seller
          </span>
        )}

        {outOfStock && (
          <span className="absolute inset-0 bg-ink/60 flex items-center justify-center text-ivory text-sm font-medium">
            Out of stock
          </span>
        )}
      </div>

      <div className="p-3 flex-1 flex flex-col gap-1">
        <span className="text-xs uppercase tracking-wide text-sage">{product.category?.name}</span>
        <h3 className="font-display text-lg leading-tight">{product.name}</h3>

        <div className="mt-auto pt-2 flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="font-mono font-semibold">{Number(product.price).toFixed(2)} ETB</span>
            {product.compareAtPrice && (
              <span className="font-mono text-xs text-sage line-through">
                {Number(product.compareAtPrice).toFixed(2)}
              </span>
            )}
          </div>
          <button
            onClick={handleAddToCart}
            disabled={outOfStock || busy}
            aria-label="Add to cart"
            className="p-2 rounded-full bg-forest text-ivory hover:bg-saffron hover:text-ink transition-colors disabled:opacity-40"
          >
            <ShoppingCart size={16} />
          </button>
        </div>
      </div>
    </Link>
  );
}
