'use client';

import { useCartUI } from '@/stores/cart-store';
import { useCart, useUpdateCartItem, useRemoveCartItem } from '@/hooks/use-cart';
import { formatCurrency } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { X, Minus, Plus, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslations } from 'next-intl';

export function CartDrawer() {
  const t = useTranslations('cart');
  const isOpen = useCartUI((s) => s.isOpen);
  const close = useCartUI((s) => s.close);
  const { data: cart } = useCart();
  const updateItem = useUpdateCartItem();
  const removeItem = useRemoveCartItem();

  const items = cart?.items ?? [];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-black/60 backdrop-blur-sm"
            onClick={close}
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed right-0 top-0 bottom-0 z-[71] w-full max-w-md bg-background shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-primary" />
                <h2 className="font-semibold text-lg font-[family-name:var(--font-display)]">
                  {t('title')}
                </h2>
                <span className="text-sm text-muted-foreground">
                  ({t('items', { count: items.reduce((sum, i) => sum + i.quantity, 0) })})
                </span>
              </div>
              <button onClick={close} className="p-2 hover:bg-muted rounded-xl transition-colors">
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
                  <div className="h-20 w-20 rounded-2xl bg-muted flex items-center justify-center mb-5">
                    <ShoppingBag className="h-9 w-9" />
                  </div>
                  <p className="font-semibold text-foreground text-lg">{t('empty')}</p>
                  <p className="text-sm mt-1">{t('discover')}</p>
                  <Button
                    className="mt-6 rounded-xl"
                    onClick={close}
                  >
                    <Link href="/products" className="flex items-center gap-2">
                      {t('start_shopping')} <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-3 p-3 rounded-xl border hover:border-primary/20 transition-colors"
                  >
                    <div className="flex-1 min-w-0">
                      <Link
                        href={`/products/${item.product_slug}`}
                        onClick={close}
                        className="text-sm font-medium hover:text-primary line-clamp-1 transition-colors"
                      >
                        {item.product_name}
                      </Link>
                      {item.variant_name && (
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {item.variant_name}
                        </p>
                      )}
                      <p className="text-sm font-bold mt-1.5 text-primary">
                        {formatCurrency(item.unit_price)}
                      </p>

                      <div className="flex items-center gap-2 mt-2.5">
                        <div className="flex items-center border rounded-lg overflow-hidden">
                          <button
                            onClick={() =>
                              item.quantity > 1
                                ? updateItem.mutate({
                                    itemId: item.id,
                                    quantity: item.quantity - 1,
                                  })
                                : removeItem.mutate(item.id)
                            }
                            className="h-7 w-7 flex items-center justify-center hover:bg-muted transition-colors"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="text-sm w-8 text-center font-medium">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateItem.mutate({
                                itemId: item.id,
                                quantity: item.quantity + 1,
                              })
                            }
                            className="h-7 w-7 flex items-center justify-center hover:bg-muted transition-colors"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        <span className="text-xs text-muted-foreground ml-auto">
                          {formatCurrency(item.unit_price * item.quantity)}
                        </span>

                        <button
                          onClick={() => removeItem.mutate(item.id)}
                          className="text-muted-foreground hover:text-destructive transition-colors p-1"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t p-5 space-y-3 bg-muted/30">
                {cart?.coupon_code && (
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">
                      Coupon: <span className="font-medium text-primary">{cart.coupon_code}</span>
                    </span>
                  </div>
                )}
                <div className="flex justify-between items-baseline">
                  <span className="font-semibold">{t('subtotal')}</span>
                  <span className="text-lg font-bold">{formatCurrency(cart?.subtotal ?? 0)}</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  {t('shipping_note')}
                </p>
                <div className="space-y-2 pt-1">
                  <Link href="/checkout" onClick={close}>
                    <Button className="w-full rounded-xl" size="lg">
                      {t('checkout')}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                  <Link href="/cart" onClick={close}>
                    <Button variant="outline" className="w-full rounded-xl mt-2">
                      {t('view_full_cart')}
                    </Button>
                  </Link>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
