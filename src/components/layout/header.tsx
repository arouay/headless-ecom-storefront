'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useAuthStore } from '@/stores/auth-store';
import { useCartUI } from '@/stores/cart-store';
import { useCategoryTree } from '@/hooks/use-categories';
import type { Category } from '@/types/category';
import { Button } from '@/components/ui/button';
import {
  Search,
  ShoppingBag,
  User,
  Menu,
  X,
  ChevronDown,
  Heart,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';

export function Header() {
  const router = useRouter();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const customer = useAuthStore((s) => s.customer);
  const itemCount = useCartUI((s) => s.itemCount);
  const openCart = useCartUI((s) => s.open);
  const { data: categories } = useCategoryTree();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryHover, setCategoryHover] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  const topCategories = ((categories ?? []) as Category[]).slice(0, 6);

  return (
    <>
      {/* Announcement bar */}
      <div className="bg-accent text-accent-foreground text-center text-xs py-2.5 px-4 font-medium tracking-wide">
        Free shipping on orders over 500 MAD &mdash; Handcrafted with love from Morocco
      </div>

      <header
        className={cn(
          'sticky top-0 z-50 bg-background/98 backdrop-blur-md border-b transition-shadow duration-300',
          scrolled && 'shadow-sm',
        )}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Mobile menu button */}
            <button
              className="lg:hidden p-2 -ml-2 hover:bg-muted rounded-lg transition-colors"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>

            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm font-[family-name:var(--font-display)]">S</span>
              </div>
              <div className="hidden sm:block">
                <span className="text-lg font-bold tracking-tight font-[family-name:var(--font-display)] group-hover:text-primary transition-colors">
                  Souk Maison
                </span>
              </div>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-8">
              <Link
                href="/products"
                className="text-sm font-medium hover:text-primary transition-colors relative after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-left"
              >
                Shop All
              </Link>

              <div
                className="relative"
                onMouseEnter={() => setCategoryHover(true)}
                onMouseLeave={() => setCategoryHover(false)}
              >
                <button className="flex items-center gap-1 text-sm font-medium hover:text-primary transition-colors">
                  Categories
                  <ChevronDown className={cn('h-3 w-3 transition-transform', categoryHover && 'rotate-180')} />
                </button>
                <AnimatePresence>
                  {categoryHover && topCategories.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.15 }}
                      className="absolute left-1/2 -translate-x-1/2 top-full pt-3 z-50"
                    >
                      <div className="w-60 rounded-xl border bg-card shadow-xl py-2">
                        {topCategories.map((cat) => (
                          <Link
                            key={cat.id}
                            href={`/categories/${cat.slug}`}
                            className="block px-4 py-2.5 text-sm hover:bg-muted hover:text-primary transition-colors"
                          >
                            {cat.name}
                          </Link>
                        ))}
                        <div className="border-t mt-1 pt-1">
                          <Link
                            href="/categories"
                            className="block px-4 py-2.5 text-sm font-medium text-primary hover:bg-muted transition-colors"
                          >
                            Browse All Categories
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link
                href="/brands"
                className="text-sm font-medium hover:text-primary transition-colors relative after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-left"
              >
                Brands
              </Link>
              <Link
                href="/campaigns"
                className="text-sm font-medium hover:text-primary transition-colors relative after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-left"
              >
                Collections
              </Link>
            </nav>

            {/* Right actions */}
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSearchOpen(true)}
                aria-label="Search"
              >
                <Search className="h-5 w-5" />
              </Button>

              {isAuthenticated && (
                <Link href="/account/wishlists">
                  <Button variant="ghost" size="icon" aria-label="Wishlists">
                    <Heart className="h-5 w-5" />
                  </Button>
                </Link>
              )}

              {isAuthenticated ? (
                <Link href="/account">
                  <Button variant="ghost" size="icon" aria-label="Account">
                    <User className="h-5 w-5" />
                  </Button>
                </Link>
              ) : (
                <Link href="/auth/login">
                  <Button variant="ghost" size="icon" aria-label="Sign in">
                    <User className="h-5 w-5" />
                  </Button>
                </Link>
              )}

              <button
                onClick={openCart}
                className="relative p-2 hover:bg-muted rounded-lg transition-colors"
                aria-label={`Cart (${itemCount} items)`}
              >
                <ShoppingBag className="h-5 w-5" />
                {itemCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-0.5 -right-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground"
                  >
                    {itemCount > 99 ? '99+' : itemCount}
                  </motion.span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Search overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              initial={{ y: -30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -30, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="mx-auto mt-24 max-w-2xl px-4"
            >
              <form onSubmit={handleSearch} className="relative">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <input
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for handcrafted treasures..."
                  className="w-full h-16 rounded-2xl bg-background pl-14 pr-14 text-lg shadow-2xl focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="absolute right-5 top-1/2 -translate-y-1/2 p-1 hover:bg-muted rounded-lg"
                >
                  <X className="h-5 w-5 text-muted-foreground" />
                </button>
              </form>
              <p className="text-center text-sm text-muted-foreground mt-4">
                Try &quot;leather bag&quot;, &quot;argan oil&quot;, or &quot;berber rug&quot;
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed left-0 top-0 bottom-0 z-[61] w-80 bg-background shadow-2xl lg:hidden flex flex-col"
            >
              <div className="flex items-center justify-between p-5 border-b">
                <div className="flex items-center gap-2">
                  <div className="h-7 w-7 rounded-lg bg-primary flex items-center justify-center">
                    <span className="text-primary-foreground font-bold text-xs font-[family-name:var(--font-display)]">S</span>
                  </div>
                  <span className="font-bold text-lg font-[family-name:var(--font-display)]">Souk Maison</span>
                </div>
                <button onClick={() => setMobileOpen(false)} className="p-1 hover:bg-muted rounded-lg">
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="flex-1 overflow-y-auto p-4 space-y-1">
                <Link
                  href="/products"
                  onClick={() => setMobileOpen(false)}
                  className="block px-3 py-3 text-sm font-medium rounded-lg hover:bg-muted transition-colors"
                >
                  Shop All
                </Link>

                <p className="px-3 pt-4 pb-1 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Categories
                </p>
                {topCategories.map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/categories/${cat.slug}`}
                    onClick={() => setMobileOpen(false)}
                    className="block px-3 py-2.5 text-sm rounded-lg hover:bg-muted transition-colors"
                  >
                    {cat.name}
                  </Link>
                ))}
                <Link
                  href="/categories"
                  onClick={() => setMobileOpen(false)}
                  className="block px-3 py-2.5 text-sm text-primary font-medium rounded-lg hover:bg-muted transition-colors"
                >
                  View All Categories
                </Link>

                <div className="border-t my-3" />

                <Link
                  href="/brands"
                  onClick={() => setMobileOpen(false)}
                  className="block px-3 py-3 text-sm font-medium rounded-lg hover:bg-muted transition-colors"
                >
                  Brands
                </Link>
                <Link
                  href="/campaigns"
                  onClick={() => setMobileOpen(false)}
                  className="block px-3 py-3 text-sm font-medium rounded-lg hover:bg-muted transition-colors"
                >
                  Collections
                </Link>
              </nav>

              <div className="border-t p-4">
                {isAuthenticated ? (
                  <div className="space-y-1">
                    <p className="px-3 py-1 text-xs text-muted-foreground">
                      Welcome, {customer?.first_name}
                    </p>
                    <Link
                      href="/account"
                      onClick={() => setMobileOpen(false)}
                      className="block px-3 py-2.5 text-sm font-medium rounded-lg hover:bg-muted transition-colors"
                    >
                      My Account
                    </Link>
                    <Link
                      href="/account/orders"
                      onClick={() => setMobileOpen(false)}
                      className="block px-3 py-2.5 text-sm rounded-lg hover:bg-muted transition-colors"
                    >
                      My Orders
                    </Link>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <Link href="/auth/login" onClick={() => setMobileOpen(false)} className="flex-1">
                      <Button variant="outline" className="w-full">Sign In</Button>
                    </Link>
                    <Link href="/auth/register" onClick={() => setMobileOpen(false)} className="flex-1">
                      <Button className="w-full">Register</Button>
                    </Link>
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
