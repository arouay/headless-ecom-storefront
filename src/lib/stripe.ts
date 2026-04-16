import { loadStripe, type Stripe } from '@stripe/stripe-js';

const publishableKey = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || '';

const stripeCache = new Map<string, Promise<Stripe | null>>();

export function getStripe(locale: string): Promise<Stripe | null> {
  const cached = stripeCache.get(locale);
  if (cached) return cached;

  const promise = loadStripe(publishableKey, { locale: locale as 'auto' });
  stripeCache.set(locale, promise);
  return promise;
}
