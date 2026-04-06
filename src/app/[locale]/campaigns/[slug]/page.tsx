'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { useCampaign } from '@/hooks/use-campaigns';
import type { CampaignWithProducts } from '@/types/campaign';
import { formatCurrency } from '@/lib/utils';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';

export default function CampaignDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { data, isLoading } = useCampaign(slug);

  if (isLoading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-8">
        <Skeleton className="h-64 rounded-xl mb-6" />
        <Skeleton className="h-8 w-48 mb-4" />
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="aspect-square rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 text-center">
        <p className="text-lg font-medium">Campaign not found</p>
        <Link href="/campaigns">
          <Button variant="outline" className="mt-4">Back to Campaigns</Button>
        </Link>
      </div>
    );
  }

  const campaign = data as CampaignWithProducts;

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      {campaign.banner_image_url && (
        <div className="relative aspect-[3/1] rounded-xl overflow-hidden mb-8">
          <Image
            src={campaign.banner_image_url}
            alt={campaign.name}
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
        </div>
      )}

      <h1 className="text-3xl font-bold mb-2">{campaign.name}</h1>
      {campaign.description && (
        <p className="text-muted-foreground max-w-2xl mb-8">
          {campaign.description}
        </p>
      )}

      {campaign.products.length === 0 ? (
        <p className="text-center py-12 text-muted-foreground">
          No products in this campaign yet
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
          {campaign.products.map((product) => (
            <Link
              key={product.product_id}
              href={`/products/${product.slug}`}
              className="group overflow-hidden rounded-xl border bg-card hover:shadow-lg transition-shadow"
            >
              <div className="relative aspect-square overflow-hidden bg-muted">
                {product.primary_image_url ? (
                  <Image
                    src={product.primary_image_url}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  />
                ) : (
                  <div className="h-full flex items-center justify-center text-muted-foreground">
                    No image
                  </div>
                )}
              </div>
              <div className="p-4">
                <h3 className="text-sm font-medium line-clamp-2 group-hover:text-primary transition-colors">
                  {product.name}
                </h3>
                <p className="text-sm font-semibold mt-1">
                  {formatCurrency(product.base_price)}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
