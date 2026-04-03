import Link from 'next/link';
import { MapPin, Phone, Mail } from 'lucide-react';

const shopLinks = [
  { label: 'All Products', href: '/products' },
  { label: 'Categories', href: '/categories' },
  { label: 'Brands', href: '/brands' },
  { label: 'Collections', href: '/campaigns' },
];

const accountLinks = [
  { label: 'Sign In', href: '/auth/login' },
  { label: 'Register', href: '/auth/register' },
  { label: 'My Orders', href: '/account/orders' },
  { label: 'Wishlists', href: '/account/wishlists' },
];

const helpLinks = [
  { label: 'Track Order', href: '/track' },
  { label: 'Shipping Info', href: '#' },
  { label: 'Returns & Exchanges', href: '#' },
  { label: 'Contact Us', href: '#' },
];

export function Footer() {
  return (
    <footer className="border-t bg-accent/5">
      {/* Main footer */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm font-[family-name:var(--font-display)]">S</span>
              </div>
              <span className="text-lg font-bold font-[family-name:var(--font-display)]">
                Souk Maison
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mb-6">
              Curating the finest Moroccan craftsmanship &mdash; from artisan leather goods and handwoven
              textiles to aromatic spices. Each piece tells a story of tradition and heritage.
            </p>
            <div className="space-y-2.5 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0" />
                <span>Derb Moulay Abdellah, Marrakech</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0" />
                <span>+212 524 000 000</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0" />
                <span>hello@soukmaison.ma</span>
              </div>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-sm font-semibold mb-4 uppercase tracking-wider">Shop</h4>
            <ul className="space-y-3">
              {shopLinks.map((link) => (
                <li key={link.label}>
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
            <h4 className="text-sm font-semibold mb-4 uppercase tracking-wider">Account</h4>
            <ul className="space-y-3">
              {accountLinks.map((link) => (
                <li key={link.label}>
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
            <h4 className="text-sm font-semibold mb-4 uppercase tracking-wider">Help</h4>
            <ul className="space-y-3">
              {helpLinks.map((link) => (
                <li key={link.label}>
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
            &copy; {new Date().getFullYear()} Souk Maison. All rights reserved. Made in Morocco.
          </p>
          <div className="flex items-center gap-6 text-xs text-muted-foreground">
            <Link href="#" className="hover:text-foreground transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-foreground transition-colors">Terms of Service</Link>
            <Link href="#" className="hover:text-foreground transition-colors">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
