'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useWishlists, useCreateWishlist, useDeleteWishlist, useRemoveFromWishlist } from '@/hooks/use-wishlists';
import type { Wishlist } from '@/types/wishlist';
import { formatCurrency } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Heart, Plus, Trash2, X } from 'lucide-react';

export default function WishlistsPage() {
  const { data, isLoading } = useWishlists();
  const createWishlist = useCreateWishlist();
  const deleteWishlist = useDeleteWishlist();
  const removeItem = useRemoveFromWishlist();

  const wishlists = (data ?? []) as Wishlist[];

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">My Wishlists</h1>
        <Button
          size="sm"
          onClick={() => createWishlist.mutate({ name: 'My Wishlist' })}
          loading={createWishlist.isPending}
        >
          <Plus className="mr-1 h-4 w-4" />
          New Wishlist
        </Button>
      </div>

      {isLoading ? (
        <div className="space-y-4">
          {Array.from({ length: 2 }).map((_, i) => (
            <Skeleton key={i} className="h-32 rounded-xl" />
          ))}
        </div>
      ) : wishlists.length === 0 ? (
        <div className="text-center py-16">
          <Heart className="h-12 w-12 mx-auto text-muted-foreground mb-3" />
          <p className="font-medium">No wishlists yet</p>
          <p className="text-sm text-muted-foreground mt-1">
            Create a wishlist to save products for later
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {wishlists.map((wishlist) => (
            <div key={wishlist.id} className="rounded-xl border">
              <div className="flex items-center justify-between p-4 border-b">
                <h2 className="font-semibold">{wishlist.name}</h2>
                <button
                  onClick={() => deleteWishlist.mutate(wishlist.id)}
                  className="text-muted-foreground hover:text-destructive p-1"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>

              {wishlist.items.length === 0 ? (
                <p className="p-4 text-sm text-muted-foreground text-center">
                  No items in this wishlist
                </p>
              ) : (
                <div className="divide-y">
                  {wishlist.items.map((item) => (
                    <div key={item.id} className="flex items-center gap-3 p-4">
                      <div className="relative h-14 w-14 rounded-lg overflow-hidden bg-muted shrink-0">
                        {item.primary_image_url ? (
                          <Image
                            src={item.primary_image_url}
                            alt={item.product_name}
                            fill
                            className="object-cover"
                            sizes="56px"
                          />
                        ) : (
                          <div className="h-full flex items-center justify-center text-xs text-muted-foreground">
                            No img
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <Link
                          href={`/products/${item.product_slug}`}
                          className="text-sm font-medium hover:text-primary line-clamp-1"
                        >
                          {item.product_name}
                        </Link>
                        {item.variant_price != null && (
                          <p className="text-sm text-muted-foreground">
                            {formatCurrency(item.variant_price)}
                          </p>
                        )}
                      </div>
                      <button
                        onClick={() =>
                          removeItem.mutate({
                            wishlistId: wishlist.id,
                            itemId: item.id,
                          })
                        }
                        className="text-muted-foreground hover:text-destructive p-1"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
