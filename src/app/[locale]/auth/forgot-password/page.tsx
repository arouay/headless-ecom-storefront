'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useForgotPassword } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function ForgotPasswordPage() {
  const forgotPassword = useForgotPassword();
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    forgotPassword.mutate({ email });
  };

  return (
    <div className="min-h-[calc(100vh-200px)] flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary mb-4">
            <span className="text-primary-foreground font-bold text-lg font-[family-name:var(--font-display)]">S</span>
          </div>
          <h1 className="text-2xl font-bold font-[family-name:var(--font-display)]">Forgot your password?</h1>
          <p className="text-muted-foreground mt-1">
            Enter your email and we&apos;ll send you a reset link
          </p>
        </div>

        <div className="rounded-2xl border bg-card p-6 shadow-sm">
          {forgotPassword.isSuccess ? (
            <div className="text-center py-4">
              <div className="h-12 w-12 rounded-xl bg-success/10 flex items-center justify-center mx-auto mb-4">
                <span className="text-success text-xl">&#10003;</span>
              </div>
              <p className="font-medium text-success">Check your email</p>
              <p className="text-sm text-muted-foreground mt-1">
                If an account exists with that email, we&apos;ve sent a reset link.
              </p>
              <Link href="/auth/login">
                <Button variant="outline" className="mt-6 rounded-xl">Back to Sign In</Button>
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-1.5 block">Email</label>
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  className="rounded-xl"
                />
              </div>

              <Button type="submit" className="w-full rounded-xl" size="lg" loading={forgotPassword.isPending}>
                Send Reset Link
              </Button>

              <p className="text-center text-sm text-muted-foreground">
                <Link href="/auth/login" className="text-primary hover:underline">
                  Back to Sign In
                </Link>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
