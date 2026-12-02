'use client';

import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import type { MonthlyIndicatorPoint } from '@/lib/indicators/get-indicators';

const visitsColor = '#0f766e';
const ancColor = '#0369a1';
const deliveryColor = '#b45309';
const birthColor = '#be123c';
const imciColor = '#6d28d9';
const reachedColor = '#0f766e';
const totalColor = '#94a3b8';

type NamedCount = { name: string; count: number };
type CoverageRow = { name: string; reached: number; total: number };

function ChartTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: { name: string; value: number; color: string }[];
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-md border bg-background p-3 text-sm shadow-md">
      <p className="mb-1 font-medium">{label}</p>
      {payload.map((entry) => (
        <p key={entry.name} style={{ color: entry.color }}>
          {entry.name}: {Number(entry.value).toLocaleString()}
        </p>
      ))}
    </div>
  );
}

function CoverageTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: { dataKey: string; value: number }[];
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  const reached = Number(
    payload.find((item) => item.dataKey === 'reached')?.value ?? 0
  );
  const total = Number(
    payload.find((item) => item.dataKey === 'total')?.value ?? 0
  );
  const share = total ? Math.round((reached / total) * 1000) / 10 : 0;
  return (
    <div className="rounded-md border bg-background p-3 text-sm shadow-md">
      <p className="font-medium">{label}</p>
      <p>
        {reached.toLocaleString()} of {total.toLocaleString()} ({share}%)
      </p>
    </div>
  );
}

export function IndicatorCharts({
  monthly,
  illnesses,
  coverage,
  familyPlanning,
}: {
  monthly: MonthlyIndicatorPoint[];
  illnesses: NamedCount[];
  coverage: CoverageRow[];
  familyPlanning: NamedCount[];
}) {
  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Outpatient visits by month</CardTitle>
          <CardDescription>
            Each GM visit, including repeat visits and IMCI recorded on the GM
            logbook.
          </CardDescription>
        </CardHeader>
        <CardContent className="h-[320px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={monthly} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip content={<ChartTooltip />} />
              <Line
                type="monotone"
                dataKey="visits"
                name="Visits"
                stroke={visitsColor}
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Maternal and child services by month</CardTitle>
          <CardDescription>
            ANC visits use the left scale. Deliveries, live births, and IMCI
            visits use the right scale.
          </CardDescription>
        </CardHeader>
        <CardContent className="h-[360px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={monthly} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis yAxisId="anc" tick={{ fontSize: 12 }} />
              <YAxis yAxisId="delivery" orientation="right" tick={{ fontSize: 12 }} />
              <Tooltip content={<ChartTooltip />} />
              <Legend />
              <Line
                yAxisId="anc"
                type="monotone"
                dataKey="anc"
                name="ANC visits"
                stroke={ancColor}
                strokeWidth={2}
                dot={false}
              />
              <Line
                yAxisId="delivery"
                type="monotone"
                dataKey="liveBirths"
                name="Live births"
                stroke={birthColor}
                strokeWidth={2}
                strokeDasharray="5 4"
                dot={false}
              />
              <Line
                yAxisId="delivery"
                type="monotone"
                dataKey="imci"
                name="IMCI visits"
                stroke={imciColor}
                strokeWidth={2}
                dot={false}
              />
              <Line
                yAxisId="delivery"
                type="monotone"
                dataKey="deliveries"
                name="Deliveries"
                stroke={deliveryColor}
                strokeWidth={3}
                dot={{ r: 3, fill: deliveryColor }}
                activeDot={{ r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="grid gap-4 xl:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Common illnesses</CardTitle>
            <CardDescription>
              Each person once in this period, from the GM logbook.
            </CardDescription>
          </CardHeader>
          <CardContent className="h-[360px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={illnesses}
                layout="vertical"
                margin={{ top: 8, right: 16, left: 8, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" />
                <XAxis type="number" tick={{ fontSize: 12 }} />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={150}
                  tick={{ fontSize: 12 }}
                />
                <Tooltip content={<ChartTooltip />} />
                <Bar dataKey="count" name="People" fill={visitsColor} radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Care coverage</CardTitle>
            <CardDescription>
              Reached compared with the group that indicator is measured against.
            </CardDescription>
          </CardHeader>
          <CardContent className="h-[360px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={coverage} margin={{ top: 8, right: 8, left: 0, bottom: 48 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" />
                <XAxis
                  dataKey="name"
                  interval={0}
                  angle={-25}
                  textAnchor="end"
                  height={70}
                  tick={{ fontSize: 11 }}
                />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip content={<CoverageTooltip />} />
                <Legend />
                <Bar dataKey="reached" name="Reached" fill={reachedColor} radius={[4, 4, 0, 0]} />
                <Bar dataKey="total" name="Group" fill={totalColor} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Family planning</CardTitle>
          <CardDescription>
            Each woman once in this period. Removal-only and counselling-only
            visits are excluded.
          </CardDescription>
        </CardHeader>
        <CardContent className="h-[260px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={familyPlanning} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip content={<ChartTooltip />} />
              <Bar dataKey="count" name="Women" fill={ancColor} radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
