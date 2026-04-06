'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { useBrand } from '@/hooks/use-brands';
import { useProducts } from '@/hooks/use-products';
import type { Brand } from '@/types/brand';
import type { Product } from '@/types/product';
import { ProductGrid } from '@/components/product/product-grid';
import { Skeleton } from '@/components/ui/skeleton';

export default function BrandPage() {
  const { slug } = useParams<{ slug: string }>();
  const { data: brand, isLoading: brandLoading } = useBrand(slug);
  const { data: productsData, isLoading } = useProducts({ brand: slug, limit: 20 });

  const b = brand as Brand | undefined;
  const products = (productsData?.data ?? []) as Product[];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
        <Link href="/" className="hover:text-foreground">Home</Link>
        <span>/</span>
        <Link href="/brands" className="hover:text-foreground">Brands</Link>
        <span>/</span>
        <span className="text-foreground">{b?.name ?? slug}</span>
      </nav>

      {brandLoading ? (
        <Skeleton className="h-8 w-48 mb-6" />
      ) : (
        <div className="mb-6">
          <h1 className="text-2xl font-bold">{b?.name}</h1>
          {b?.description && (
            <p className="text-muted-foreground mt-1">{b.description}</p>
          )}
        </div>
      )}

      <ProductGrid products={products} loading={isLoading} />
    </div>
  );
}
