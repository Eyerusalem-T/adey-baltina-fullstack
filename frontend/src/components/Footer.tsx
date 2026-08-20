import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="mt-24 bg-forest text-ivory">
      <div className="tibeb-strip" />
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 sm:grid-cols-3 gap-8">
        <div>
          <h3 className="font-display text-xl mb-2">Adey Baltina</h3>
          <p className="text-sm text-ivory/70">
            Shiro, Berbere, Mitimita, Coffee and Honey from across Ethiopia, delivered to your door.
          </p>
        </div>
        <div>
          <h4 className="font-semibold mb-2 text-saffron">Shop</h4>
          <ul className="text-sm space-y-1 text-ivory/70">
            <li><Link href="/shop">All products</Link></li>
            <li><Link href="/category/shiro">Shiro</Link></li>
            <li><Link href="/category/berbere">Berbere</Link></li>
            <li><Link href="/category/mitimita">Mitimita</Link></li>
            <li><Link href="/category/coffee">Coffee</Link></li>
            <li><Link href="/category/honey">Honey</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-2 text-saffron">Company</h4>
          <ul className="text-sm space-y-1 text-ivory/70">
            <li><Link href="/about">About us</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>
      </div>
      <p className="text-center text-xs text-ivory/50 pb-6">© {new Date().getFullYear()} Adey Baltina. All rights reserved.</p>
    </footer>
  );
}
