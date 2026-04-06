'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useRegister } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from '@/components/ui/toaster';
import { Eye, EyeOff } from 'lucide-react';
import { useTranslations } from 'next-intl';

export default function RegisterPage() {
  const router = useRouter();
  const t = useTranslations('auth');
  const register = useRegister();
  const [form, setForm] = useState({
    first_name: '',
    last_name: '',
    email: '',
    password: '',
    phone: '',
  });
  const [showPassword, setShowPassword] = useState(false);

  const update = (field: string, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    register.mutate(
      { ...form, phone: form.phone || undefined },
      {
        onSuccess: () => {
          toast('success', 'Welcome to Souk Maison! Your account has been created.');
          router.push('/account');
        },
      },
    );
  };

  return (
    <div className="min-h-[calc(100vh-200px)] flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary mb-4">
            <span className="text-primary-foreground font-bold text-lg font-[family-name:var(--font-display)]">S</span>
          </div>
          <h1 className="text-2xl font-bold font-[family-name:var(--font-display)]">{t('register_title')}</h1>
          <p className="text-muted-foreground mt-1">
            {t('register_subtitle')}
          </p>
        </div>

        <div className="rounded-2xl border bg-card p-6 shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-sm font-medium mb-1.5 block">{t('first_name')}</label>
                <Input
                  value={form.first_name}
                  onChange={(e) => update('first_name', e.target.value)}
                  required
                  className="rounded-xl"
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-1.5 block">{t('last_name')}</label>
                <Input
                  value={form.last_name}
                  onChange={(e) => update('last_name', e.target.value)}
                  required
                  className="rounded-xl"
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-medium mb-1.5 block">{t('email')}</label>
              <Input
                type="email"
                value={form.email}
                onChange={(e) => update('email', e.target.value)}
                placeholder="you@example.com"
                required
                className="rounded-xl"
              />
            </div>

            <div>
              <label className="text-sm font-medium mb-1.5 block">{t('phone')}</label>
              <Input
                type="tel"
                value={form.phone}
                onChange={(e) => update('phone', e.target.value)}
                placeholder="+33..."
                className="rounded-xl"
              />
            </div>

            <div>
              <label className="text-sm font-medium mb-1.5 block">{t('password')}</label>
              <div className="relative">
                <Input
                  type={showPassword ? 'text' : 'password'}
                  value={form.password}
                  onChange={(e) => update('password', e.target.value)}
                  required
                  minLength={8}
                  className="rounded-xl pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {register.isError && (
              <div className="rounded-xl bg-destructive/10 border border-destructive/20 p-3">
                <p className="text-sm text-destructive">
                  {t('register_error')}
                </p>
              </div>
            )}

            <Button type="submit" className="w-full rounded-xl" size="lg" loading={register.isPending}>
              {t('create_account')}
            </Button>
          </form>
        </div>

        <p className="text-center text-sm text-muted-foreground mt-6">
          {t('have_account')}{' '}
          <Link href="/auth/login" className="text-primary font-medium hover:underline">
            {t('sign_in_link')}
          </Link>
        </p>
      </div>
    </div>
  );
}
