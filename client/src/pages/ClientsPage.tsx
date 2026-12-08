import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ChevronRight, Plus, Search, UserPlus } from 'lucide-react';
import { api } from '../lib/api';
import { submitWithOfflineFallback } from '../lib/offlineQueue';
import { createClientSchema, type CreateClientFormValues } from '../lib/validation';
import { useDebounce } from '../hooks/useDebounce';
import { useAuth } from '../context/AuthContext';
import type { ClientCategory, Clinic, PaginatedClientsResponse } from '../types';
import { Button } from '../components/ui/Button';
import { Card, CardBody } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';

export function ClientsPage() {
  const { user } = useAuth();
  const qc = useQueryClient();
  const [search, setSearch] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [page, setPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const debouncedSearch = useDebounce(search, 300);

  const { data: categories = [] } = useQuery<ClientCategory[]>({
    queryKey: ['client-categories'],
    queryFn: async () => (await api.get<ClientCategory[]>('/patients/categories')).data,
  });

  const { data: clinics = [] } = useQuery<Clinic[]>({
    queryKey: ['clinics'],
    queryFn: async () => (await api.get<Clinic[]>('/inventory/clinics')).data,
  });

  const { data: clientsRes, isLoading } = useQuery<PaginatedClientsResponse>({
    queryKey: ['clients', { categoryId, search: debouncedSearch, page }],
    queryFn: async () => {
      const res = await api.get<PaginatedClientsResponse>('/clients', {
        params: {
          categoryId: categoryId || undefined,
          search: debouncedSearch || undefined,
          page,
          limit: 10,
        },
      });
      return res.data;
    },
  });

  const form = useForm<CreateClientFormValues>({
    resolver: zodResolver(createClientSchema),
    defaultValues: {
      fullName: '',
      phoneNumber: '+2547',
      dateOfBirth: '',
      patientType: 'MATERNAL',
      expectedDeliveryDate: '',
      categoryId: '',
      clinicId: '',
    },
  });

  const onSubmit = async (values: CreateClientFormValues) => {
    const payload = {
      ...values,
      expectedDeliveryDate: values.expectedDeliveryDate || undefined,
      clinicId: values.clinicId || undefined,
    };

    const result = await submitWithOfflineFallback({
      label: `Register client: ${values.fullName}`,
      method: 'POST',
      url: '/clients',
      payload,
    });

    setModalOpen(false);
    form.reset();

    if (result.queued) {
      setFeedback(
        `Offline mode: "${values.fullName}" was queued locally and will auto-sync when connectivity returns.`,
      );
    } else {
      setFeedback(
        `"${values.fullName}" registered with an auto-generated immunization/prenatal schedule.`,
      );
      await qc.invalidateQueries({ queryKey: ['clients'] });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Patients &amp; Clients</h1>
          <p className="text-sm text-slate-500">
            Live search, category filtering, and automated KEPI/ANC schedule enrollment.
          </p>
        </div>
        {user && (
          <Button onClick={() => setModalOpen(true)}>
            <Plus className="h-4 w-4" />
            Register Patient
          </Button>
        )}
      </div>

      {feedback && (
        <div className="rounded-lg border border-teal-200 bg-teal-50 px-4 py-3 text-sm text-teal-900">
          {feedback}
        </div>
      )}

      {/* Search & Category Filter Bar */}
      <Card>
        <CardBody className="space-y-4">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Live search by patient name or phone number..."
              className="w-full rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-sm focus:border-brand-600 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setCategoryId('');
                setPage(1);
              }}
              className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                categoryId === ''
                  ? 'bg-brand-700 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              All Categories
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setCategoryId(cat.id);
                  setPage(1);
                }}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                  categoryId === cat.id
                    ? 'bg-brand-700 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {cat.name}
                {cat._count ? ` (${cat._count.patients})` : ''}
              </button>
            ))}
          </div>
        </CardBody>
      </Card>

      {/* Client Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-5 py-3">Client Name</th>
                <th className="px-5 py-3">Category</th>
                <th className="px-5 py-3">Phone</th>
                <th className="px-5 py-3">Clinic</th>
                <th className="px-5 py-3">Scheduled Visits</th>
                <th className="px-5 py-3 text-right">Timeline</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {isLoading ? (
                <tr>
                  <td colSpan={6} className="px-5 py-8 text-center text-slate-500">
                    Loading clients...
                  </td>
                </tr>
              ) : !clientsRes || clientsRes.data.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-8 text-center text-slate-500">
                    No matching patients found.
                  </td>
                </tr>
              ) : (
                clientsRes.data.map((client) => (
                  <tr key={client.id} className="hover:bg-slate-50">
                    <td className="px-5 py-3.5 font-medium text-slate-900">{client.fullName}</td>
                    <td className="px-5 py-3.5">
                      <Badge tone={client.patientType === 'INFANT' ? 'sky' : 'teal'}>
                        {client.category?.name ?? client.patientType}
                      </Badge>
                    </td>
                    <td className="px-5 py-3.5 text-slate-600">{client.phoneNumber}</td>
                    <td className="px-5 py-3.5 text-slate-600">{client.clinic?.name ?? '—'}</td>
                    <td className="px-5 py-3.5 text-slate-600">
                      {client._count?.appointments ?? 0} visits
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <Link
                        to={`/clients/${client.id}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-brand-700 hover:text-brand-900"
                      >
                        View Timeline
                        <ChevronRight className="h-4 w-4" />
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {clientsRes && clientsRes.meta.totalPages > 1 && (
          <div className="flex items-center justify-between border-t border-slate-100 px-5 py-3 text-xs text-slate-600">
            <span>
              Page {clientsRes.meta.page} of {clientsRes.meta.totalPages} ({clientsRes.meta.total}{' '}
              total)
            </span>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                disabled={page <= 1}
                onClick={() => setPage((p) => p - 1)}
              >
                Previous
              </Button>
              <Button
                variant="outline"
                size="sm"
                disabled={page >= clientsRes.meta.totalPages}
                onClick={() => setPage((p) => p + 1)}
              >
                Next
              </Button>
            </div>
          </div>
        )}
      </Card>

      {/* Register Client Modal with Strict Zod Validation & Offline Queue */}
      <Modal open={modalOpen} title="Register Patient / Client" onClose={() => setModalOpen(false)}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700">Full Name</label>
            <input
              {...form.register('fullName')}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            {form.formState.errors.fullName && (
              <p className="mt-1 text-xs text-rose-600">{form.formState.errors.fullName.message}</p>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">Phone Number</label>
              <input
                {...form.register('phoneNumber')}
                placeholder="+254712345678"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
              {form.formState.errors.phoneNumber && (
                <p className="mt-1 text-xs text-rose-600">
                  {form.formState.errors.phoneNumber.message}
                </p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">Date of Birth</label>
              <input
                type="date"
                {...form.register('dateOfBirth')}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
              {form.formState.errors.dateOfBirth && (
                <p className="mt-1 text-xs text-rose-600">
                  {form.formState.errors.dateOfBirth.message}
                </p>
              )}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">Care Category</label>
              <select
                {...form.register('categoryId')}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              >
                <option value="">Select category...</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
              {form.formState.errors.categoryId && (
                <p className="mt-1 text-xs text-rose-600">
                  {form.formState.errors.categoryId.message}
                </p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">Patient Type</label>
              <select
                {...form.register('patientType')}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              >
                <option value="MATERNAL">Maternal</option>
                <option value="INFANT">Infant</option>
              </select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">
                Expected Delivery Date (if pregnant)
              </label>
              <input
                type="date"
                {...form.register('expectedDeliveryDate')}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">Clinic</label>
              <select
                {...form.register('clinicId')}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              >
                <option value="">Select clinic...</option>
                {clinics.map((clinic) => (
                  <option key={clinic.id} value={clinic.id}>
                    {clinic.name} ({clinic.subCounty})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={form.formState.isSubmitting}>
              <UserPlus className="h-4 w-4" />
              Save &amp; Generate Schedule
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
