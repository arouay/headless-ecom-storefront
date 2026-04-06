'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useCampaigns } from '@/hooks/use-campaigns';
import type { Campaign } from '@/types/campaign';
import { Skeleton } from '@/components/ui/skeleton';
import { format } from 'date-fns';

export default function CampaignsPage() {
  const { data, isLoading } = useCampaigns();
  const campaigns = (data ?? []) as Campaign[];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold mb-6">Campaigns</h1>

      {isLoading ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="aspect-[16/9] rounded-xl" />
          ))}
        </div>
      ) : campaigns.length === 0 ? (
        <p className="text-center py-16 text-muted-foreground">
          No active campaigns at the moment
        </p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {campaigns.map((campaign) => (
            <Link
              key={campaign.id}
              href={`/campaigns/${campaign.slug}`}
              className="group overflow-hidden rounded-xl border hover:shadow-lg transition-shadow"
            >
              {campaign.banner_image_url ? (
                <div className="relative aspect-[16/9]">
                  <Image
                    src={campaign.banner_image_url}
                    alt={campaign.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
              ) : (
                <div className="aspect-[16/9] bg-gradient-to-br from-primary/20 to-secondary/20" />
              )}
              <div className="p-4">
                <h3 className="font-semibold group-hover:text-primary transition-colors">
                  {campaign.name}
                </h3>
                {campaign.description && (
                  <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                    {campaign.description}
                  </p>
                )}
                <p className="text-xs text-muted-foreground mt-2">
                  {format(new Date(campaign.starts_at), 'MMM d')}
                  {campaign.ends_at && ` - ${format(new Date(campaign.ends_at), 'MMM d, yyyy')}`}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
