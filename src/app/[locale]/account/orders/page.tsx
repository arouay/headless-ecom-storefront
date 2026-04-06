'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useOrders } from '@/hooks/use-orders';
import type { Order } from '@/types/order';
import { formatCurrency } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Pagination } from '@/components/shared/pagination';
import { Skeleton } from '@/components/ui/skeleton';
import { format } from 'date-fns';
import { Package } from 'lucide-react';

const statusVariant: Record<string, 'default' | 'secondary' | 'success' | 'destructive'> = {
  pending: 'secondary',
  confirmed: 'default',
  processing: 'default',
  shipped: 'default',
  delivered: 'success',
  cancelled: 'destructive',
  refunded: 'destructive',
};

export default function OrdersPage() {
  const [page, setPage] = useState(1);
  const { data, isLoading } = useOrders({ page, limit: 10 });

  const orders = (data?.data ?? []) as Order[];
  const pagination = data?.pagination;

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold mb-6">My Orders</h1>

      {isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-24 rounded-xl" />
          ))}
        </div>
      ) : orders.length === 0 ? (
        <div className="text-center py-16">
          <Package className="h-12 w-12 mx-auto text-muted-foreground mb-3" />
          <p className="font-medium">No orders yet</p>
          <p className="text-sm text-muted-foreground mt-1">
            Start shopping to see your orders here
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {orders.map((order) => (
            <Link
              key={order.id}
              href={`/account/orders/${order.id}`}
              className="block p-4 rounded-xl border hover:border-primary/30 transition-colors"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-sm">
                  #{order.order_number}
                </span>
                <Badge variant={statusVariant[order.status] ?? 'secondary'}>
                  {order.status}
                </Badge>
              </div>
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>{format(new Date(order.created_at), 'MMM d, yyyy')}</span>
                <span className="font-semibold text-foreground">
                  {formatCurrency(order.grand_total)}
                </span>
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                {order.items.length} item{order.items.length !== 1 ? 's' : ''}
              </p>
            </Link>
          ))}
        </div>
      )}

      {pagination && pagination.pages > 1 && (
        <div className="mt-6">
          <Pagination
            page={pagination.page}
            totalPages={pagination.pages}
            onPageChange={setPage}
          />
        </div>
      )}
    </div>
  );
}
