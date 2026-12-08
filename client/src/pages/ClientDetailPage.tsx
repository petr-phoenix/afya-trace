import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowLeft, CheckCircle2, Clock, Pill, XCircle } from 'lucide-react';
import { api } from '../lib/api';
import { submitWithOfflineFallback } from '../lib/offlineQueue';
import { logAdherenceSchema, type LogAdherenceFormValues } from '../lib/validation';
import type { AppointmentStatus, ClientRecord } from '../types';
import { Card, CardBody, CardHeader } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';

export function ClientDetailPage() {
  const { id } = useParams<{ id: string }>();
  const qc = useQueryClient();
  const [notice, setNotice] = useState<string | null>(null);

  const { data: client, isLoading } = useQuery<ClientRecord>({
    queryKey: ['client-detail', id],
    queryFn: async () => (await api.get<ClientRecord>(`/clients/${id}`)).data,
    enabled: Boolean(id),
  });

  const adherenceForm = useForm<LogAdherenceFormValues>({
    resolver: zodResolver(logAdherenceSchema),
    defaultValues: {
      medicationName: 'Iron & Folic Acid (IFAS)',
      dosage: '1 tablet daily',
      taken: true,
      scheduledFor: new Date().toISOString().split('T')[0],
    },
  });

  const updateVisitStatus = async (appointmentId: string, status: AppointmentStatus) => {
    const res = await submitWithOfflineFallback({
      label: `Mark appointment ${status}`,
      method: 'PATCH',
      url: `/appointments/${appointmentId}/status`,
      payload: { status },
    });
    if (res.queued) {
      setNotice('Offline: Appointment update queued for automatic sync.');
    } else {
      await qc.invalidateQueries({ queryKey: ['client-detail', id] });
    }
  };

  const onLogAdherence = async (values: LogAdherenceFormValues) => {
    const res = await submitWithOfflineFallback({
      label: `Log adherence: ${values.medicationName}`,
      method: 'POST',
      url: `/patients/${id}/adherence`,
      payload: values,
    });
    adherenceForm.reset({
      medicationName: values.medicationName,
      dosage: values.dosage,
      taken: true,
      scheduledFor: new Date().toISOString().split('T')[0],
    });
    if (res.queued) {
      setNotice('Offline: Adherence record queued for automatic sync.');
    } else {
      setNotice('Medication adherence recorded.');
      await qc.invalidateQueries({ queryKey: ['client-detail', id] });
    }
  };

  if (isLoading || !client) {
    return <div className="py-12 text-center text-sm text-slate-500">Loading patient timeline...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link
            to="/clients"
            className="mb-2 inline-flex items-center gap-1 text-xs font-medium text-brand-700 hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Patients
          </Link>
          <h1 className="text-2xl font-bold text-slate-900">{client.fullName}</h1>
          <p className="text-sm text-slate-500">
            {client.category?.name} • {client.phoneNumber} • {client.clinic?.name ?? 'Unassigned clinic'}
          </p>
        </div>
        <Badge tone={client.patientType === 'INFANT' ? 'sky' : 'teal'}>{client.patientType}</Badge>
      </div>

      {notice && (
        <div className="rounded-lg border border-teal-200 bg-teal-50 px-4 py-2.5 text-sm text-teal-900">
          {notice}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Dynamic Immunization / Prenatal Timeline */}
        <Card className="lg:col-span-2">
          <CardHeader
            title="Immunization & Prenatal Visit Timeline"
            subtitle="Auto-generated clinical milestones with one-click status updates"
          />
          <CardBody>
            <ol className="relative space-y-6 border-l border-slate-200 pl-6">
              {(client.appointments ?? []).map((appt) => {
                const isDone = appt.status === 'COMPLETED';
                const isMissed = appt.status === 'MISSED';
                return (
                  <li key={appt.id} className="relative">
                    <span
                      className={`absolute -left-[33px] flex h-5 w-5 items-center justify-center rounded-full ring-4 ring-white ${
                        isDone
                          ? 'bg-emerald-500 text-white'
                          : isMissed
                          ? 'bg-rose-500 text-white'
                          : 'bg-amber-400 text-white'
                      }`}
                    >
                      {isDone ? (
                        <CheckCircle2 className="h-3 w-3" />
                      ) : isMissed ? (
                        <XCircle className="h-3 w-3" />
                      ) : (
                        <Clock className="h-3 w-3" />
                      )}
                    </span>

                    <div className="flex flex-wrap items-start justify-between gap-2 rounded-lg border border-slate-100 bg-slate-50/70 p-3.5">
                      <div>
                        <p className="font-semibold text-slate-900">{appt.title}</p>
                        <p className="text-xs text-slate-500">
                          Scheduled: {new Date(appt.scheduledDate).toLocaleDateString()}
                          {appt.reminderSent ? ' • SMS Reminder Sent' : ''}
                        </p>
                        {appt.notes && <p className="mt-1 text-xs text-slate-600">{appt.notes}</p>}
                      </div>

                      <div className="flex items-center gap-2">
                        <Badge tone={isDone ? 'emerald' : isMissed ? 'rose' : 'amber'}>
                          {appt.status}
                        </Badge>
                        {appt.status !== 'COMPLETED' && (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => void updateVisitStatus(appt.id, 'COMPLETED')}
                          >
                            Mark Completed
                          </Button>
                        )}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          </CardBody>
        </Card>

        {/* Medicine Adherence Panel */}
        <Card>
          <CardHeader title="Medicine Adherence" subtitle="Track daily doses (works offline)" />
          <CardBody className="space-y-5">
            <form onSubmit={adherenceForm.handleSubmit(onLogAdherence)} className="space-y-3">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">Medication</label>
                <input
                  {...adherenceForm.register('medicationName')}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">Dosage</label>
                <input
                  {...adherenceForm.register('dosage')}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">Date</label>
                <input
                  type="date"
                  {...adherenceForm.register('scheduledFor')}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <label className="flex items-center gap-2 text-xs text-slate-700">
                <input type="checkbox" {...adherenceForm.register('taken')} />
                Dose taken as prescribed
              </label>
              <Button type="submit" size="sm" className="w-full">
                <Pill className="h-3.5 w-3.5" />
                Log Dose
              </Button>
            </form>

            <div className="space-y-2 border-t border-slate-100 pt-4">
              <p className="text-xs font-semibold uppercase text-slate-500">Recent Logs</p>
              {(client.adherenceLogs ?? []).length === 0 ? (
                <p className="text-xs text-slate-500">No adherence logs recorded yet.</p>
              ) : (
                (client.adherenceLogs ?? []).map((log) => (
                  <div
                    key={log.id}
                    className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 text-xs"
                  >
                    <div>
                      <p className="font-medium text-slate-800">{log.medicationName}</p>
                      <p className="text-slate-500">
                        {new Date(log.scheduledFor).toLocaleDateString()} • {log.dosage}
                      </p>
                    </div>
                    <Badge tone={log.taken ? 'emerald' : 'rose'}>
                      {log.taken ? 'Taken' : 'Missed'}
                    </Badge>
                  </div>
                ))
              )}
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
