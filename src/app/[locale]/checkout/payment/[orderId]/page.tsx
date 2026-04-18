'use client';

import { useState, useEffect } from 'react';
import { useParams, useSearchParams, useRouter } from 'next/navigation';
import { Elements, PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { PayPalScriptProvider, PayPalButtons } from '@paypal/react-paypal-js';
import { getStripe } from '@/lib/stripe';
import { useCreatePaymentIntent, useCapturePayment } from '@/hooks/use-checkout';
import { useOrder } from '@/hooks/use-orders';
import { useMarketStore } from '@/stores/market-store';
import { formatCurrency } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from '@/components/ui/toaster';
import { Lock, CreditCard, ArrowLeft, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';

// ---------------------------------------------------------------------------
// Stripe Card Form (rendered inside <Elements>)
// ---------------------------------------------------------------------------
function StripeCardForm({ orderId, amount }: { orderId: string; amount: number }) {
  const stripe = useStripe();
  const elements = useElements();
  const router = useRouter();
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setProcessing(true);
    setError(null);

    const { error: confirmError } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/account/orders/${orderId}`,
      },
      redirect: 'if_required',
    });

    if (confirmError) {
      setError(confirmError.message ?? 'Payment failed. Please try again.');
      setProcessing(false);
    } else {
      toast('success', 'Payment successful!');
      router.push(`/account/orders/${orderId}`);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <PaymentElement options={{ layout: 'tabs' }} />

      {error && (
        <div className="rounded-xl bg-destructive/10 border border-destructive/20 p-3">
          <p className="text-sm text-destructive">{error}</p>
        </div>
      )}

      <Button
        type="submit"
        disabled={!stripe || !elements || processing}
        loading={processing}
        className="w-full rounded-xl"
        size="lg"
      >
        <Lock className="mr-2 h-4 w-4" />
        Pay {formatCurrency(amount)}
      </Button>
    </form>
  );
}

// ---------------------------------------------------------------------------
// Main Payment Page
// ---------------------------------------------------------------------------
export default function PaymentPage() {
  const { orderId, locale } = useParams<{ orderId: string; locale: string }>();
  const searchParams = useSearchParams();
  const router = useRouter();
  const t = useTranslations('account');
  const tCommon = useTranslations('common');
  const provider = searchParams.get('provider') || 'stripe';
  const { data: order, isLoading: orderLoading } = useOrder(orderId);
  const createIntent = useCreatePaymentIntent();
  const capturePayment = useCapturePayment();
  const { market } = useMarketStore();

  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [paypalOrderId, setPaypalOrderId] = useState<string | null>(null);

  // Create Stripe payment intent on mount
  useEffect(() => {
    if (provider !== 'stripe' || !orderId || clientSecret) return;

    createIntent.mutate(
      {
        orderId,
        provider: 'stripe',
        returnUrl: `${window.location.origin}/account/orders/${orderId}`,
        cancelUrl: `${window.location.origin}/checkout/payment/${orderId}?provider=stripe`,
      },
      {
        onSuccess: (data) => {
          setClientSecret(data.clientSecret ?? null);
        },
        onError: () => {
          toast('error', 'Failed to initialize payment. Please try again.');
        },
      },
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [orderId, provider]);

  if (orderLoading) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16">
        <Skeleton className="h-8 w-48 mb-6" />
        <Skeleton className="h-64 rounded-2xl" />
      </div>
    );
  }

  if (!order) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center">
        <p className="text-lg font-medium">{t('order_not_found')}</p>
        <Link href="/products">
          <Button variant="outline" className="mt-4 rounded-xl">{tCommon('back')}</Button>
        </Link>
      </div>
    );
  }

  const amount = order.grand_total;
  const currency = market?.currency_code?.toLowerCase() || 'eur';

  return (
    <div className="mx-auto max-w-lg px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <Link
            href="/checkout"
            className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-2"
          >
            <ArrowLeft className="mr-1 h-4 w-4" /> {tCommon('back')}
          </Link>
          <h1 className="text-2xl font-bold font-[family-name:var(--font-display)]">{t('complete_payment')}</h1>
        </div>
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <Lock className="h-3 w-3" />
          {t('secure_payment')}
        </div>
      </div>

      {/* Order summary */}
      <div className="rounded-2xl border p-5 mb-8 space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">{t('order_number', { number: order.order_number })}</span>
          <span className="text-sm font-medium">{t('items_count', { count: order.items?.length ?? 0 })}</span>
        </div>
        {order.tax_amount > 0 && (
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">{t('vat')}</span>
            <span>{formatCurrency(order.tax_amount)}</span>
          </div>
        )}
        <div className="border-t pt-2 flex items-center justify-between">
          <span className="font-semibold">{t('total')}</span>
          <span className="text-xl font-bold">{formatCurrency(amount)}</span>
        </div>
      </div>

      {/* Stripe Payment */}
      {provider === 'stripe' && (
        <div className="space-y-4">
          <div className="flex items-center gap-2 mb-4">
            <CreditCard className="h-5 w-5 text-muted-foreground" />
            <h2 className="text-lg font-semibold">{t('credit_card')}</h2>
          </div>

          {clientSecret ? (
            <Elements
              stripe={getStripe(locale)}
              options={{
                clientSecret,
                locale: locale as 'auto',
                appearance: {
                  theme: 'stripe',
                  variables: {
                    borderRadius: '12px',
                    fontFamily: 'system-ui, sans-serif',
                  },
                },
              }}
            >
              <StripeCardForm orderId={orderId} amount={amount} />
            </Elements>
          ) : createIntent.isError ? (
            <div className="rounded-xl bg-destructive/10 border border-destructive/20 p-4 text-center">
              <p className="text-sm text-destructive mb-3">Failed to initialize payment.</p>
              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  createIntent.mutate(
                    {
                      orderId,
                      provider: 'stripe',
                      returnUrl: `${window.location.origin}/account/orders/${orderId}`,
                    },
                    { onSuccess: (data) => setClientSecret(data.clientSecret ?? null) },
                  )
                }
                className="rounded-xl"
              >
                Retry
              </Button>
            </div>
          ) : (
            <div className="flex items-center justify-center py-12">
              <div className="h-8 w-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
            </div>
          )}
        </div>
      )}

      {/* PayPal Payment */}
      {provider === 'paypal' && (
        <div className="space-y-4">
          <h2 className="text-lg font-semibold mb-4">PayPal</h2>

          <PayPalScriptProvider
            options={{
              clientId: process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID || '',
              currency: currency.toUpperCase(),
              intent: 'capture',
            }}
          >
            <PayPalButtons
              fundingSource="paypal"
              style={{ layout: 'vertical', shape: 'rect', label: 'pay', height: 50 }}
              createOrder={async () => {
                const data = await createIntent.mutateAsync({
                  orderId,
                  provider: 'paypal',
                  returnUrl: `${window.location.origin}/account/orders/${orderId}`,
                  cancelUrl: `${window.location.origin}/checkout/payment/${orderId}?provider=paypal`,
                });
                const ppOrderId = data.payment.provider_payment_id;
                if (!ppOrderId) throw new Error('Failed to create PayPal order');
                setPaypalOrderId(ppOrderId);
                return ppOrderId;
              }}
              onApprove={async () => {
                try {
                  await capturePayment.mutateAsync(orderId);
                  toast('success', 'Payment successful!');
                  router.push(`/account/orders/${orderId}`);
                } catch {
                  toast('error', 'Failed to capture payment. Please contact support.');
                }
              }}
              onError={() => {
                toast('error', 'PayPal payment failed. Please try again.');
              }}
              onCancel={() => {
                toast('info', 'Payment cancelled.');
              }}
            />
          </PayPalScriptProvider>
        </div>
      )}

      {/* Trust signals */}
      <div className="mt-8 flex items-center justify-center gap-4 text-xs text-muted-foreground">
        <div className="flex items-center gap-1">
          <ShieldCheck className="h-4 w-4" />
          <span>SSL Encrypted</span>
        </div>
        <span className="text-border">|</span>
        <span>PCI DSS Compliant</span>
        <span className="text-border">|</span>
        <span>Secure Checkout</span>
      </div>
    </div>
  );
}
