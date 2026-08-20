"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Heart, ShoppingCart, Star } from "lucide-react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import ProductReviews from "@/components/ProductReviews";

export default function ProductDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const { user } = useAuth();
  const { addItem } = useCart();
  const router = useRouter();
  const [product, setProduct] = useState<any>(null);
  const [qty, setQty] = useState(1);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api.get(`/products/${params.slug}`).then(setProduct);
  }, [params.slug]);

  if (!product)
    return (
      <div className="max-w-5xl mx-auto px-6 py-16 text-sage">Loading…</div>
    );

  const handleAdd = async () => {
    if (!user) return router.push("/login");
    setBusy(true);
    try {
      await addItem(product.id, qty);
    } finally {
      setBusy(false);
    }
  };

  const average = product.reviews?.length
    ? (
        product.reviews.reduce((sum: number, r: any) => sum + r.rating, 0) /
        product.reviews.length
      ).toFixed(1)
    : null;

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <div className="grid md:grid-cols-2 gap-10">
        <div className="relative aspect-square rounded-2xl overflow-hidden card-surface">
          {product.images?.[0] && (
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              className="object-cover"
            />
          )}
        </div>

        <div>
          <span className="text-xs uppercase tracking-wide text-sage">
            {product.category?.name}
          </span>
          <h1 className="font-display text-4xl mt-1 mb-2">{product.name}</h1>

          {average && (
            <div className="flex items-center gap-1 mb-3 text-sm">
              <div className="flex text-saffron">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    fill={
                      i < Math.round(Number(average)) ? "currentColor" : "none"
                    }
                  />
                ))}
              </div>
              <span className="text-sage">
                {average} ({product.reviews.length} review
                {product.reviews.length === 1 ? "" : "s"})
              </span>
            </div>
          )}

          <p className="font-mono text-2xl mb-4">
            {Number(product.price).toFixed(2)} ETB
          </p>
          <p className="text-[var(--text-muted)] leading-relaxed mb-6">
            {product.description}
          </p>

          <p
            className={`text-sm font-medium mb-6 ${product.stock > 0 ? "text-sage" : "text-berbere"}`}
          >
            {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
          </p>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 border border-[var(--border)] rounded-full px-3 py-2">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))}>
                -
              </button>
              <span className="w-8 text-center font-mono">{qty}</span>
              <button
                onClick={() => setQty((q) => Math.min(product.stock, q + 1))}
              >
                +
              </button>
            </div>
            <button
              onClick={handleAdd}
              disabled={product.stock <= 0 || busy}
              className="flex items-center gap-2 bg-forest text-ivory px-6 py-3 rounded-full font-semibold hover:bg-saffron hover:text-ink transition-colors disabled:opacity-50"
            >
              <ShoppingCart size={18} /> Add to cart
            </button>
          </div>
        </div>
      </div>

      <ProductReviews
        productId={product.id}
        initialReviews={product.reviews || []}
      />
    </div>
  );
}
