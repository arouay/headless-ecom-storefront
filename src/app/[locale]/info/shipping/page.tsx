'use client';

import { useTranslations } from 'next-intl';
import { Truck, Clock, Package } from 'lucide-react';

export default function ShippingPage() {
  const t = useTranslations('info');

  return (
    <>
      <h1 className="text-3xl font-bold font-[family-name:var(--font-display)] mb-4">{t('shipping_title')}</h1>
      <p className="text-muted-foreground mb-10 leading-relaxed">{t('shipping_intro')}</p>

      <div className="space-y-8">
        <section className="rounded-xl border p-6">
          <div className="flex items-center gap-3 mb-3">
            <Clock className="h-5 w-5 text-primary" />
            <h2 className="text-lg font-semibold">{t('shipping_processing')}</h2>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">{t('shipping_processing_desc')}</p>
        </section>

        <section className="rounded-xl border p-6">
          <div className="flex items-center gap-3 mb-3">
            <Truck className="h-5 w-5 text-primary" />
            <h2 className="text-lg font-semibold">{t('shipping_delivery')}</h2>
          </div>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>{t('shipping_delivery_eu')}</li>
            <li>{t('shipping_delivery_us')}</li>
            <li>{t('shipping_delivery_intl')}</li>
          </ul>
        </section>

        <section className="rounded-xl border p-6">
          <div className="flex items-center gap-3 mb-3">
            <Package className="h-5 w-5 text-primary" />
            <h2 className="text-lg font-semibold">{t('shipping_free')}</h2>
          </div>
        </section>
      </div>
    </>
  );
}
