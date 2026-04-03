'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { useCategory, useCategoryProducts } from '@/hooks/use-categories';
import type { Category } from '@/types/category';
import type { Product } from '@/types/product';
import { ProductGrid } from '@/components/product/product-grid';
import { Pagination } from '@/components/shared/pagination';
import { Skeleton } from '@/components/ui/skeleton';

export default function CategoryPage() {
  const { slug } = useParams<{ slug: string }>();
  const { data: category, isLoading: catLoading } = useCategory(slug);
  const [page, setPage] = useState(1);
  const { data: productsData, isLoading } = useCategoryProducts(slug, {
    page,
    limit: 16,
  });

  const products = (productsData?.data ?? []) as Product[];
  const pagination = productsData?.pagination;
  const cat = category as Category | undefined;

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
        <Link href="/" className="hover:text-foreground">Home</Link>
        <span>/</span>
        <Link href="/categories" className="hover:text-foreground">Categories</Link>
        <span>/</span>
        <span className="text-foreground">{cat?.name ?? slug}</span>
      </nav>

      {catLoading ? (
        <Skeleton className="h-8 w-48 mb-6" />
      ) : (
        <div className="mb-6">
          <h1 className="text-2xl font-bold">{cat?.name}</h1>
          {cat?.description && (
            <p className="text-muted-foreground mt-1">{cat.description}</p>
          )}
        </div>
      )}

      <ProductGrid products={products} loading={isLoading} />

      {pagination && pagination.pages > 1 && (
        <div className="mt-8">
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
