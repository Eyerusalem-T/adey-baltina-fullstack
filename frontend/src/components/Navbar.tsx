'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ShoppingCart, Heart, User, Menu, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';

const links = [
  { href: '/', label: 'Home' },
  { href: '/shop', label: 'Shop' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const { user, logout } = useAuth();
  const { itemCount } = useCart();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 backdrop-blur card-surface border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        <Link href="/" className="font-display text-2xl font-semibold text-forest dark:text-saffron">
          Adey Baltina
        </Link>

        <nav className="hidden md:flex items-center gap-8 font-medium">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-saffron transition-colors">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link href="/wishlist" aria-label="Wishlist" className="p-2 hover:text-berbere transition-colors">
            <Heart size={20} />
          </Link>
          <Link href="/cart" aria-label="Cart" className="relative p-2 hover:text-saffron transition-colors">
            <ShoppingCart size={20} />
            {itemCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-berbere text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center font-mono">
                {itemCount}
              </span>
            )}
          </Link>

          {user ? (
            <div className="hidden sm:flex items-center gap-3">
              {user.role === 'ADMIN' && (
                <Link href="/admin/dashboard" className="text-sm font-medium hover:text-saffron">
                  Admin
                </Link>
              )}
              <Link href="/account" aria-label="My account" className="p-2 hover:text-saffron transition-colors">
                <User size={20} />
              </Link>
              <button onClick={logout} className="text-sm font-medium hover:text-berbere">
                Log out
              </button>
            </div>
          ) : (
            <Link href="/login" className="hidden sm:flex items-center gap-1 p-2 hover:text-saffron">
              <User size={20} />
            </Link>
          )}

          <button className="md:hidden p-2" onClick={() => setOpen(!open)} aria-label="Menu">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="md:hidden card-surface border-t px-4 py-3 flex flex-col gap-3">
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="font-medium">
              {l.label}
            </Link>
          ))}
          {user ? (
            <>
              <Link href="/account" onClick={() => setOpen(false)}>My account</Link>
              {user.role === 'ADMIN' && <Link href="/admin/dashboard" onClick={() => setOpen(false)}>Admin</Link>}
              <button onClick={logout} className="text-left text-berbere">Log out</button>
            </>
          ) : (
            <Link href="/login">Sign in</Link>
          )}
        </nav>
      )}
      <div className="tibeb-strip" />
    </header>
  );
}
