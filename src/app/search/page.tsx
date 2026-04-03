'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { useProducts } from '@/hooks/use-products';
import type { Product } from '@/types/product';
import { ProductGrid } from '@/components/product/product-grid';
import { Pagination } from '@/components/shared/pagination';
import { Search } from 'lucide-react';

function SearchContent() {
  const searchParams = useSearchParams();
  const q = searchParams.get('q') ?? '';
  const page = Number(searchParams.get('page') ?? '1');

  const { data, isLoading } = useProducts({ q: q || undefined, page, limit: 16 });

  const products = (data?.data ?? []) as Product[];
  const pagination = data?.pagination;

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">
          {q ? `Results for "${q}"` : 'Search'}
        </h1>
        {pagination && (
          <p className="text-sm text-muted-foreground mt-1">
            {pagination.total} product{pagination.total !== 1 ? 's' : ''} found
          </p>
        )}
      </div>

      {!q ? (
        <div className="flex flex-col items-center py-16 text-muted-foreground">
          <Search className="h-12 w-12 mb-4" />
          <p className="font-medium">Enter a search term</p>
          <p className="text-sm mt-1">Use the search bar to find products</p>
        </div>
      ) : (
        <>
          <ProductGrid products={products} loading={isLoading} />
          {pagination && pagination.pages > 1 && (
            <div className="mt-8">
              <Pagination
                page={pagination.page}
                totalPages={pagination.pages}
                onPageChange={(p) => {
                  const params = new URLSearchParams(searchParams.toString());
                  params.set('page', String(p));
                  window.history.pushState(null, '', `/search?${params.toString()}`);
                }}
              />
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense>
      <SearchContent />
    </Suspense>
  );
}
