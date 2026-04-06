'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useFeaturedProducts } from '@/hooks/use-products';
import { useCategories } from '@/hooks/use-categories';
import { useCampaigns } from '@/hooks/use-campaigns';
import type { Product } from '@/types/product';
import type { Category } from '@/types/category';
import type { Campaign } from '@/types/campaign';
import { ProductGrid } from '@/components/product/product-grid';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { ArrowRight, Truck, Shield, RotateCcw, Sparkles, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';

function HeroSection() {
  const t = useTranslations('home');

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-accent/8 via-primary/5 to-secondary/10">
      <div className="moroccan-pattern absolute inset-0" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-primary mb-4 px-3 py-1 rounded-full bg-primary/10">
              <Sparkles className="h-3.5 w-3.5" />
              {t('hero_badge')}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight font-[family-name:var(--font-display)]"
          >
            {t('hero_title_1')}
            <br />
            {t('hero_title_2')} <span className="text-primary">{t('hero_title_highlight')}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-lg text-muted-foreground max-w-lg leading-relaxed"
          >
            {t('hero_description')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <Link href="/products">
              <Button size="lg" className="rounded-xl">
                {t('explore')}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/campaigns">
              <Button variant="outline" size="lg" className="rounded-xl">
                {t('view_collections')}
              </Button>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-10 flex items-center gap-6 text-sm text-muted-foreground"
          >
            <div className="flex items-center gap-1">
              <div className="flex -space-x-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="h-4 w-4 fill-secondary text-secondary" />
                ))}
              </div>
              <span className="ml-1 font-medium text-foreground">4.9/5</span>
            </div>
            <span className="text-border">|</span>
            <span>{t('trusted_by')}</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function FeaturesBar() {
  const t = useTranslations('common');
  const tHome = useTranslations('home');

  const features = [
    { icon: Truck, label: t('free_shipping'), desc: t('free_shipping_threshold', { amount: '50€' }) },
    { icon: Shield, label: t('authentic'), desc: t('authentic_desc') },
    { icon: RotateCcw, label: t('easy_returns'), desc: t('easy_returns_desc') },
    { icon: Sparkles, label: tHome('curated_selection'), desc: tHome('curated_selection_desc') },
  ];

  return (
    <section className="border-b bg-card">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="flex items-center gap-3"
            >
              <div className="rounded-xl bg-primary/10 p-3">
                <f.icon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm font-semibold">{f.label}</p>
                <p className="text-xs text-muted-foreground">{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CategoriesSection() {
  const t = useTranslations('home');
  const tCommon = useTranslations('common');
  const { data, isLoading } = useCategories();
  const categories = ((data ?? []) as Category[]).slice(0, 6);

  if (isLoading) {
    return (
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Skeleton className="h-8 w-48 mb-8" />
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="aspect-square rounded-2xl" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (categories.length === 0) return null;

  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold font-[family-name:var(--font-display)]">
              {t('shop_by_category')}
            </h2>
            <p className="text-muted-foreground mt-1">{t('shop_by_category_desc')}</p>
          </div>
          <Link
            href="/categories"
            className="hidden sm:flex items-center gap-1 text-sm font-medium text-primary hover:underline"
          >
            {tCommon('view_all')} <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <Link
                href={`/categories/${cat.slug}`}
                className="group relative aspect-square rounded-2xl overflow-hidden bg-muted border hover:shadow-lg transition-all duration-300"
              >
                {cat.image_url ? (
                  <Image
                    src={cat.image_url}
                    alt={cat.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                  />
                ) : (
                  <div className="h-full bg-gradient-to-br from-primary/10 to-secondary/15" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <span className="absolute bottom-3 left-3 right-3 text-sm font-semibold text-white">
                  {cat.name}
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
        <Link
          href="/categories"
          className="flex sm:hidden items-center justify-center gap-1 text-sm font-medium text-primary mt-6 hover:underline"
        >
          {tCommon('view_all')} <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </section>
  );
}

function FeaturedProductsSection() {
  const t = useTranslations('home');
  const tNav = useTranslations('nav');
  const { data, isLoading } = useFeaturedProducts();
  const products = (data?.data ?? []) as Product[];

  return (
    <section className="py-16 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold font-[family-name:var(--font-display)]">
              {t('featured_treasures')}
            </h2>
            <p className="text-muted-foreground mt-1">
              {t('featured_treasures_desc')}
            </p>
          </div>
          <Link
            href="/products?sort=featured"
            className="hidden sm:flex items-center gap-1 text-sm font-medium text-primary hover:underline"
          >
            {tNav('shop_all')} <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <ProductGrid products={products} loading={isLoading} />
        <Link
          href="/products?sort=featured"
          className="flex sm:hidden items-center justify-center gap-1 text-sm font-medium text-primary mt-6 hover:underline"
        >
          {tNav('shop_all')} <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </section>
  );
}

function StoryBanner() {
  const t = useTranslations('home');

  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden bg-accent text-accent-foreground">
          <div className="moroccan-pattern absolute inset-0 opacity-30" />
          <div className="relative px-8 py-16 md:px-16 md:py-20 text-center max-w-2xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold font-[family-name:var(--font-display)] text-accent-foreground">
              {t('story_title')}
            </h2>
            <p className="mt-4 text-accent-foreground/80 leading-relaxed">
              {t('story_description')}
            </p>
            <Link href="/products" className="mt-6 inline-block">
              <Button size="lg" variant="secondary" className="rounded-xl">
                {t('discover_story')}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function CampaignsSection() {
  const t = useTranslations('home');
  const tCommon = useTranslations('common');
  const { data, isLoading } = useCampaigns();
  const campaigns = ((data ?? []) as Campaign[]).slice(0, 3);

  if (isLoading || campaigns.length === 0) return null;

  return (
    <section className="py-16 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold font-[family-name:var(--font-display)]">
              {t('curated_collections')}
            </h2>
            <p className="text-muted-foreground mt-1">
              {t('curated_collections_desc')}
            </p>
          </div>
          <Link
            href="/campaigns"
            className="hidden sm:flex items-center gap-1 text-sm font-medium text-primary hover:underline"
          >
            {tCommon('view_all')} <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {campaigns.map((campaign, i) => (
            <motion.div
              key={campaign.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <Link
                href={`/campaigns/${campaign.slug}`}
                className="group relative overflow-hidden rounded-2xl border bg-card hover:shadow-xl transition-all duration-300"
              >
                {campaign.banner_image_url ? (
                  <div className="relative aspect-[16/9]">
                    <Image
                      src={campaign.banner_image_url}
                      alt={campaign.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  </div>
                ) : (
                  <div className="aspect-[16/9] bg-gradient-to-br from-primary/15 to-secondary/20" />
                )}
                <div className="p-5">
                  <h3 className="font-semibold text-lg group-hover:text-primary transition-colors font-[family-name:var(--font-display)]">
                    {campaign.name}
                  </h3>
                  {campaign.description && (
                    <p className="text-sm text-muted-foreground mt-1.5 line-clamp-2">
                      {campaign.description}
                    </p>
                  )}
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-primary mt-3">
                    {t('shop_collection')} <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function NewsletterSection() {
  const t = useTranslations('home');

  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-lg mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold font-[family-name:var(--font-display)]">
            {t('newsletter_title')}
          </h2>
          <p className="text-muted-foreground mt-2">
            {t('newsletter_desc')}
          </p>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="mt-6 flex gap-2 max-w-md mx-auto"
          >
            <input
              type="email"
              placeholder={t('email_placeholder')}
              className="flex-1 h-12 rounded-xl border bg-background px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <Button size="lg" className="rounded-xl shrink-0">
              {t('subscribe')}
            </Button>
          </form>
          <p className="text-xs text-muted-foreground mt-3">
            {t('no_spam')}
          </p>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturesBar />
      <CategoriesSection />
      <FeaturedProductsSection />
      <StoryBanner />
      <CampaignsSection />
      <NewsletterSection />
    </>
  );
}
