import React, { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertTriangle, ArrowRightLeft, MapPin, Plus } from 'lucide-react';
import { api } from '../lib/api';
import { submitWithOfflineFallback } from '../lib/offlineQueue';
import { upsertStockSchema, type UpsertStockFormValues } from '../lib/validation';
import type { Clinic, MedicationStock, NearbyStockResult, ReferralRecord } from '../types';
import { Card, CardBody, CardHeader } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';

export function InventoryPage() {
  const qc = useQueryClient();
  const [stockModalOpen, setStockModalOpen] = useState(false);
  const [nearbyResults, setNearbyResults] = useState<NearbyStockResult[]>([]);
  const [nearbyQueryLabel, setNearbyQueryLabel] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const { data: clinics = [] } = useQuery<Clinic[]>({
    queryKey: ['clinics'],
    queryFn: async () => (await api.get<Clinic[]>('/inventory/clinics')).data,
  });

  const { data: lowStock = [] } = useQuery<MedicationStock[]>({
    queryKey: ['low-stock'],
    queryFn: async () => (await api.get<MedicationStock[]>('/inventory/low-stock')).data,
  });

  const { data: referrals = [] } = useQuery<ReferralRecord[]>({
    queryKey: ['referrals'],
    queryFn: async () => (await api.get<ReferralRecord[]>('/inventory/referrals')).data,
  });

  const stockForm = useForm<UpsertStockFormValues>({
    resolver: zodResolver(upsertStockSchema),
    defaultValues: {
      clinicId: '',
      drugName: '',
      quantity: 0,
      unit: 'vials',
      lowStockThreshold: 15,
    },
  });

  const handleFindNearby = async (clinicId: string, drugName: string) => {
    const { data } = await api.get<NearbyStockResult[]>('/inventory/nearby-stock', {
      params: { clinicId, drugName },
    });
    setNearbyResults(data);
    setNearbyQueryLabel(drugName);
  };

  const onSaveStock = async (values: UpsertStockFormValues) => {
    const res = await submitWithOfflineFallback({
      label: `Update stock: ${values.drugName}`,
      method: 'POST',
      url: '/inventory/stock',
      payload: values,
    });
    setStockModalOpen(false);
    stockForm.reset();
    if (res.queued) {
      setNotice('Offline: Stock update queued for automatic sync.');
    } else {
      setNotice(`Updated ${values.drugName} stock level.`);
      await qc.invalidateQueries({ queryKey: ['clinics'] });
      await qc.invalidateQueries({ queryKey: ['low-stock'] });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Real-Time Clinic Stock &amp; Referral Board</h1>
          <p className="text-sm text-slate-500">
            Monitor essential vaccines and medicines and locate nearby stocked facilities.
          </p>
        </div>
        <Button onClick={() => setStockModalOpen(true)}>
          <Plus className="h-4 w-4" />
          Log / Update Stock
        </Button>
      </div>

      {notice && (
        <div className="rounded-lg border border-teal-200 bg-teal-50 px-4 py-3 text-sm text-teal-900">
          {notice}
        </div>
      )}

      {/* Low Stock & Stock-Out Alerts */}
      <Card>
        <CardHeader
          title="Low-Stock & Out-of-Stock Alerts"
          subtitle="Click 'Find Nearby Stock' to query stocked facilities by GPS distance"
        />
        <CardBody className="space-y-3">
          {lowStock.length === 0 ? (
            <p className="text-sm text-slate-500">All tracked clinic inventories are above threshold.</p>
          ) : (
            lowStock.map((item) => (
              <div
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 p-3.5"
              >
                <div className="flex items-start gap-3">
                  <AlertTriangle
                    className={`mt-0.5 h-4 w-4 ${
                      item.severity === 'OUT_OF_STOCK' ? 'text-rose-600' : 'text-amber-500'
                    }`}
                  />
                  <div>
                    <p className="font-semibold text-slate-900">
                      {item.drugName}{' '}
                      <Badge tone={item.severity === 'OUT_OF_STOCK' ? 'rose' : 'amber'}>
                        {item.severity === 'OUT_OF_STOCK' ? 'Out of Stock' : 'Low Stock'}
                      </Badge>
                    </p>
                    <p className="text-xs text-slate-500">
                      {item.clinic?.name} ({item.clinic?.subCounty}) • Remaining: {item.quantity}{' '}
                      {item.unit} (Threshold: {item.lowStockThreshold})
                    </p>
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => void handleFindNearby(item.clinicId, item.drugName)}
                >
                  <MapPin className="h-3.5 w-3.5" />
                  Find Nearby Stock
                </Button>
              </div>
            ))
          )}
        </CardBody>
      </Card>

      {/* Nearby Stocked Facilities Lookup Results */}
      {nearbyQueryLabel && (
        <Card>
          <CardHeader
            title={`Nearby Stocked Facilities for "${nearbyQueryLabel}"`}
            subtitle="Ranked by Haversine distance (km)"
          />
          <CardBody className="space-y-2">
            {nearbyResults.length === 0 ? (
              <p className="text-sm text-slate-500">
                No nearby facilities currently report available stock of {nearbyQueryLabel}.
              </p>
            ) : (
              nearbyResults.map((facility) => (
                <div
                  key={facility.clinicId}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-emerald-50/70 px-4 py-3 text-sm"
                >
                  <div>
                    <p className="font-semibold text-slate-900">{facility.clinicName}</p>
                    <p className="text-xs text-slate-600">
                      {facility.subCounty} • {facility.distanceKm} km away
                    </p>
                  </div>
                  <Badge tone="emerald">
                    {facility.availableQuantity} {facility.unit} available
                  </Badge>
                </div>
              ))
            )}
          </CardBody>
        </Card>
      )}

      {/* Active Referrals */}
      <Card>
        <CardHeader title="Inter-Facility Patient Referrals" />
        <CardBody className="space-y-2.5">
          {referrals.length === 0 ? (
            <p className="text-sm text-slate-500">No active referrals recorded.</p>
          ) : (
            referrals.map((ref) => (
              <div
                key={ref.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-100 bg-slate-50 p-3 text-xs"
              >
                <div className="flex items-center gap-2">
                  <ArrowRightLeft className="h-4 w-4 text-brand-700" />
                  <div>
                    <p className="font-semibold text-slate-900">
                      {ref.patient?.fullName} — {ref.drugName}
                    </p>
                    <p className="text-slate-500">
                      {ref.fromClinic?.name} → {ref.toClinic?.name}
                    </p>
                  </div>
                </div>
                <Badge tone="sky">{ref.status}</Badge>
              </div>
            ))
          )}
        </CardBody>
      </Card>

      {/* Update Stock Modal */}
      <Modal
        open={stockModalOpen}
        title="Log or Update Clinic Medication Stock"
        onClose={() => setStockModalOpen(false)}
      >
        <form onSubmit={stockForm.handleSubmit(onSaveStock)} className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700">Clinic</label>
            <select
              {...stockForm.register('clinicId')}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            >
              <option value="">Select clinic...</option>
              {clinics.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.subCounty})
                </option>
              ))}
            </select>
            {stockForm.formState.errors.clinicId && (
              <p className="mt-1 text-xs text-rose-600">
                {stockForm.formState.errors.clinicId.message}
              </p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700">
              Drug / Vaccine Name
            </label>
            <input
              {...stockForm.register('drugName')}
              placeholder="e.g. BCG Vaccine, Insulin, Artemether-Lumefantrine"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            {stockForm.formState.errors.drugName && (
              <p className="mt-1 text-xs text-rose-600">
                {stockForm.formState.errors.drugName.message}
              </p>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">Quantity</label>
              <input
                type="number"
                {...stockForm.register('quantity')}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">Unit</label>
              <input
                {...stockForm.register('unit')}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">
                Low Threshold
              </label>
              <input
                type="number"
                {...stockForm.register('lowStockThreshold')}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setStockModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Save Stock Level</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
