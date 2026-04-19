'use client';

import Link from 'next/link';
import { MapPin, Phone, Mail } from 'lucide-react';
import { useTranslations } from 'next-intl';

export function Footer() {
  const tNav = useTranslations('nav');
  const tFooter = useTranslations('footer');
  const tAccount = useTranslations('account');

  const shopLinks = [
    { label: tFooter('all_products'), href: '/products' },
    { label: tNav('categories'), href: '/categories' },
    { label: tNav('brands'), href: '/brands' },
    { label: tNav('campaigns'), href: '/campaigns' },
  ];

  const accountLinks = [
    { label: tNav('login'), href: '/auth/login' },
    { label: tNav('register'), href: '/auth/register' },
    { label: tAccount('orders'), href: '/account/orders' },
    { label: tAccount('wishlists'), href: '/account/wishlists' },
  ];

  const helpLinks = [
    { label: tFooter('shipping_info'), href: '/info/shipping' },
    { label: tFooter('returns'), href: '/info/returns' },
    { label: tFooter('faq'), href: '/info/faq' },
    { label: tFooter('contact'), href: '/info/contact' },
  ];

  return (
    <footer className="border-t bg-accent/5">
      {/* Main footer */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex flex-col items-start mb-4">
              <span className="text-xl font-bold tracking-[0.3em] uppercase font-[family-name:var(--font-display)]">
                Zowevi
              </span>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="h-px w-4 bg-primary/60" />
                <span className="text-[8px] tracking-[0.3em] uppercase text-muted-foreground font-medium">
                  Timeless Elegance
                </span>
                <span className="h-px w-4 bg-primary/60" />
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mb-6">
              {tFooter('description')}
            </p>
            <div className="space-y-2.5 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0" />
                <span>Paris, France</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0" />
                <span>+33 1 00 00 00 00</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0" />
                <span>hello@zowevi.com</span>
              </div>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-sm font-semibold mb-4 uppercase tracking-wider">{tFooter('shop')}</h4>
            <ul className="space-y-3">
              {shopLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Account */}
          <div>
            <h4 className="text-sm font-semibold mb-4 uppercase tracking-wider">{tNav('account')}</h4>
            <ul className="space-y-3">
              {accountLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="text-sm font-semibold mb-4 uppercase tracking-wider">{tFooter('help')}</h4>
            <ul className="space-y-3">
              {helpLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} ZOWEVI. {tFooter('rights_reserved')}
          </p>
          <div className="flex items-center gap-6 text-xs text-muted-foreground">
            <Link href="/info/privacy" className="hover:text-foreground transition-colors">{tFooter('privacy')}</Link>
            <Link href="/info/terms" className="hover:text-foreground transition-colors">{tFooter('terms')}</Link>
            <Link href="/info/cookie" className="hover:text-foreground transition-colors">{tFooter('cookie')}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
