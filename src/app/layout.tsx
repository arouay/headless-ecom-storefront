import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import { Providers } from '@/components/providers';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { CartDrawer } from '@/components/layout/cart-drawer';
import { Toaster } from '@/components/ui/toaster';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Souk Maison | Authentic Moroccan Craftsmanship',
    template: '%s | Souk Maison',
  },
  description:
    'Discover handcrafted Moroccan treasures — from artisan leather goods and zellige-inspired decor to saffron spices and handwoven textiles. Curated from the souks to your home.',
  keywords: [
    'Moroccan crafts',
    'artisan goods',
    'handmade',
    'leather bags',
    'moroccan decor',
    'zellige',
    'berber rugs',
    'saffron',
    'argan oil',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Souk Maison',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans">
        <Providers>
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
          <CartDrawer />
          <Toaster />
        </Providers>
      </body>
    </html>
  );
}
