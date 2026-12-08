import React, { useMemo, useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { BellRing, ChevronLeft, ChevronRight, MessageSquare } from 'lucide-react';
import { api } from '../lib/api';
import type { Appointment, SmsLog } from '../types';
import { Card, CardBody, CardHeader } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';

export function CalendarPage() {
  const qc = useQueryClient();
  const [monthOffset, setMonthOffset] = useState(0);
  const [cronResult, setCronResult] = useState<string | null>(null);
  const [runningCron, setRunningCron] = useState(false);

  const { data: appointments = [] } = useQuery<Appointment[]>({
    queryKey: ['appointments'],
    queryFn: async () => (await api.get<Appointment[]>('/appointments')).data,
  });

  const { data: smsLogs = [] } = useQuery<SmsLog[]>({
    queryKey: ['sms-logs'],
    queryFn: async () => (await api.get<SmsLog[]>('/appointments/reminders/logs')).data,
  });

  const currentMonth = useMemo(() => {
    const d = new Date();
    return new Date(d.getFullYear(), d.getMonth() + monthOffset, 1);
  }, [monthOffset]);

  const daysInMonth = new Date(
    currentMonth.getFullYear(),
    currentMonth.getMonth() + 1,
    0,
  ).getDate();
  const startWeekday = currentMonth.getDay();

  const appointmentsByDay = useMemo(() => {
    const map: Record<number, Appointment[]> = {};
    for (const appt of appointments) {
      const dt = new Date(appt.scheduledDate);
      if (
        dt.getFullYear() === currentMonth.getFullYear() &&
        dt.getMonth() === currentMonth.getMonth()
      ) {
        const day = dt.getDate();
        map[day] = [...(map[day] ?? []), appt];
      }
    }
    return map;
  }, [appointments, currentMonth]);

  const handleRunReminders = async () => {
    setRunningCron(true);
    setCronResult(null);
    try {
      const { data } = await api.post<{
        upcomingRemindersSent: number;
        missedAlertsSent: number;
      }>('/appointments/reminders/run');
      setCronResult(
        `Dispatched ${data.upcomingRemindersSent} upcoming SMS reminder(s) and ${data.missedAlertsSent} missed-visit alert(s).`,
      );
      await qc.invalidateQueries({ queryKey: ['appointments'] });
      await qc.invalidateQueries({ queryKey: ['sms-logs'] });
    } catch {
      setCronResult('Sign in as ADMIN or CLINICIAN to trigger SMS reminders manually.');
    } finally {
      setRunningCron(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Appointments Calendar &amp; SMS Engine</h1>
          <p className="text-sm text-slate-500">
            Dynamic monthly clinic schedule and simulated Africa&apos;s Talking SMS/USSD reminders.
          </p>
        </div>
        <Button onClick={() => void handleRunReminders()} disabled={runningCron}>
          <BellRing className="h-4 w-4" />
          {runningCron ? 'Dispatching...' : 'Run SMS Reminders Now'}
        </Button>
      </div>

      {cronResult && (
        <div className="rounded-lg border border-teal-200 bg-teal-50 px-4 py-3 text-sm text-teal-900">
          {cronResult}
        </div>
      )}

      {/* Monthly Calendar Grid */}
      <Card>
        <CardHeader
          title={currentMonth.toLocaleDateString(undefined, { month: 'long', year: 'numeric' })}
          action={
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={() => setMonthOffset((m) => m - 1)}>
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="sm" onClick={() => setMonthOffset(0)}>
                Today
              </Button>
              <Button variant="outline" size="sm" onClick={() => setMonthOffset((m) => m + 1)}>
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          }
        />
        <CardBody>
          <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold text-slate-500">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
              <div key={d} className="py-2">
                {d}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1">
            {Array.from({ length: startWeekday }).map((_, i) => (
              <div key={`empty-${i}`} className="min-h-[84px] rounded-lg bg-slate-50/50" />
            ))}
            {Array.from({ length: daysInMonth }).map((_, idx) => {
              const day = idx + 1;
              const items = appointmentsByDay[day] ?? [];
              return (
                <div
                  key={day}
                  className="min-h-[84px] rounded-lg border border-slate-100 bg-white p-1.5"
                >
                  <div className="text-xs font-semibold text-slate-700">{day}</div>
                  <div className="mt-1 space-y-1">
                    {items.slice(0, 2).map((appt) => (
                      <div
                        key={appt.id}
                        className={`truncate rounded px-1.5 py-0.5 text-[10px] font-medium ${
                          appt.status === 'COMPLETED'
                            ? 'bg-emerald-50 text-emerald-800'
                            : appt.status === 'MISSED'
                            ? 'bg-rose-50 text-rose-800'
                            : 'bg-teal-50 text-teal-800'
                        }`}
                        title={`${appt.patient?.fullName ?? ''}: ${appt.title}`}
                      >
                        {appt.title}
                      </div>
                    ))}
                    {items.length > 2 && (
                      <div className="text-[10px] text-slate-500">+{items.length - 2} more</div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </CardBody>
      </Card>

      {/* Simulated Africa's Talking SMS Dispatch Log */}
      <Card>
        <CardHeader
          title="Recent SMS / USSD Reminder Dispatches"
          subtitle="Audit log from the @nestjs/schedule automated reminder engine"
        />
        <CardBody className="space-y-2.5">
          {smsLogs.length === 0 ? (
            <p className="text-sm text-slate-500">
              No SMS dispatches logged yet. Click &ldquo;Run SMS Reminders Now&rdquo; to trigger a batch.
            </p>
          ) : (
            smsLogs.slice(0, 10).map((log) => (
              <div
                key={log.id}
                className="flex flex-wrap items-start justify-between gap-2 rounded-lg border border-slate-100 bg-slate-50 p-3 text-xs"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2 font-semibold text-slate-900">
                    <MessageSquare className="h-3.5 w-3.5 text-brand-700" />
                    {log.phoneNumber}
                  </div>
                  <p className="text-slate-600">{log.message}</p>
                </div>
                <div className="text-right">
                  <Badge tone="emerald">{log.providerStatus}</Badge>
                  <p className="mt-1 text-[11px] text-slate-400">
                    {new Date(log.sentAt).toLocaleString()}
                  </p>
                </div>
              </div>
            ))
          )}
        </CardBody>
      </Card>
    </div>
  );
}
