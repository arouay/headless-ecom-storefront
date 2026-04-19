'use client';

import { useTranslations } from 'next-intl';
import { Shield } from 'lucide-react';

export default function PrivacyPage() {
  const t = useTranslations('info');

  return (
    <>
      <div className="flex items-center gap-3 mb-4">
        <Shield className="h-7 w-7 text-primary" />
        <h1 className="text-3xl font-bold font-[family-name:var(--font-display)]">{t('privacy_title')}</h1>
      </div>
      <p className="text-muted-foreground leading-relaxed">{t('privacy_intro')}</p>
    </>
  );
}
