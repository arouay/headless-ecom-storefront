'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/stores/auth-store';
import { useLogout } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/toaster';
import {
  Package,
  MapPin,
  Heart,
  User,
  LogOut,
  ChevronRight,
} from 'lucide-react';

const menuItems = [
  { label: 'My Orders', href: '/account/orders', icon: Package, desc: 'Track and manage your orders' },
  { label: 'Addresses', href: '/account/addresses', icon: MapPin, desc: 'Manage shipping & billing addresses' },
  { label: 'Wishlists', href: '/account/wishlists', icon: Heart, desc: 'Products you saved for later' },
  { label: 'Profile', href: '/account/profile', icon: User, desc: 'Update your personal information' },
];

export default function AccountPage() {
  const router = useRouter();
  const customer = useAuthStore((s) => s.customer);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const logout = useLogout();

  if (!isAuthenticated) {
    router.replace('/auth/login');
    return null;
  }

  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold font-[family-name:var(--font-display)]">My Account</h1>
        <p className="text-muted-foreground mt-1">
          Welcome back, {customer?.first_name}!
        </p>
      </div>

      <div className="space-y-2">
        {menuItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex items-center gap-4 p-4 rounded-2xl border hover:border-primary/30 hover:bg-muted/50 transition-all"
          >
            <div className="h-11 w-11 rounded-xl bg-primary/10 flex items-center justify-center">
              <item.icon className="h-5 w-5 text-primary" />
            </div>
            <div className="flex-1">
              <p className="font-medium text-sm">{item.label}</p>
              <p className="text-xs text-muted-foreground">{item.desc}</p>
            </div>
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
          </Link>
        ))}
      </div>

      <div className="mt-8">
        <Button
          variant="ghost"
          className="text-destructive hover:text-destructive hover:bg-destructive/10 rounded-xl"
          onClick={() =>
            logout.mutate(undefined, {
              onSuccess: () => {
                toast('info', 'You have been signed out.');
                router.push('/');
              },
            })
          }
          loading={logout.isPending}
        >
          <LogOut className="mr-2 h-4 w-4" />
          Sign Out
        </Button>
      </div>
    </div>
  );
}
