'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useBrands } from '@/hooks/use-brands';
import type { Brand } from '@/types/brand';
import { Skeleton } from '@/components/ui/skeleton';

export default function BrandsPage() {
  const { data, isLoading } = useBrands();
  const brands = (data ?? []) as Brand[];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold mb-6">All Brands</h1>

      {isLoading ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <Skeleton key={i} className="h-32 rounded-xl" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {brands.map((brand) => (
            <Link
              key={brand.id}
              href={`/brands/${brand.slug}`}
              className="group flex flex-col items-center justify-center p-6 rounded-xl border hover:shadow-lg hover:border-primary/30 transition-all"
            >
              {brand.logo_url ? (
                <div className="relative h-16 w-32">
                  <Image
                    src={brand.logo_url}
                    alt={brand.name}
                    fill
                    className="object-contain"
                    sizes="128px"
                  />
                </div>
              ) : (
                <span className="text-lg font-bold text-muted-foreground group-hover:text-primary transition-colors">
                  {brand.name}
                </span>
              )}
              <p className="text-sm font-medium mt-3 group-hover:text-primary transition-colors">
                {brand.name}
              </p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
