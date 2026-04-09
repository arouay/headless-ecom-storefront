'use client';

import Link from 'next/link';
import Image from 'next/image';
import { formatCurrency } from '@/lib/utils';
import type { Product } from '@/types/product';
import { Badge } from '@/components/ui/badge';
import { Heart, ShoppingBag, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAddToCart } from '@/hooks/use-cart';
import { useWishlists, useCreateWishlist, useAddToWishlist, useRemoveFromWishlist } from '@/hooks/use-wishlists';
import { useAuthStore } from '@/stores/auth-store';
import { toast } from '@/components/ui/toaster';
import { cn } from '@/lib/utils';
import { useTranslations } from 'next-intl';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const t = useTranslations('common');
  const primaryImage = product.images?.find((i) => i.is_primary) ?? product.images?.[0];
  const activeVariants = product.variants?.filter((v) => v.is_active) ?? [];
  const lowestVariant = activeVariants.sort((a, b) => a.price - b.price)[0];
  const price = lowestVariant?.price ?? 0;
  const comparePrice = lowestVariant?.compare_at_price;
  const addToCart = useAddToCart();
  const { isAuthenticated } = useAuthStore();
  const { data: wishlists } = useWishlists();
  const createWishlist = useCreateWishlist();
  const addToWishlist = useAddToWishlist();
  const removeFromWishlist = useRemoveFromWishlist();

  const wishlistItem = wishlists
    ?.flatMap((w) => w.items.map((item) => ({ ...item, _wishlistId: w.id })))
    .find((item) => item.product_id === product.id);
  const isInWishlist = !!wishlistItem;

  const handleToggleWishlist = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!isAuthenticated) {
      toast('error', 'Please log in to use wishlists.');
      return;
    }

    if (isInWishlist && wishlistItem) {
      removeFromWishlist.mutate(
        { wishlistId: wishlistItem._wishlistId, itemId: wishlistItem.id },
        { onSuccess: () => toast('success', 'Removed from wishlist.') },
      );
    } else {
      let targetWishlistId = wishlists?.[0]?.id;
      if (!targetWishlistId) {
        const newWishlist = await createWishlist.mutateAsync({ name: 'My Wishlist' });
        targetWishlistId = newWishlist.id;
      }
      addToWishlist.mutate(
        { wishlistId: targetWishlistId, product_id: product.id, variant_id: lowestVariant?.id },
        { onSuccess: () => toast('success', `${product.name} added to wishlist!`) },
      );
    }
  };

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (lowestVariant) {
      addToCart.mutate({ variant_id: lowestVariant.id, quantity: 1 });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3 }}
    >
      <Link
        href={`/products/${product.slug}`}
        className="group block overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:shadow-xl hover:border-primary/20"
      >
        <div className="relative aspect-square overflow-hidden bg-muted">
          {primaryImage ? (
            <Image
              src={primaryImage.url}
              alt={primaryImage.alt_text || product.name}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-muted-foreground text-sm">
              No image
            </div>
          )}

          {/* Discount badge */}
          {comparePrice && comparePrice > price && (
            <Badge variant="destructive" className="absolute top-3 left-3 rounded-lg">
              -{Math.round(((comparePrice - price) / comparePrice) * 100)}%
            </Badge>
          )}

          {/* Hover overlay actions */}
          <div className="absolute inset-x-0 bottom-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            <div className="flex gap-2">
              {lowestVariant && (
                <button
                  onClick={handleQuickAdd}
                  disabled={addToCart.isPending}
                  className="flex-1 flex items-center justify-center gap-1.5 h-10 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors disabled:opacity-50"
                >
                  <ShoppingBag className="h-4 w-4" />
                  {t('add_to_cart')}
                </button>
              )}
              <button
                onClick={handleToggleWishlist}
                className="h-10 w-10 flex items-center justify-center rounded-xl bg-white/90 hover:bg-white text-foreground transition-colors"
              >
                <Heart className={cn('h-4 w-4', isInWishlist && 'fill-red-500 text-red-500')} />
              </button>
            </div>
          </div>
        </div>

        <div className="p-4">
          {product.brand && (
            <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
              {product.brand.name}
            </p>
          )}
          <h3 className="text-sm font-medium line-clamp-2 group-hover:text-primary transition-colors leading-snug">
            {product.name}
          </h3>
          <div className="mt-2.5 flex items-center gap-2">
            <span className="text-sm font-bold">{formatCurrency(price)}</span>
            {comparePrice && comparePrice > price && (
              <span className="text-xs text-muted-foreground line-through">
                {formatCurrency(comparePrice)}
              </span>
            )}
          </div>
          {activeVariants.length > 1 && (
            <p className="text-xs text-muted-foreground mt-1">
              {activeVariants.length} variants
            </p>
          )}
        </div>
      </Link>
    </motion.div>
  );
}
