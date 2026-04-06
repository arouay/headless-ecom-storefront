import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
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
    default: 'Souk Maison | Authentic Craftsmanship',
    template: '%s | Souk Maison',
  },
  description:
    'Discover handcrafted treasures — from artisan leather goods and decor to spices and handwoven textiles. Curated for your home.',
  openGraph: {
    type: 'website',
    siteName: 'Souk Maison',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
