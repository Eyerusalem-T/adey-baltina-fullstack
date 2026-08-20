'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { LayoutDashboard, Package, Tag, Boxes, ClipboardList, CreditCard, Star, BarChart3, Users, Megaphone, Settings as SettingsIcon, Mail } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

const navItems = [
  { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/products', label: 'Products', icon: Package },
  { href: '/admin/categories', label: 'Categories', icon: Tag },
  { href: '/admin/stock', label: 'Inventory', icon: Boxes },
  { href: '/admin/orders', label: 'Orders', icon: ClipboardList },
  { href: '/admin/payments', label: 'Payments', icon: CreditCard },
  { href: '/admin/reviews', label: 'Reviews', icon: Star },
  { href: '/admin/reports', label: 'Reports', icon: BarChart3 },
  { href: '/admin/users', label: 'Customers', icon: Users },
  { href: '/admin/ads', label: 'Ads', icon: Megaphone },
  { href: '/admin/messages', label: 'Messages', icon: Mail },
  { href: '/admin/settings', label: 'Settings', icon: SettingsIcon },

];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!loading && (!user || user.role !== 'ADMIN')) {
      router.push('/login');
    }
  }, [user, loading, router]);

  if (loading || !user || user.role !== 'ADMIN') {
    return <div className="max-w-lg mx-auto px-6 py-24 text-center text-sage">Checking admin access…</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 grid md:grid-cols-[220px_1fr] gap-8">
      <nav className="space-y-1">
        {navItems.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              pathname === href ? 'bg-forest text-ivory' : 'hover:bg-saffron/20'
            }`}
          >
            <Icon size={16} /> {label}
          </Link>
        ))}
      </nav>
      <div>{children}</div>
    </div>
  );
}
