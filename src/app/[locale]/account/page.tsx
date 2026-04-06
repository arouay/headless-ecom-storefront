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
import { useTranslations } from 'next-intl';

export default function AccountPage() {
  const router = useRouter();
  const t = useTranslations('account');
  const tNav = useTranslations('nav');
  const customer = useAuthStore((s) => s.customer);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const logout = useLogout();

  if (!isAuthenticated) {
    router.replace('/auth/login');
    return null;
  }

  const menuItems = [
    { label: t('orders'), href: '/account/orders', icon: Package },
    { label: t('addresses'), href: '/account/addresses', icon: MapPin },
    { label: t('wishlists'), href: '/account/wishlists', icon: Heart },
    { label: t('profile'), href: '/account/profile', icon: User },
  ];

  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold font-[family-name:var(--font-display)]">{t('title')}</h1>
        <p className="text-muted-foreground mt-1">
          {tNav('welcome', { name: customer?.first_name ?? '' })}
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
          {tNav('logout')}
        </Button>
      </div>
    </div>
  );
}
