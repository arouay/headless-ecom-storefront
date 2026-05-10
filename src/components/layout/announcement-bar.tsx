'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { useAnnouncements } from '@/hooks/use-announcements';

export function AnnouncementBar() {
  const t = useTranslations('nav');
  const { data, isLoading } = useAnnouncements();
  const [index, setIndex] = useState(0);

  const items = data ?? [];

  // Cycle through announcements at each item's configured interval
  useEffect(() => {
    if (items.length <= 1) return;
    const current = items[index];
    const delay = current?.cycle_interval_ms ?? 5000;
    const timer = setTimeout(() => {
      setIndex((i) => (i + 1) % items.length);
    }, delay);
    return () => clearTimeout(timer);
  }, [index, items]);

  // Reset index if list shrinks below current index
  useEffect(() => {
    if (index >= items.length && items.length > 0) {
      setIndex(0);
    }
  }, [items.length, index]);

  // Fallback to the static i18n string while loading or if no announcements exist
  if (isLoading || items.length === 0) {
    return (
      <div className="bg-accent text-accent-foreground text-center text-xs py-2.5 px-4 font-medium tracking-wide">
        {t('announcement')}
      </div>
    );
  }

  const current = items[index];

  return (
    <div className="bg-accent text-accent-foreground text-xs py-2.5 px-4 font-medium tracking-wide overflow-hidden relative h-9">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={current.id}
          initial={{ x: '100%', opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: '-100%', opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          className="absolute inset-0 flex items-center justify-center text-center"
        >
          {current.message}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
