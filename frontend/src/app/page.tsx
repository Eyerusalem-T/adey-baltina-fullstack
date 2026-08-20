import Link from 'next/link';
import Image from 'next/image';
import { api } from '@/lib/api';
import ProductCard from '@/components/ProductCard';
import { Product, Ad, Category } from '@/types';

async function safeGet(path: string, fallback: any) {
  try {
    return await api.get(path);
  } catch {
    return fallback;
  }
}

export default async function HomePage() {
  const [ads, bestSellers, categories] = await Promise.all([
    safeGet('/ads', [] as Ad[]),
    safeGet('/products?bestSeller=true&limit=8', { items: [] as Product[] }),
    safeGet('/categories', [] as Category[]),
  ]);

  return (
    <div>
      {/* Hero */}
      <section className="bg-forest text-ivory">
        <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <span className="uppercase tracking-[0.2em] text-saffron text-sm font-semibold">
              Adey Baltina
            </span>
            <h1 className="font-display text-5xl md:text-6xl leading-[1.05] mt-3 mb-6">
              Adey Baltina, Direct from the Farm to Your Table.
            </h1>
            <p className="text-ivory/80 text-lg mb-8 max-w-md">
              Bring the authentic taste of Ethiopia straight to your kitchen
              with Adey Baltina. Sourced directly from local farmers, our
              signature Shiro, sun-cured Berbere, fiery Mitmita, and pure raw
              honey are 100% natural, hand-crafted with tradition, and delivered
              with uncompromised freshness at fair, honest prices.
            </p>
            <div className="flex gap-4">
              <Link
                href="/shop"
                className="bg-saffron text-ink font-semibold px-6 py-3 rounded-full hover:bg-saffron-light transition-colors"
              >
                Shop now
              </Link>
              <Link
                href="/about"
                className="border border-ivory/40 px-6 py-3 rounded-full hover:bg-ivory/10 transition-colors"
              >
                Our story
              </Link>
            </div>
          </div>
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-forest-light">
            {ads?.[0]?.imageUrl ? (
              <Image
                src={ads[0].imageUrl}
                alt={ads[0].title}
                fill
                className="object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-ivory/40 font-display text-2xl">
                Featured products
              </div>
            )}
          </div>
        </div>
      </section>
      <div className="tibeb-strip" />

      {/* Ads / promo banners posted by admin */}
      {ads?.length > 1 && (
        <section className="max-w-7xl mx-auto px-6 py-10 grid sm:grid-cols-2 gap-4">
          {ads.slice(1, 3).map((ad: Ad) => (
            <a
              key={ad.id}
              href={ad.linkUrl || "#"}
              className="relative aspect-[3/1] rounded-2xl overflow-hidden card-surface"
            >
              <Image
                src={ad.imageUrl}
                alt={ad.title}
                fill
                className="object-cover"
              />
              <span className="absolute bottom-3 left-4 text-white font-display text-xl drop-shadow">
                {ad.title}
              </span>
            </a>
          ))}
        </section>
      )}

      {/* Browse by category */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <h2 className="font-display text-3xl mb-6">Browse by category</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {categories.map((c: Category) => (
            <Link
              key={c.id}
              href={`/category/${c.slug}`}
              className="card-surface rounded-2xl p-6 text-center hover:border-saffron transition-colors"
            >
              <span className="font-display text-xl">{c.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Best sellers */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-3xl">Best sellers</h2>
          <Link
            href="/shop"
            className="text-sm font-semibold text-saffron hover:underline"
          >
            See all →
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {bestSellers.items.map((p: Product) => (
            <ProductCard key={p.id} product={p} />
          ))}
          {bestSellers.items.length === 0 && (
            <p className="text-sage col-span-full">
              No best sellers yet — check back soon.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
