'use client';

import { useTranslations } from 'next-intl';

export default function FaqPage() {
  const t = useTranslations('info');

  const faqs = [
    { q: t('faq_materials_q'), a: t('faq_materials_a') },
    { q: t('faq_care_q'), a: t('faq_care_a') },
    { q: t('faq_order_q'), a: t('faq_order_a') },
    { q: t('faq_custom_q'), a: t('faq_custom_a') },
  ];

  return (
    <>
      <h1 className="text-3xl font-bold font-[family-name:var(--font-display)] mb-10">{t('faq_title')}</h1>

      <div className="space-y-6">
        {faqs.map((faq, i) => (
          <details key={i} className="group rounded-xl border p-5">
            <summary className="flex cursor-pointer items-center justify-between font-medium">
              {faq.q}
              <span className="ml-4 text-muted-foreground transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
          </details>
        ))}
      </div>
    </>
  );
}
