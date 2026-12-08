import React from 'react';
import { useQuery } from '@tanstack/react-query';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { AlertTriangle, CheckCircle2, HeartPulse, ShieldCheck, Users } from 'lucide-react';
import { api } from '../lib/api';
import type { DashboardSummary } from '../types';
import { Card, CardBody, CardHeader } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';

const PIE_COLORS = ['#0f766e', '#0284c7', '#f59e0b'];

export function DashboardPage() {
  const { data, isLoading, isError } = useQuery<DashboardSummary>({
    queryKey: ['dashboard-summary'],
    queryFn: async () => {
      const res = await api.get<DashboardSummary>('/dashboard/summary');
      return res.data;
    },
  });

  if (isLoading) {
    return <div className="py-12 text-center text-sm text-slate-500">Loading community health metrics...</div>;
  }

  if (isError || !data) {
    return (
      <div className="rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-900">
        Unable to fetch live dashboard analytics. Verify the NestJS API is running and reachable at{' '}
        <code className="font-mono">{import.meta.env.VITE_API_URL || 'http://localhost:3000/api'}</code>.
      </div>
    );
  }

  const visitChartData = [
    { status: 'Completed', count: data.appointmentStatusBreakdown.COMPLETED },
    { status: 'Pending', count: data.appointmentStatusBreakdown.PENDING },
    { status: 'Missed', count: data.appointmentStatusBreakdown.MISSED },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Community Health Analytics</h1>
          <p className="text-sm text-slate-500">
            Anonymized SDG 3.1, 3.2 &amp; 3.8 indicators across local dispensaries — zero PII exposed.
          </p>
        </div>
        <Badge tone="teal">
          <ShieldCheck className="mr-1 h-3.5 w-3.5" />
          Privacy-Preserving Aggregate
        </Badge>
      </div>

      {/* KPI Row */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardBody className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-slate-500">Enrolled Clients</p>
              <p className="mt-1 text-2xl font-bold text-slate-900">{data.totals.enrolledClients}</p>
            </div>
            <div className="rounded-lg bg-brand-50 p-2.5 text-brand-700">
              <Users className="h-5 w-5" />
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardBody className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-slate-500">Infant Vaccination Coverage</p>
              <p className="mt-1 text-2xl font-bold text-emerald-700">
                {data.totals.vaccinationCoverageRate}%
              </p>
            </div>
            <div className="rounded-lg bg-emerald-50 p-2.5 text-emerald-700">
              <CheckCircle2 className="h-5 w-5" />
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardBody className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-slate-500">Medicine Adherence Rate</p>
              <p className="mt-1 text-2xl font-bold text-sky-700">
                {data.totals.medicineAdherenceRate}%
              </p>
            </div>
            <div className="rounded-lg bg-sky-50 p-2.5 text-sky-700">
              <HeartPulse className="h-5 w-5" />
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardBody className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-slate-500">Stock-Out / Low Alerts</p>
              <p className="mt-1 text-2xl font-bold text-rose-700">
                {data.inventoryHealth.outOfStockCount} / {data.inventoryHealth.lowStockCount}
              </p>
            </div>
            <div className="rounded-lg bg-rose-50 p-2.5 text-rose-700">
              <AlertTriangle className="h-5 w-5" />
            </div>
          </CardBody>
        </Card>
      </div>

      {/* Charts Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader
            title="Clinic Visit Outcomes"
            subtitle={`Overall visit completion rate: ${data.totals.visitCompletionRate}%`}
          />
          <CardBody className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={visitChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="status" tick={{ fontSize: 12 }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="count" fill="#0f766e" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardBody>
        </Card>

        <Card>
          <CardHeader
            title="Clients by Care Category"
            subtitle="Pregnant mothers, nursing mothers, and infants"
          />
          <CardBody className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data.clientsByCategory}
                  dataKey="count"
                  nameKey="category"
                  cx="50%"
                  cy="50%"
                  outerRadius={90}
                  label={({ category, count }) => `${category}: ${count}`}
                >
                  {data.clientsByCategory.map((entry, idx) => (
                    <Cell key={entry.category} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardBody>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader
            title="Enrolled Clients by Sub-County"
            subtitle="Regional clinic reach across Kiambu County"
          />
          <CardBody className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.clientsBySubCounty} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis type="number" allowDecimals={false} tick={{ fontSize: 12 }} />
                <YAxis type="category" dataKey="subCounty" width={110} tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="count" fill="#0284c7" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
