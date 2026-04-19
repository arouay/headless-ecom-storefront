'use client';

import { useTranslations } from 'next-intl';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';

export default function ContactPage() {
  const t = useTranslations('info');

  const items = [
    { icon: Mail, label: t('contact_email'), value: 'hello@zowevi.com' },
    { icon: Phone, label: t('contact_phone'), value: '+33 1 00 00 00 00' },
    { icon: MapPin, label: t('contact_address'), value: 'Paris, France' },
    { icon: Clock, label: t('contact_hours'), value: t('contact_hours_desc') },
  ];

  return (
    <>
      <h1 className="text-3xl font-bold font-[family-name:var(--font-display)] mb-4">{t('contact_title')}</h1>
      <p className="text-muted-foreground mb-10 leading-relaxed">{t('contact_intro')}</p>

      <div className="grid gap-6 sm:grid-cols-2">
        {items.map((item) => (
          <div key={item.label} className="rounded-xl border p-6">
            <div className="flex items-center gap-3 mb-2">
              <item.icon className="h-5 w-5 text-primary" />
              <h2 className="font-semibold">{item.label}</h2>
            </div>
            <p className="text-sm text-muted-foreground">{item.value}</p>
          </div>
        ))}
      </div>
    </>
  );
}
