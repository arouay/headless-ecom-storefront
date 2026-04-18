'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '@/hooks/use-cart';
import { useAddresses } from '@/hooks/use-account';
import { useShippingRates, usePlaceOrder } from '@/hooks/use-checkout';
import { useAuthStore } from '@/stores/auth-store';
import type { Address } from '@/types/customer';
import type { ShippingRate } from '@/types/shipping';
import { formatCurrency, cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { toast } from '@/components/ui/toaster';
import Link from 'next/link';
import { MapPin, Truck, CreditCard, Check, ShoppingBag, Lock, ArrowLeft } from 'lucide-react';
import { useTranslations } from 'next-intl';

type Step = 'address' | 'shipping' | 'payment';

export default function CheckoutPage() {
  const router = useRouter();
  const t = useTranslations('checkout');
  const tCart = useTranslations('cart');
  const tNav = useTranslations('nav');
  const tAuth = useTranslations('auth');
  const tCommon = useTranslations('common');
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const customer = useAuthStore((s) => s.customer);
  const { data: cart } = useCart();
  const { data: addressesData } = useAddresses();
  const shippingRatesMutation = useShippingRates();
  const placeOrder = usePlaceOrder();

  const [step, setStep] = useState<Step>('address');
  const [shippingAddressId, setShippingAddressId] = useState('');
  const [billingAddressId, setBillingAddressId] = useState('');
  const [sameBilling, setSameBilling] = useState(true);
  const [shippingRates, setShippingRates] = useState<ShippingRate[]>([]);
  const [selectedRateId, setSelectedRateId] = useState('');
  const [paymentProvider, setPaymentProvider] = useState('stripe');
  const [email, setEmail] = useState(customer?.email ?? '');
  const [phone, setPhone] = useState('');

  const addresses = (addressesData ?? []) as Address[];
  const shippingAddresses = addresses.filter((a) => a.type === 'shipping');
  const billingAddresses = addresses.filter((a) => a.type === 'billing');
  const items = cart?.items ?? [];

  useEffect(() => {
    if (shippingAddresses.length > 0 && !shippingAddressId) {
      const defaultAddr = shippingAddresses.find((a) => a.is_default) ?? shippingAddresses[0];
      setShippingAddressId(defaultAddr.id);
    }
  }, [shippingAddresses, shippingAddressId]);

  useEffect(() => {
    if (billingAddresses.length > 0 && !billingAddressId) {
      const defaultAddr = billingAddresses.find((a) => a.is_default) ?? billingAddresses[0];
      setBillingAddressId(defaultAddr.id);
    }
  }, [billingAddresses, billingAddressId]);

  if (!isAuthenticated) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center">
        <div className="h-16 w-16 rounded-2xl bg-muted flex items-center justify-center mx-auto mb-5">
          <Lock className="h-7 w-7 text-muted-foreground" />
        </div>
        <h1 className="text-2xl font-bold font-[family-name:var(--font-display)]">{tAuth('login_title')}</h1>
        <Link href="/auth/login">
          <Button className="mt-6 rounded-xl" size="lg">{tAuth('sign_in')}</Button>
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center">
        <div className="h-16 w-16 rounded-2xl bg-muted flex items-center justify-center mx-auto mb-5">
          <ShoppingBag className="h-7 w-7 text-muted-foreground" />
        </div>
        <h1 className="text-2xl font-bold font-[family-name:var(--font-display)]">{tCart('empty')}</h1>
        <Link href="/products">
          <Button className="mt-6 rounded-xl" size="lg">{tNav('products')}</Button>
        </Link>
      </div>
    );
  }

  const handleAddressNext = () => {
    if (!shippingAddressId) return;
    const addr = addresses.find((a) => a.id === shippingAddressId);
    if (!addr) return;

    const totalWeight = items.reduce((sum, item) => sum + item.quantity * 500, 0);
    shippingRatesMutation.mutate(
      { country_code: addr.country_code, weight_grams: totalWeight },
      {
        onSuccess: (rates) => {
          setShippingRates(rates);
          if (rates.length > 0) setSelectedRateId(rates[0].id);
          setStep('shipping');
        },
      },
    );
  };

  const handlePlaceOrder = () => {
    if (!cart || !selectedRateId || !shippingAddressId) return;
    const billing = sameBilling ? shippingAddressId : billingAddressId;
    if (!billing) return;

    placeOrder.mutate(
      {
        cart_id: cart.id,
        shipping_address_id: shippingAddressId,
        billing_address_id: billing,
        shipping_rate_id: selectedRateId,
        payment_provider: paymentProvider,
        customer_email: email || customer?.email || '',
        customer_phone: phone || undefined,
      },
      {
        onSuccess: (result) => {
          toast('success', 'Order created! Proceeding to payment...');
          router.push(`/checkout/payment/${result.orderId}?provider=${paymentProvider}`);
        },
        onError: () => {
          toast('error', 'Failed to place order. Please try again.');
        },
      },
    );
  };

  const formatAddr = (a: Address) =>
    `${a.first_name} ${a.last_name}, ${a.address_line1}, ${a.city} ${a.postal_code}`;

  const steps: { key: Step; label: string; icon: typeof MapPin }[] = [
    { key: 'address', label: t('shipping_address'), icon: MapPin },
    { key: 'shipping', label: t('shipping_method'), icon: Truck },
    { key: 'payment', label: t('payment_method'), icon: CreditCard },
  ];

  const stepOrder: Step[] = ['address', 'shipping', 'payment'];
  const currentIdx = stepOrder.indexOf(step);

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold font-[family-name:var(--font-display)]">{t('title')}</h1>
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <Lock className="h-3 w-3" />
          Secure checkout
        </div>
      </div>

      {/* Step indicator */}
      <div className="flex items-center gap-2 mb-10">
        {steps.map((s, idx) => (
          <div key={s.key} className="flex items-center gap-2 flex-1">
            {idx > 0 && (
              <div className={cn('h-px flex-1', idx <= currentIdx ? 'bg-primary' : 'bg-border')} />
            )}
            <div
              className={cn(
                'flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all',
                s.key === step
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : idx < currentIdx
                    ? 'bg-primary/10 text-primary'
                    : 'bg-muted text-muted-foreground',
              )}
            >
              {idx < currentIdx ? <Check className="h-4 w-4" /> : <s.icon className="h-4 w-4" />}
              <span className="hidden sm:inline">{s.label}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          {/* Step: Address */}
          {step === 'address' && (
            <div className="space-y-5">
              <h2 className="text-lg font-semibold font-[family-name:var(--font-display)]">{t('shipping_address')}</h2>
              {shippingAddresses.length === 0 ? (
                <div className="p-6 rounded-2xl border text-center">
                  <p className="text-sm text-muted-foreground mb-3">{t('no_addresses')}</p>
                  <Link href="/account/addresses">
                    <Button variant="outline" size="sm" className="rounded-xl">{tCommon('save')}</Button>
                  </Link>
                </div>
              ) : (
                <div className="space-y-2">
                  {shippingAddresses.map((addr) => (
                    <button
                      key={addr.id}
                      onClick={() => setShippingAddressId(addr.id)}
                      className={cn(
                        'w-full text-left p-4 rounded-2xl border transition-all',
                        shippingAddressId === addr.id
                          ? 'border-primary bg-primary/5 ring-1 ring-primary/20'
                          : 'hover:border-primary/30',
                      )}
                    >
                      <p className="text-sm font-medium">{formatAddr(addr)}</p>
                      {addr.is_default && <Badge variant="secondary" className="mt-1.5 rounded-lg">Default</Badge>}
                    </button>
                  ))}
                </div>
              )}

              {!sameBilling && (
                <>
                  <h2 className="text-lg font-semibold font-[family-name:var(--font-display)] mt-6">{t('billing_address')}</h2>
                  <div className="space-y-2">
                    {billingAddresses.map((addr) => (
                      <button
                        key={addr.id}
                        onClick={() => setBillingAddressId(addr.id)}
                        className={cn(
                          'w-full text-left p-4 rounded-2xl border transition-all',
                          billingAddressId === addr.id
                            ? 'border-primary bg-primary/5 ring-1 ring-primary/20'
                            : 'hover:border-primary/30',
                        )}
                      >
                        <p className="text-sm font-medium">{formatAddr(addr)}</p>
                      </button>
                    ))}
                  </div>
                </>
              )}

              <label className="flex items-center gap-2.5 text-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={sameBilling}
                  onChange={(e) => setSameBilling(e.target.checked)}
                  className="rounded"
                />
                Billing address same as shipping
              </label>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label className="text-sm font-medium">{tAuth('email')}</label>
                  <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="rounded-xl" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium">{tAuth('phone')}</label>
                  <Input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+33..." className="rounded-xl" />
                </div>
              </div>

              <Button onClick={handleAddressNext} disabled={!shippingAddressId} loading={shippingRatesMutation.isPending} className="rounded-xl">
                {t('shipping_method')}
              </Button>
            </div>
          )}

          {/* Step: Shipping */}
          {step === 'shipping' && (
            <div className="space-y-5">
              <h2 className="text-lg font-semibold font-[family-name:var(--font-display)]">{t('shipping_method')}</h2>
              {shippingRates.length === 0 ? (
                <p className="text-sm text-muted-foreground p-6 rounded-2xl border text-center">
                  No shipping rates available for your address
                </p>
              ) : (
                <div className="space-y-2">
                  {shippingRates.map((rate) => (
                    <button
                      key={rate.id}
                      onClick={() => setSelectedRateId(rate.id)}
                      className={cn(
                        'w-full text-left p-4 rounded-2xl border flex items-center justify-between transition-all',
                        selectedRateId === rate.id
                          ? 'border-primary bg-primary/5 ring-1 ring-primary/20'
                          : 'hover:border-primary/30',
                      )}
                    >
                      <div>
                        <p className="text-sm font-medium">{rate.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {rate.estimated_days_min}-{rate.estimated_days_max} business days
                        </p>
                      </div>
                      <span className="font-bold">{formatCurrency(rate.price)}</span>
                    </button>
                  ))}
                </div>
              )}
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setStep('address')} className="rounded-xl">
                  <ArrowLeft className="mr-1 h-4 w-4" /> {tCommon('back')}
                </Button>
                <Button onClick={() => setStep('payment')} disabled={!selectedRateId} className="rounded-xl">
                  {t('payment_method')}
                </Button>
              </div>
            </div>
          )}

          {/* Step: Payment */}
          {step === 'payment' && (
            <div className="space-y-5">
              <h2 className="text-lg font-semibold font-[family-name:var(--font-display)]">{t('payment_method')}</h2>
              <div className="space-y-2">
                {[
                  { id: 'stripe', label: 'Credit Card (Stripe)', icon: CreditCard },
                  { id: 'paypal', label: 'PayPal', icon: CreditCard },
                ].map((provider) => (
                  <button
                    key={provider.id}
                    onClick={() => setPaymentProvider(provider.id)}
                    className={cn(
                      'w-full text-left p-4 rounded-2xl border flex items-center gap-3 transition-all',
                      paymentProvider === provider.id
                        ? 'border-primary bg-primary/5 ring-1 ring-primary/20'
                        : 'hover:border-primary/30',
                    )}
                  >
                    <div className="h-10 w-10 rounded-xl bg-muted flex items-center justify-center">
                      <provider.icon className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <span className="text-sm font-medium">{provider.label}</span>
                  </button>
                ))}
              </div>

              {placeOrder.isError && (
                <div className="rounded-xl bg-destructive/10 border border-destructive/20 p-3">
                  <p className="text-sm text-destructive">Failed to place order. Please try again.</p>
                </div>
              )}

              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setStep('shipping')} className="rounded-xl">
                  <ArrowLeft className="mr-1 h-4 w-4" /> {tCommon('back')}
                </Button>
                <Button onClick={handlePlaceOrder} loading={placeOrder.isPending} className="rounded-xl" size="lg">
                  <Lock className="mr-2 h-4 w-4" />
                  {t('place_order')}
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Order summary sidebar */}
        <div className="rounded-2xl border p-5 h-fit space-y-3 sticky top-24">
          <h3 className="font-semibold font-[family-name:var(--font-display)]">{t('order_summary')}</h3>
          <div className="space-y-2.5 max-h-48 overflow-y-auto">
            {items.map((item) => (
              <div key={item.id} className="flex justify-between text-sm">
                <span className="text-muted-foreground line-clamp-1 flex-1 pr-2">
                  {item.product_name} <span className="text-foreground font-medium">x{item.quantity}</span>
                </span>
                <span className="font-medium shrink-0">{formatCurrency(item.unit_price * item.quantity)}</span>
              </div>
            ))}
          </div>
          <div className="border-t pt-2.5 flex justify-between text-sm">
            <span className="text-muted-foreground">{t('subtotal')}</span>
            <span className="font-medium">{formatCurrency(cart?.subtotal ?? 0)}</span>
          </div>
          {selectedRateId && shippingRates.length > 0 && (
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">{t('shipping')}</span>
              <span className="font-medium">
                {formatCurrency(shippingRates.find((r) => r.id === selectedRateId)?.price ?? 0)}
              </span>
            </div>
          )}
          <div className="border-t pt-2.5 space-y-1.5">
            <div className="flex justify-between items-baseline">
              <span className="font-semibold">{t('total')}</span>
              <span className="text-xl font-bold">
                {formatCurrency(
                  (cart?.subtotal ?? 0) + (shippingRates.find((r) => r.id === selectedRateId)?.price ?? 0),
                )}
              </span>
            </div>
            <p className="text-xs text-muted-foreground text-right">
              {t('vat_included', { amount: t('vat') })}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
