'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  useCart,
  useUpdateCartItem,
  useRemoveCartItem,
  useApplyCoupon,
  useRemoveCoupon,
} from '@/hooks/use-cart';
import { formatCurrency } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from '@/components/ui/toaster';
import { Minus, Plus, Trash2, ShoppingBag, Tag, X, ArrowRight, ArrowLeft } from 'lucide-react';
import { useTranslations } from 'next-intl';

export default function CartPage() {
  const t = useTranslations('cart');
  const { data: cart, isLoading } = useCart();
  const updateItem = useUpdateCartItem();
  const removeItem = useRemoveCartItem();
  const applyCoupon = useApplyCoupon();
  const removeCoupon = useRemoveCoupon();
  const [couponCode, setCouponCode] = useState('');

  const items = cart?.items ?? [];

  if (isLoading) {
    return (
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8">
        <Skeleton className="h-9 w-48 mb-8" />
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-28 rounded-2xl" />
          ))}
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="h-20 w-20 rounded-2xl bg-muted flex items-center justify-center mx-auto mb-5">
          <ShoppingBag className="h-9 w-9 text-muted-foreground" />
        </div>
        <h1 className="text-2xl font-bold font-[family-name:var(--font-display)]">{t('empty')}</h1>
        <p className="text-muted-foreground mt-2">
          {t('discover')}
        </p>
        <Link href="/products">
          <Button className="mt-6 rounded-xl" size="lg">
            {t('start_shopping')} <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </div>
    );
  }

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (couponCode.trim()) {
      applyCoupon.mutate(couponCode.trim(), {
        onSuccess: () => {
          setCouponCode('');
          toast('success', 'Coupon applied successfully!');
        },
        onError: () => {
          toast('error', 'Invalid coupon code.');
        },
      });
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold font-[family-name:var(--font-display)]">
          {t('title')}
          <span className="text-muted-foreground font-normal text-lg ml-2">
            ({t('items', { count: items.reduce((sum, i) => sum + i.quantity, 0) })})
          </span>
        </h1>
        <Link href="/products" className="text-sm text-primary hover:underline flex items-center gap-1">
          <ArrowLeft className="h-3.5 w-3.5" />
          {t('continue_shopping')}
        </Link>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Items */}
        <div className="lg:col-span-2 space-y-3">
          {items.map((item) => (
            <div key={item.id} className="flex gap-4 p-4 rounded-2xl border hover:border-primary/20 transition-colors">
              <div className="flex-1 min-w-0">
                <Link
                  href={`/products/${item.product_slug}`}
                  className="font-medium hover:text-primary transition-colors"
                >
                  {item.product_name}
                </Link>
                {item.variant_name && (
                  <p className="text-sm text-muted-foreground">{item.variant_name}</p>
                )}
                <p className="text-sm font-bold mt-1 text-primary">
                  {formatCurrency(item.unit_price)}
                </p>

                <div className="flex items-center gap-3 mt-3">
                  <div className="flex items-center border rounded-xl overflow-hidden">
                    <button
                      onClick={() =>
                        item.quantity > 1
                          ? updateItem.mutate({ itemId: item.id, quantity: item.quantity - 1 })
                          : removeItem.mutate(item.id)
                      }
                      className="h-9 w-9 flex items-center justify-center hover:bg-muted transition-colors"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="w-10 text-center text-sm font-medium">{item.quantity}</span>
                    <button
                      onClick={() => updateItem.mutate({ itemId: item.id, quantity: item.quantity + 1 })}
                      className="h-9 w-9 flex items-center justify-center hover:bg-muted transition-colors"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>

                  <span className="text-sm font-semibold ml-auto">
                    {formatCurrency(item.unit_price * item.quantity)}
                  </span>

                  <button
                    onClick={() => {
                      removeItem.mutate(item.id);
                    }}
                    className="text-muted-foreground hover:text-destructive p-1.5 rounded-lg hover:bg-destructive/10 transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="space-y-4">
          <div className="rounded-2xl border p-5 space-y-4 sticky top-24">
            <h2 className="font-semibold text-lg font-[family-name:var(--font-display)]">{t('order_summary')}</h2>

            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">{t('subtotal')}</span>
              <span className="font-medium">{formatCurrency(cart?.subtotal ?? 0)}</span>
            </div>

            {cart?.coupon_code ? (
              <div className="flex items-center justify-between text-sm p-2.5 rounded-xl bg-success/5 border border-success/20">
                <span className="flex items-center gap-1.5 text-success">
                  <Tag className="h-3.5 w-3.5" />
                  <span className="font-medium">{cart.coupon_code}</span>
                </span>
                <button
                  onClick={() => removeCoupon.mutate()}
                  className="text-destructive hover:text-destructive/80 p-0.5"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyCoupon} className="flex gap-2">
                <Input
                  placeholder={t('coupon_placeholder')}
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  className="h-9 text-sm rounded-xl"
                />
                <Button type="submit" variant="outline" size="sm" className="rounded-xl" loading={applyCoupon.isPending}>
                  {t('apply_coupon')}
                </Button>
              </form>
            )}

            <div className="border-t pt-3 flex justify-between items-baseline">
              <span className="font-semibold">{t('total')}</span>
              <span className="text-xl font-bold">{formatCurrency(cart?.subtotal ?? 0)}</span>
            </div>

            <p className="text-xs text-muted-foreground">
              {t('shipping_note')}
            </p>

            <Link href="/checkout">
              <Button className="w-full rounded-xl" size="lg">
                {t('checkout')}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
