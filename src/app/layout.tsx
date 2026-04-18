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
    default: 'ZOWEVI | Timeless Elegance',
    template: '%s | ZOWEVI',
  },
  description:
    'Discover handcrafted luxury leather goods — artisan bags, wallets and accessories made with love. Timeless elegance for the discerning.',
  openGraph: {
    type: 'website',
    siteName: 'ZOWEVI',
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
