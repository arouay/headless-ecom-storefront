'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { useProduct } from '@/hooks/use-products';
import { useAddToCart } from '@/hooks/use-cart';
import { useWishlists, useCreateWishlist, useAddToWishlist, useRemoveFromWishlist } from '@/hooks/use-wishlists';
import { useReviewSummary, useProductReviews, useCreateReview } from '@/hooks/use-reviews';
import { useAuthStore } from '@/stores/auth-store';
import type { Product, ProductVariant, ProductImage } from '@/types/product';
import type { Review } from '@/types/review';
import { formatCurrency, cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from '@/components/ui/toaster';
import {
  ShoppingBag,
  Heart,
  Star,
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
  Truck,
  RotateCcw,
  Shield,
  Share2,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { format } from 'date-fns';
import { useTranslations } from 'next-intl';

function ImageGallery({ images }: { images: ProductImage[] }) {
  const sorted = [...images].sort((a, b) => a.sort_order - b.sort_order);
  const primaryIndex = sorted.findIndex((img) => img.is_primary);
  const [current, setCurrent] = useState(primaryIndex >= 0 ? primaryIndex : 0);

  if (sorted.length === 0) {
    return (
      <div className="aspect-square rounded-2xl bg-muted flex items-center justify-center text-muted-foreground">
        No image available
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="relative aspect-square rounded-2xl overflow-hidden bg-muted group">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0"
          >
            <Image
              src={sorted[current].url}
              alt={sorted[current].alt_text || 'Product image'}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
          </motion.div>
        </AnimatePresence>

        {sorted.length > 1 && (
          <>
            <button
              onClick={() => setCurrent((p) => (p > 0 ? p - 1 : sorted.length - 1))}
              className="absolute left-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-xl bg-white/90 flex items-center justify-center hover:bg-white shadow-sm opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={() => setCurrent((p) => (p < sorted.length - 1 ? p + 1 : 0))}
              className="absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-xl bg-white/90 flex items-center justify-center hover:bg-white shadow-sm opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}

        {/* Image counter */}
        {sorted.length > 1 && (
          <div className="absolute bottom-3 right-3 bg-black/60 text-white text-xs px-2.5 py-1 rounded-lg">
            {current + 1} / {sorted.length}
          </div>
        )}
      </div>

      {sorted.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {sorted.map((img, idx) => (
            <button
              key={img.id}
              onClick={() => setCurrent(idx)}
              className={cn(
                'relative h-16 w-16 shrink-0 rounded-xl overflow-hidden border-2 transition-all',
                idx === current ? 'border-primary ring-1 ring-primary/20' : 'border-transparent hover:border-muted-foreground/30',
              )}
            >
              <Image
                src={img.url}
                alt={img.alt_text || ''}
                fill
                className="object-cover"
                sizes="64px"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function StarRating({ rating, size = 'sm' }: { rating: number; size?: 'sm' | 'md' }) {
  const s = size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4';
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={cn(
            s,
            i < Math.round(rating)
              ? 'fill-secondary text-secondary'
              : 'text-muted-foreground/30',
          )}
        />
      ))}
    </div>
  );
}

function ReviewsSection({ productId }: { productId: string }) {
  const t = useTranslations('product');
  const tCommon = useTranslations('common');
  const { data: summary } = useReviewSummary(productId);
  const { data: reviewsData } = useProductReviews(productId);
  const createReview = useCreateReview();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [rating, setRating] = useState(5);

  const reviews = (reviewsData?.data ?? []) as Review[];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createReview.mutate(
      { product_id: productId, title, body, rating },
      {
        onSuccess: () => {
          setShowForm(false);
          setTitle('');
          setBody('');
          setRating(5);
          toast('success', 'Review submitted! It will appear after approval.');
        },
      },
    );
  };

  return (
    <section className="mt-16">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-xl font-bold font-[family-name:var(--font-display)]">{t('reviews')}</h2>
        {isAuthenticated && (
          <Button variant="outline" size="sm" className="rounded-xl" onClick={() => setShowForm(!showForm)}>
            {t('add_review')}
          </Button>
        )}
      </div>

      {summary && summary.count > 0 && (
        <div className="flex items-center gap-3 mb-8 p-4 rounded-xl bg-muted/50">
          <div className="text-center px-4">
            <p className="text-3xl font-bold">{summary.avg_rating.toFixed(1)}</p>
            <StarRating rating={summary.avg_rating} size="md" />
            <p className="text-xs text-muted-foreground mt-1">
              {summary.count} {t('reviews').toLowerCase()}
            </p>
          </div>
          <div className="flex-1 space-y-1 pl-4 border-l">
            {[5, 4, 3, 2, 1].map((star) => {
              const count = summary.distribution[star] ?? 0;
              const pct = summary.count > 0 ? (count / summary.count) * 100 : 0;
              return (
                <div key={star} className="flex items-center gap-2 text-xs">
                  <span className="w-3 text-right">{star}</span>
                  <Star className="h-3 w-3 fill-secondary text-secondary" />
                  <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-secondary rounded-full" style={{ width: `${pct}%` }} />
                  </div>
                  <span className="w-8 text-right text-muted-foreground">{count}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {showForm && (
        <form onSubmit={handleSubmit} className="mb-8 p-5 rounded-2xl border space-y-4">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">Rating:</span>
            {Array.from({ length: 5 }).map((_, i) => (
              <button key={i} type="button" onClick={() => setRating(i + 1)}>
                <Star
                  className={cn(
                    'h-6 w-6 transition-colors',
                    i < rating ? 'fill-secondary text-secondary' : 'text-muted-foreground/30',
                  )}
                />
              </button>
            ))}
          </div>
          <Input placeholder="Review title" value={title} onChange={(e) => setTitle(e.target.value)} required className="rounded-xl" />
          <textarea
            placeholder="Share your experience with this product..."
            value={body}
            onChange={(e) => setBody(e.target.value)}
            required
            rows={4}
            className="w-full rounded-xl border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
          <div className="flex gap-2">
            <Button type="submit" size="sm" className="rounded-xl" loading={createReview.isPending}>
              {tCommon('save')}
            </Button>
            <Button type="button" variant="ghost" size="sm" className="rounded-xl" onClick={() => setShowForm(false)}>
              {tCommon('cancel')}
            </Button>
          </div>
        </form>
      )}

      <div className="space-y-4">
        {reviews.length === 0 ? (
          <p className="text-sm text-muted-foreground py-12 text-center">
            No reviews yet. Be the first to share your experience!
          </p>
        ) : (
          reviews.map((review) => (
            <div key={review.id} className="p-5 rounded-2xl border">
              <div className="flex items-center gap-2 mb-2">
                <StarRating rating={review.rating} />
                <span className="text-sm font-semibold">{review.title}</span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">{review.body}</p>
              <div className="flex items-center gap-3 mt-3 text-xs text-muted-foreground">
                {review.customer_first_name && (
                  <span className="font-medium text-foreground">{review.customer_first_name}</span>
                )}
                <span>{format(new Date(review.created_at), 'MMM d, yyyy')}</span>
                {review.is_verified_purchase && (
                  <Badge variant="success" className="text-[10px]">Verified Purchase</Badge>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}

export default function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { data, isLoading } = useProduct(slug);
  const addToCart = useAddToCart();
  const { isAuthenticated } = useAuthStore();
  const { data: wishlists } = useWishlists();
  const createWishlist = useCreateWishlist();
  const addToWishlist = useAddToWishlist();
  const removeFromWishlist = useRemoveFromWishlist();
  const t = useTranslations('product');
  const tCommon = useTranslations('common');
  const tNav = useTranslations('nav');
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(null);
  const [quantity, setQuantity] = useState(1);

  if (isLoading) {
    return (
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid gap-10 lg:grid-cols-2">
          <Skeleton className="aspect-square rounded-2xl" />
          <div className="space-y-4">
            <Skeleton className="h-5 w-24" />
            <Skeleton className="h-9 w-3/4" />
            <Skeleton className="h-7 w-1/4" />
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-12 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold font-[family-name:var(--font-display)]">Product not found</h1>
        <p className="text-muted-foreground mt-2">The product you&apos;re looking for doesn&apos;t exist.</p>
        <Link href="/products">
          <Button variant="outline" className="mt-6 rounded-xl">
            {tCommon('back')}
          </Button>
        </Link>
      </div>
    );
  }

  const product = data as Product;
  const images = product.images ?? [];
  const variants = (product.variants ?? []).filter((v) => v.is_active);
  const active = selectedVariant ?? variants[0] ?? null;

  const wishlistItem = wishlists
    ?.flatMap((w) => w.items.map((item) => ({ ...item, _wishlistId: w.id })))
    .find((item) => item.product_id === product.id);
  const isInWishlist = !!wishlistItem;

  const handleToggleWishlist = async () => {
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
        { wishlistId: targetWishlistId, product_id: product.id, variant_id: active?.id },
        { onSuccess: () => toast('success', `${product.name} added to wishlist!`) },
      );
    }
  };

  const handleAddToCart = () => {
    if (!active) return;
    addToCart.mutate(
      { variant_id: active.id, quantity },
      {
        onSuccess: () => {
          toast('success', `${product.name} added to cart!`);
        },
        onError: () => {
          toast('error', 'Failed to add to cart. Please try again.');
        },
      },
    );
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
        <Link href="/" className="hover:text-foreground transition-colors">{tNav('home')}</Link>
        <span className="text-border">/</span>
        <Link href="/products" className="hover:text-foreground transition-colors">{tNav('products')}</Link>
        {product.categories?.[0] && (
          <>
            <span className="text-border">/</span>
            <Link href={`/categories/${product.categories[0].slug}`} className="hover:text-foreground transition-colors">
              {product.categories[0].name}
            </Link>
          </>
        )}
        <span className="text-border">/</span>
        <span className="text-foreground font-medium truncate">{product.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2">
        {/* Image gallery */}
        <ImageGallery images={images} />

        {/* Product info */}
        <div className="space-y-6">
          {product.brand && (
            <Link
              href={`/brands/${product.brand.slug}`}
              className="inline-block text-sm text-muted-foreground uppercase tracking-wider hover:text-primary transition-colors"
            >
              {product.brand.name}
            </Link>
          )}

          <h1 className="text-2xl md:text-3xl font-bold font-[family-name:var(--font-display)] leading-tight">
            {product.name}
          </h1>

          {/* Price */}
          {active && (
            <div className="flex items-center gap-3">
              <span className="text-2xl font-bold text-primary">
                {formatCurrency(active.price)}
              </span>
              {active.compare_at_price && active.compare_at_price > active.price && (
                <>
                  <span className="text-lg text-muted-foreground line-through">
                    {formatCurrency(active.compare_at_price)}
                  </span>
                  <Badge variant="destructive" className="rounded-lg">
                    -{Math.round(((active.compare_at_price - active.price) / active.compare_at_price) * 100)}% OFF
                  </Badge>
                </>
              )}
            </div>
          )}

          {/* Short description */}
          {product.short_description && (
            <p className="text-muted-foreground leading-relaxed">{product.short_description}</p>
          )}

          {/* Variant selection */}
          {variants.length > 1 && (
            <div>
              <p className="text-sm font-semibold mb-3">{t('select_variant')}</p>
              <div className="flex flex-wrap gap-2">
                {variants.map((v) => (
                  <button
                    key={v.id}
                    onClick={() => setSelectedVariant(v)}
                    className={cn(
                      'px-4 py-2.5 rounded-xl border text-sm transition-all',
                      active?.id === v.id
                        ? 'border-primary bg-primary/5 font-medium ring-1 ring-primary/20'
                        : 'hover:border-primary/40',
                    )}
                  >
                    {v.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity + Add to cart */}
          <div className="flex items-center gap-3">
            <div className="flex items-center border rounded-xl overflow-hidden">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="h-12 w-12 flex items-center justify-center hover:bg-muted transition-colors"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-12 text-center text-sm font-semibold">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="h-12 w-12 flex items-center justify-center hover:bg-muted transition-colors"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <Button
              className="flex-1 rounded-xl"
              size="lg"
              onClick={handleAddToCart}
              disabled={!active}
              loading={addToCart.isPending}
            >
              <ShoppingBag className="mr-2 h-4 w-4" />
              {tCommon('add_to_cart')}
            </Button>

            <Button
              variant="outline"
              size="icon"
              className="h-12 w-12 rounded-xl"
              onClick={handleToggleWishlist}
              loading={addToWishlist.isPending || removeFromWishlist.isPending || createWishlist.isPending}
            >
              <Heart className={cn('h-5 w-5', isInWishlist && 'fill-red-500 text-red-500')} />
            </Button>

            <Button variant="outline" size="icon" className="h-12 w-12 rounded-xl">
              <Share2 className="h-5 w-5" />
            </Button>
          </div>

          {/* Trust signals */}
          <div className="grid grid-cols-3 gap-4 pt-6 border-t">
            {[
              { icon: Truck, label: tCommon('free_shipping'), desc: tCommon('free_shipping_threshold', { amount: '50€' }) },
              { icon: RotateCcw, label: tCommon('easy_returns'), desc: tCommon('easy_returns_desc') },
              { icon: Shield, label: tCommon('authentic'), desc: tCommon('authentic_desc') },
            ].map((f, i) => (
              <div key={i} className="text-center">
                <div className="mx-auto h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center mb-2">
                  <f.icon className="h-4 w-4 text-primary" />
                </div>
                <p className="text-xs font-medium">{f.label}</p>
                <p className="text-xs text-muted-foreground">{f.desc}</p>
              </div>
            ))}
          </div>

          {/* Full description */}
          {product.description && (
            <div className="pt-6 border-t">
              <h3 className="text-sm font-semibold mb-3">{t('description')}</h3>
              <p className="text-sm text-muted-foreground whitespace-pre-line leading-relaxed">
                {product.description}
              </p>
            </div>
          )}

          {/* Categories */}
          {product.categories && product.categories.length > 0 && (
            <div className="flex items-center gap-2 pt-6 border-t">
              <span className="text-sm text-muted-foreground">{t('categories')}:</span>
              {product.categories.map((cat) => (
                <Link key={cat.id} href={`/categories/${cat.slug}`}>
                  <Badge variant="secondary" className="rounded-lg">{cat.name}</Badge>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Reviews */}
      {product.id && <ReviewsSection productId={product.id} />}
    </div>
  );
}
