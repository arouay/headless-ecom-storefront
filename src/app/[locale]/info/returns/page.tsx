'use client';

import { useTranslations } from 'next-intl';
import { RotateCcw, ArrowRightLeft, ClipboardList } from 'lucide-react';

export default function ReturnsPage() {
  const t = useTranslations('info');

  return (
    <>
      <h1 className="text-3xl font-bold font-[family-name:var(--font-display)] mb-4">{t('returns_title')}</h1>
      <p className="text-muted-foreground mb-10 leading-relaxed">{t('returns_intro')}</p>

      <div className="space-y-8">
        <section className="rounded-xl border p-6">
          <div className="flex items-center gap-3 mb-3">
            <ClipboardList className="h-5 w-5 text-primary" />
            <h2 className="text-lg font-semibold">{t('returns_policy')}</h2>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">{t('returns_policy_desc')}</p>
        </section>

        <section className="rounded-xl border p-6">
          <div className="flex items-center gap-3 mb-3">
            <RotateCcw className="h-5 w-5 text-primary" />
            <h2 className="text-lg font-semibold">{t('returns_process')}</h2>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">{t('returns_process_desc')}</p>
        </section>

        <section className="rounded-xl border p-6">
          <div className="flex items-center gap-3 mb-3">
            <ArrowRightLeft className="h-5 w-5 text-primary" />
            <h2 className="text-lg font-semibold">{t('returns_exchanges')}</h2>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">{t('returns_exchanges_desc')}</p>
        </section>
      </div>
    </>
  );
}
