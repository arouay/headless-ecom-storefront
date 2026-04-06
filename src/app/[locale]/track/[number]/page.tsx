'use client';

import { useParams } from 'next/navigation';
import { useTracking } from '@/hooks/use-shipping';
import type { TrackingInfo } from '@/types/shipping';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { format } from 'date-fns';
import { Package, MapPin } from 'lucide-react';

const statusVariant: Record<string, 'default' | 'secondary' | 'success' | 'destructive'> = {
  pending: 'secondary',
  label_created: 'secondary',
  picked_up: 'default',
  in_transit: 'default',
  out_for_delivery: 'default',
  delivered: 'success',
  returned: 'destructive',
  failed: 'destructive',
};

export default function TrackingPage() {
  const { number } = useParams<{ number: string }>();
  const { data, isLoading, isError } = useTracking(number);

  if (isLoading) {
    return (
      <div className="mx-auto max-w-lg px-4 py-8">
        <Skeleton className="h-8 w-48 mb-4" />
        <Skeleton className="h-64 rounded-xl" />
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center">
        <Package className="h-12 w-12 mx-auto text-muted-foreground mb-3" />
        <h1 className="text-xl font-bold">Tracking not found</h1>
        <p className="text-muted-foreground mt-1 text-sm">
          No tracking information found for &quot;{number}&quot;
        </p>
      </div>
    );
  }

  const tracking = data as TrackingInfo;

  return (
    <div className="mx-auto max-w-lg px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold mb-2">Shipment Tracking</h1>
      <p className="text-sm text-muted-foreground mb-6">
        Tracking number: <span className="font-mono">{tracking.trackingNumber}</span>
      </p>

      <div className="rounded-xl border p-4 mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-muted-foreground">Carrier</span>
          <span className="text-sm font-medium">{tracking.carrier}</span>
        </div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-muted-foreground">Status</span>
          <Badge variant={statusVariant[tracking.status] ?? 'secondary'} className="capitalize">
            {tracking.status.replace(/_/g, ' ')}
          </Badge>
        </div>
        {tracking.estimatedDelivery && (
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Est. Delivery</span>
            <span className="text-sm font-medium">
              {format(new Date(tracking.estimatedDelivery), 'MMM d, yyyy')}
            </span>
          </div>
        )}
      </div>

      {tracking.events.length > 0 && (
        <div>
          <h2 className="font-semibold mb-4">Tracking History</h2>
          <div className="relative space-y-4">
            {tracking.events.map((event, idx) => (
              <div key={idx} className="flex gap-3">
                <div className="flex flex-col items-center">
                  <div className="h-3 w-3 rounded-full bg-primary" />
                  {idx < tracking.events.length - 1 && (
                    <div className="w-px flex-1 bg-border" />
                  )}
                </div>
                <div className="pb-4">
                  <p className="text-sm font-medium">{event.description}</p>
                  {event.location && (
                    <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                      <MapPin className="h-3 w-3" />
                      {event.location}
                    </p>
                  )}
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {format(new Date(event.timestamp), 'MMM d, yyyy h:mm a')}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
