'use client';

import { useState } from 'react';
import { useProfile, useUpdateProfile, useChangePassword } from '@/hooks/use-account';
import type { Customer } from '@/types/customer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';

export default function ProfilePage() {
  const { data, isLoading } = useProfile();
  const updateProfile = useUpdateProfile();
  const changePassword = useChangePassword();

  const customer = data as Customer | undefined;

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [profileInit, setProfileInit] = useState(false);

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [pwSuccess, setPwSuccess] = useState(false);

  if (customer && !profileInit) {
    setFirstName(customer.first_name);
    setLastName(customer.last_name);
    setPhone(customer.phone ?? '');
    setProfileInit(true);
  }

  if (isLoading) {
    return (
      <div className="mx-auto max-w-lg px-4 py-8">
        <Skeleton className="h-8 w-32 mb-6" />
        <div className="space-y-3">
          <Skeleton className="h-10 rounded-lg" />
          <Skeleton className="h-10 rounded-lg" />
          <Skeleton className="h-10 rounded-lg" />
        </div>
      </div>
    );
  }

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile.mutate({
      first_name: firstName,
      last_name: lastName,
      phone: phone || undefined,
    });
  };

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    setPwSuccess(false);
    changePassword.mutate(
      { current_password: currentPassword, new_password: newPassword },
      {
        onSuccess: () => {
          setCurrentPassword('');
          setNewPassword('');
          setPwSuccess(true);
        },
      },
    );
  };

  return (
    <div className="mx-auto max-w-lg px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold mb-6">Profile</h1>

      <form onSubmit={handleProfileSave} className="space-y-4 mb-8">
        <h2 className="text-lg font-semibold">Personal Information</h2>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-sm font-medium mb-1 block">First Name</label>
            <Input value={firstName} onChange={(e) => setFirstName(e.target.value)} />
          </div>
          <div>
            <label className="text-sm font-medium mb-1 block">Last Name</label>
            <Input value={lastName} onChange={(e) => setLastName(e.target.value)} />
          </div>
        </div>
        <div>
          <label className="text-sm font-medium mb-1 block">Email</label>
          <Input value={customer?.email ?? ''} disabled />
          <p className="text-xs text-muted-foreground mt-1">
            Email cannot be changed
          </p>
        </div>
        <div>
          <label className="text-sm font-medium mb-1 block">Phone</label>
          <Input value={phone} onChange={(e) => setPhone(e.target.value)} />
        </div>

        {updateProfile.isSuccess && (
          <p className="text-sm text-success">Profile updated successfully</p>
        )}

        <Button type="submit" loading={updateProfile.isPending}>
          Save Changes
        </Button>
      </form>

      <form onSubmit={handlePasswordChange} className="space-y-4">
        <h2 className="text-lg font-semibold">Change Password</h2>
        <div>
          <label className="text-sm font-medium mb-1 block">Current Password</label>
          <Input
            type="password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            required
          />
        </div>
        <div>
          <label className="text-sm font-medium mb-1 block">New Password</label>
          <Input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
            minLength={8}
          />
        </div>

        {changePassword.isError && (
          <p className="text-sm text-destructive">
            Failed. Current password may be incorrect.
          </p>
        )}
        {pwSuccess && (
          <p className="text-sm text-success">Password changed successfully</p>
        )}

        <Button type="submit" variant="outline" loading={changePassword.isPending}>
          Change Password
        </Button>
      </form>
    </div>
  );
}
