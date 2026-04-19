'use client';

import { useTranslations } from 'next-intl';
import { FileText } from 'lucide-react';

export default function TermsPage() {
  const t = useTranslations('info');

  return (
    <>
      <div className="flex items-center gap-3 mb-4">
        <FileText className="h-7 w-7 text-primary" />
        <h1 className="text-3xl font-bold font-[family-name:var(--font-display)]">{t('terms_title')}</h1>
      </div>
      <p className="text-muted-foreground leading-relaxed">{t('terms_intro')}</p>
    </>
  );
}
