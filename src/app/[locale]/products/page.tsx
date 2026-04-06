'use client';

import { useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useProducts } from '@/hooks/use-products';
import { useCategories } from '@/hooks/use-categories';
import { useBrands } from '@/hooks/use-brands';
import type { Product } from '@/types/product';
import type { Category } from '@/types/category';
import type { Brand } from '@/types/brand';
import { ProductGrid } from '@/components/product/product-grid';
import { Pagination } from '@/components/shared/pagination';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useTranslations } from 'next-intl';

const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'name_asc', label: 'Name: A-Z' },
  { value: 'name_desc', label: 'Name: Z-A' },
  { value: 'featured', label: 'Featured' },
];

function ProductsContent() {
  const t = useTranslations('nav');
  const tCommon = useTranslations('common');
  const router = useRouter();
  const searchParams = useSearchParams();
  const [filtersOpen, setFiltersOpen] = useState(false);

  const page = Number(searchParams.get('page') ?? '1');
  const q = searchParams.get('q') ?? '';
  const sort = searchParams.get('sort') ?? 'newest';
  const category = searchParams.get('category') ?? '';
  const brand = searchParams.get('brand') ?? '';
  const minPrice = searchParams.get('min_price') ?? '';
  const maxPrice = searchParams.get('max_price') ?? '';

  const { data, isLoading } = useProducts({
    page,
    limit: 16,
    q: q || undefined,
    sort: sort || undefined,
    category: category || undefined,
    brand: brand || undefined,
    min_price: minPrice || undefined,
    max_price: maxPrice || undefined,
  });

  const { data: categoriesData } = useCategories();
  const { data: brandsData } = useBrands();

  const products = (data?.data ?? []) as Product[];
  const pagination = data?.pagination;
  const categories = (categoriesData ?? []) as Category[];
  const brands = (brandsData ?? []) as Brand[];

  const updateParams = (updates: Record<string, string>) => {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(updates).forEach(([key, value]) => {
      if (value) params.set(key, value);
      else params.delete(key);
    });
    if (!updates.page) params.set('page', '1');
    router.push(`/products?${params.toString()}`);
  };

  const activeFilters =
    (category ? 1 : 0) + (brand ? 1 : 0) + (minPrice ? 1 : 0) + (maxPrice ? 1 : 0);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      {/* Top bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold">{t('products')}</h1>
          {pagination && (
            <p className="text-sm text-muted-foreground mt-1">
              {pagination.total} product{pagination.total !== 1 ? 's' : ''} found
            </p>
          )}
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          {/* Search */}
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder={t('search_placeholder')}
              className="pl-9"
              defaultValue={q}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  updateParams({ q: (e.target as HTMLInputElement).value });
                }
              }}
            />
          </div>

          {/* Sort */}
          <select
            value={sort}
            onChange={(e) => updateParams({ sort: e.target.value })}
            className="h-10 rounded-lg border bg-background px-3 text-sm"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>

          {/* Filter toggle */}
          <Button
            variant="outline"
            size="icon"
            onClick={() => setFiltersOpen(!filtersOpen)}
            className="relative"
          >
            <SlidersHorizontal className="h-4 w-4" />
            {activeFilters > 0 && (
              <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-primary text-[10px] text-primary-foreground flex items-center justify-center">
                {activeFilters}
              </span>
            )}
          </Button>
        </div>
      </div>

      <div className="flex gap-8">
        {/* Sidebar filters */}
        <aside
          className={cn(
            'w-56 shrink-0 space-y-6 hidden lg:block',
            filtersOpen && '!block',
          )}
        >
          {/* Categories */}
          <div>
            <h3 className="text-sm font-semibold mb-3">{t('categories')}</h3>
            <div className="space-y-1">
              <button
                onClick={() => updateParams({ category: '' })}
                className={cn(
                  'block w-full text-left px-2 py-1.5 text-sm rounded-md hover:bg-muted',
                  !category && 'bg-muted font-medium',
                )}
              >
                {t('browse_all_categories')}
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => updateParams({ category: cat.slug })}
                  className={cn(
                    'block w-full text-left px-2 py-1.5 text-sm rounded-md hover:bg-muted',
                    category === cat.slug && 'bg-muted font-medium',
                  )}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Brands */}
          <div>
            <h3 className="text-sm font-semibold mb-3">{t('brands')}</h3>
            <div className="space-y-1">
              <button
                onClick={() => updateParams({ brand: '' })}
                className={cn(
                  'block w-full text-left px-2 py-1.5 text-sm rounded-md hover:bg-muted',
                  !brand && 'bg-muted font-medium',
                )}
              >
                {t('brands')}
              </button>
              {brands.map((b) => (
                <button
                  key={b.id}
                  onClick={() => updateParams({ brand: b.slug })}
                  className={cn(
                    'block w-full text-left px-2 py-1.5 text-sm rounded-md hover:bg-muted',
                    brand === b.slug && 'bg-muted font-medium',
                  )}
                >
                  {b.name}
                </button>
              ))}
            </div>
          </div>

          {/* Price range */}
          <div>
            <h3 className="text-sm font-semibold mb-3">Price Range (&euro;)</h3>
            <div className="flex items-center gap-2">
              <Input
                type="number"
                placeholder="Min"
                defaultValue={minPrice}
                className="h-8 text-sm"
                onBlur={(e) => updateParams({ min_price: e.target.value })}
              />
              <span className="text-muted-foreground">-</span>
              <Input
                type="number"
                placeholder="Max"
                defaultValue={maxPrice}
                className="h-8 text-sm"
                onBlur={(e) => updateParams({ max_price: e.target.value })}
              />
            </div>
          </div>

          {activeFilters > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() =>
                updateParams({
                  category: '',
                  brand: '',
                  min_price: '',
                  max_price: '',
                  q: '',
                })
              }
            >
              <X className="mr-1 h-3 w-3" />
              {tCommon('remove')}
            </Button>
          )}
        </aside>

        {/* Product grid */}
        <div className="flex-1">
          <ProductGrid products={products} loading={isLoading} />

          {pagination && pagination.pages > 1 && (
            <div className="mt-8">
              <Pagination
                page={pagination.page}
                totalPages={pagination.pages}
                onPageChange={(p) => updateParams({ page: String(p) })}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense>
      <ProductsContent />
    </Suspense>
  );
}
