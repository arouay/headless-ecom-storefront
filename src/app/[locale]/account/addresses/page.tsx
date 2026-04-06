'use client';

import { useState } from 'react';
import {
  useAddresses,
  useCreateAddress,
  useUpdateAddress,
  useDeleteAddress,
} from '@/hooks/use-account';
import type { Address, CreateAddressInput } from '@/types/customer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Plus, Pencil, Trash2, X } from 'lucide-react';
import { cn } from '@/lib/utils';

const emptyAddress: CreateAddressInput = {
  type: 'shipping',
  first_name: '',
  last_name: '',
  address_line1: '',
  city: '',
  province: '',
  postal_code: '',
  country_code: '',
  phone: '',
  is_default: false,
};

export default function AddressesPage() {
  const { data, isLoading } = useAddresses();
  const createAddress = useCreateAddress();
  const updateAddress = useUpdateAddress();
  const deleteAddress = useDeleteAddress();
  const [editing, setEditing] = useState<Address | null>(null);
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState<CreateAddressInput>(emptyAddress);

  const addresses = (data ?? []) as Address[];

  const update = (field: string, value: string | boolean) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const handleSave = () => {
    if (editing) {
      updateAddress.mutate(
        { id: editing.id, data: form },
        { onSuccess: () => { setEditing(null); setCreating(false); } },
      );
    } else {
      createAddress.mutate(form, {
        onSuccess: () => { setCreating(false); setForm(emptyAddress); },
      });
    }
  };

  const openEdit = (addr: Address) => {
    setEditing(addr);
    setCreating(true);
    setForm({
      type: addr.type,
      first_name: addr.first_name,
      last_name: addr.last_name,
      company: addr.company ?? '',
      address_line1: addr.address_line1,
      address_line2: addr.address_line2 ?? '',
      city: addr.city,
      province: addr.province,
      postal_code: addr.postal_code,
      country_code: addr.country_code,
      phone: addr.phone ?? '',
      is_default: addr.is_default,
    });
  };

  const isSaving = createAddress.isPending || updateAddress.isPending;

  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">My Addresses</h1>
        {!creating && (
          <Button
            size="sm"
            onClick={() => {
              setEditing(null);
              setForm(emptyAddress);
              setCreating(true);
            }}
          >
            <Plus className="mr-1 h-4 w-4" />
            Add
          </Button>
        )}
      </div>

      {creating && (
        <div className="mb-6 p-4 rounded-xl border space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold">
              {editing ? 'Edit Address' : 'New Address'}
            </h2>
            <button onClick={() => { setCreating(false); setEditing(null); }}>
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex gap-2">
            {(['shipping', 'billing'] as const).map((t) => (
              <button
                key={t}
                onClick={() => update('type', t)}
                className={cn(
                  'px-3 py-1.5 rounded-lg border text-sm capitalize',
                  form.type === t ? 'border-primary bg-primary/5' : '',
                )}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Input placeholder="First Name" value={form.first_name} onChange={(e) => update('first_name', e.target.value)} />
            <Input placeholder="Last Name" value={form.last_name} onChange={(e) => update('last_name', e.target.value)} />
          </div>
          <Input placeholder="Address Line 1" value={form.address_line1} onChange={(e) => update('address_line1', e.target.value)} />
          <Input placeholder="Address Line 2 (optional)" value={form.address_line2 ?? ''} onChange={(e) => update('address_line2', e.target.value)} />
          <div className="grid grid-cols-3 gap-3">
            <Input placeholder="City" value={form.city} onChange={(e) => update('city', e.target.value)} />
            <Input placeholder="Province" value={form.province} onChange={(e) => update('province', e.target.value)} />
            <Input placeholder="Postal Code" value={form.postal_code} onChange={(e) => update('postal_code', e.target.value)} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <select
              value={form.country_code}
              onChange={(e) => update('country_code', e.target.value)}
              className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            >
              <option value="">Select country</option>
              <option value="FR">France</option>
              <option value="DE">Germany</option>
              <option value="ES">Spain</option>
              <option value="IT">Italy</option>
              <option value="PT">Portugal</option>
              <option value="NL">Netherlands</option>
              <option value="BE">Belgium</option>
              <option value="AT">Austria</option>
              <option value="IE">Ireland</option>
              <option value="LU">Luxembourg</option>
              <option value="GR">Greece</option>
              <option value="PL">Poland</option>
              <option value="CZ">Czech Republic</option>
              <option value="SE">Sweden</option>
              <option value="DK">Denmark</option>
              <option value="FI">Finland</option>
              <option value="HR">Croatia</option>
              <option value="RO">Romania</option>
              <option value="BG">Bulgaria</option>
              <option value="HU">Hungary</option>
              <option value="SK">Slovakia</option>
              <option value="SI">Slovenia</option>
              <option value="LT">Lithuania</option>
              <option value="LV">Latvia</option>
              <option value="EE">Estonia</option>
              <option value="CY">Cyprus</option>
              <option value="MT">Malta</option>
            </select>
            <Input placeholder="Phone (optional)" value={form.phone ?? ''} onChange={(e) => update('phone', e.target.value)} />
          </div>

          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={form.is_default ?? false}
              onChange={(e) => update('is_default', e.target.checked)}
              className="rounded"
            />
            Set as default
          </label>

          <Button onClick={handleSave} loading={isSaving} size="sm">
            {editing ? 'Update' : 'Save'}
          </Button>
        </div>
      )}

      {isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 2 }).map((_, i) => (
            <Skeleton key={i} className="h-24 rounded-xl" />
          ))}
        </div>
      ) : addresses.length === 0 ? (
        <p className="text-center text-muted-foreground py-12">
          No addresses yet
        </p>
      ) : (
        <div className="space-y-3">
          {addresses.map((addr) => (
            <div key={addr.id} className="p-4 rounded-xl border">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Badge variant="secondary" className="capitalize text-xs">
                      {addr.type}
                    </Badge>
                    {addr.is_default && (
                      <Badge variant="success" className="text-xs">Default</Badge>
                    )}
                  </div>
                  <p className="text-sm font-medium">
                    {addr.first_name} {addr.last_name}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {addr.address_line1}
                    {addr.address_line2 ? `, ${addr.address_line2}` : ''}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {addr.city}, {addr.province} {addr.postal_code} — {addr.country_code}
                  </p>
                  {addr.phone && (
                    <p className="text-sm text-muted-foreground">{addr.phone}</p>
                  )}
                </div>
                <div className="flex gap-1">
                  <button
                    onClick={() => openEdit(addr)}
                    className="p-1.5 hover:bg-muted rounded-lg"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => deleteAddress.mutate(addr.id)}
                    className="p-1.5 hover:bg-muted rounded-lg text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
