'use client';

import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { useOrder, useCancelOrder, useDownloadInvoice } from '@/hooks/use-orders';
import type { Order, OrderStatus } from '@/types/order';
import { formatCurrency } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { format } from 'date-fns';
import { ArrowLeft, Download } from 'lucide-react';
import { useTranslations } from 'next-intl';

export default function OrderDetailPage() {
  const { id, locale } = useParams<{ id: string; locale: string }>();
  const router = useRouter();
  const { data, isLoading } = useOrder(id);
  const cancelOrder = useCancelOrder();
  const downloadInvoice = useDownloadInvoice();
  const t = useTranslations('account');

  if (isLoading) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-8">
        <Skeleton className="h-8 w-48 mb-4" />
        <Skeleton className="h-64 rounded-xl" />
      </div>
    );
  }

  if (!data) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <p className="text-lg font-medium">{t('order_not_found')}</p>
        <Link href="/account/orders">
          <Button variant="outline" className="mt-4">
            {t('back_to_orders')}
          </Button>
        </Link>
      </div>
    );
  }

  const order = data as Order;
  const cancellableStatuses: OrderStatus[] = ['pending', 'confirmed'];
  const invoiceableStatuses: OrderStatus[] = ['confirmed', 'processing', 'shipped', 'delivered'];
  const canCancel = cancellableStatuses.includes(order.status);
  const hasInvoice = invoiceableStatuses.includes(order.status);

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-8">
      <Link
        href="/account/orders"
        className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-4"
      >
        <ArrowLeft className="mr-1 h-4 w-4" />
        {t('back_to_orders')}
      </Link>

      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">{t('order_number', { number: order.order_number })}</h1>
          <p className="text-sm text-muted-foreground">
            {t('placed_on', { date: format(new Date(order.created_at), 'MMMM d, yyyy') })}
          </p>
        </div>
        <Badge
          variant={
            order.status === 'delivered'
              ? 'success'
              : order.status === 'cancelled'
                ? 'destructive'
                : 'default'
          }
          className="text-sm"
        >
          {order.status}
        </Badge>
      </div>

      {/* Items */}
      <div className="rounded-xl border divide-y mb-6">
        {order.items.map((item) => (
          <div key={item.id} className="flex items-center justify-between p-4">
            <div>
              <p className="font-medium text-sm">{item.product_name}</p>
              {item.variant_name && (
                <p className="text-xs text-muted-foreground">{item.variant_name}</p>
              )}
              <p className="text-xs text-muted-foreground">{t('qty', { count: item.quantity })}</p>
            </div>
            <p className="font-medium text-sm">{formatCurrency(item.total)}</p>
          </div>
        ))}
      </div>

      {/* Totals */}
      <div className="rounded-xl border p-4 space-y-2 mb-6">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">{t('subtotal')}</span>
          <span>{formatCurrency(order.subtotal)}</span>
        </div>
        {order.discount_amount > 0 && (
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">{t('discount')}</span>
            <span className="text-success">-{formatCurrency(order.discount_amount)}</span>
          </div>
        )}
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">{t('shipping')}</span>
          <span>{formatCurrency(order.shipping_total)}</span>
        </div>
        {order.tax_amount > 0 && (
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">{t('vat')}</span>
            <span>{formatCurrency(order.tax_amount)}</span>
          </div>
        )}
        <div className="border-t pt-2 flex justify-between font-semibold">
          <span>{t('total')}</span>
          <span>{formatCurrency(order.grand_total)}</span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {hasInvoice && (
          <Button
            variant="outline"
            onClick={() => downloadInvoice.mutate({ id: order.id, locale })}
            loading={downloadInvoice.isPending}
          >
            <Download className="mr-2 h-4 w-4" />
            {t('download_invoice')}
          </Button>
        )}
        {canCancel && (
          <Button
            variant="destructive"
            onClick={() =>
              cancelOrder.mutate(order.id, {
                onSuccess: () => router.refresh(),
              })
            }
            loading={cancelOrder.isPending}
          >
            {t('cancel_order')}
          </Button>
        )}
      </div>
    </div>
  );
}
