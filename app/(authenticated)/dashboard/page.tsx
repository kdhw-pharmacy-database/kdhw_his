import Image from 'next/image';
import Link from 'next/link';
import { authSession } from '@/lib/serverUtils';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  getIndicatorCounts,
  getIndicatorMonthly,
} from '@/lib/indicators/get-indicators';
import { IndicatorCharts } from './indicator-charts';

export const dynamic = 'force-dynamic';

const datePattern = /^\d{4}-\d{2}-\d{2}$/;

function isoDate(date: Date) {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

function defaultRange() {
  const today = new Date();
  return { from: `${today.getFullYear()}-01-01`, to: isoDate(today) };
}

function quarterRange(year: number, quarter: number) {
  const start = new Date(year, (quarter - 1) * 3, 1);
  const end = new Date(year, quarter * 3, 0);
  return { from: isoDate(start), to: isoDate(end) };
}

function hrefFor(from: string, to: string) {
  return `/dashboard?from=${from}&to=${to}`;
}

function share(part: number, whole: number) {
  if (!whole) return '—';
  return `${Math.round((part / whole) * 1000) / 10}%`;
}

export default async function Dashboard({
  searchParams,
}: {
  searchParams: Promise<{ from?: string; to?: string }>;
}) {
  const auth = await authSession();
  if (auth.user.role === 'user') {
    return (
      <section className="bg-white dark:bg-gray-900">
        <div className="py-8 px-4 mx-auto max-w-screen-md text-center lg:py-16 lg:px-12">
          <Image
            alt="logo"
            src="/kdhw_logo.png"
            height={150}
            width={150}
            className="mx-auto mb-4 text-gray-400 rounded-full"
          />
          <h1 className="mb-4 text-4xl font-bold tracking-tight leading-none text-gray-900 lg:mb-6 md:text-5xl xl:text-6xl dark:text-white">
            HMIS
          </h1>
        </div>
      </section>
    );
  }

  const params = await searchParams;
  const fallback = defaultRange();
  const from =
    params.from && datePattern.test(params.from) ? params.from : fallback.from;
  const to = params.to && datePattern.test(params.to) ? params.to : fallback.to;
  const rangeFrom = from <= to ? from : to;
  const rangeTo = from <= to ? to : from;

  const [counts, monthly] = await Promise.all([
    getIndicatorCounts(rangeFrom, rangeTo),
    getIndicatorMonthly(rangeFrom, rangeTo),
  ]);

  const today = new Date();
  const year = today.getFullYear();
  const quarter = Math.floor(today.getMonth() / 3) + 1;
  const thisQuarter = quarterRange(year, quarter);
  const previousQuarter =
    quarter === 1 ? quarterRange(year - 1, 4) : quarterRange(year, quarter - 1);

  const cards = [
    { label: 'Outpatient visits', value: counts.i1 ?? 0, note: 'Each visit' },
    {
      label: 'Women with skilled ANC',
      value: counts.i18 ?? 0,
      note: `${share(counts.i19 ?? 0, counts.i18 ?? 0)} had 4 or more visits`,
    },
    {
      label: 'Deliveries',
      value: counts.i22 ?? 0,
      note: `${share(counts.i25 ?? 0, counts.i22 ?? 0)} by a skilled provider`,
    },
    {
      label: 'Live births',
      value: counts.i23 ?? 0,
      note: `${share(counts.i31 ?? 0, counts.i23 ?? 0)} breastfed within 1 hour`,
    },
    {
      label: 'IMCI visits under 5',
      value: counts.i36 ?? 0,
      note: 'Each treatment visit',
    },
    {
      label: 'Short-term family planning',
      value: counts.i17 ?? 0,
      note: `${(counts.i16 ?? 0).toLocaleString()} long-term`,
    },
  ];

  const illnesses = [
    { name: 'Upper respiratory', count: counts.i3 ?? 0 },
    { name: 'Lower respiratory', count: counts.i4 ?? 0 },
    { name: 'Intestinal worms', count: counts.i7 ?? 0 },
    { name: 'Diarrhoea', count: counts.i2 ?? 0 },
    { name: 'Hypertension', count: counts.i10 ?? 0 },
    { name: 'Urinary infection', count: counts.i12 ?? 0 },
    { name: 'Beriberi', count: counts.i8 ?? 0 },
    { name: 'Diabetes', count: counts.i9 ?? 0 },
  ].sort((a, b) => b.count - a.count);

  const coverage = [
    { name: 'ANC 4 or more', reached: counts.i19 ?? 0, total: counts.i18 ?? 0 },
    { name: 'Skilled delivery', reached: counts.i25 ?? 0, total: counts.i22 ?? 0 },
    { name: 'PNC within 2 days', reached: counts.i33 ?? 0, total: counts.i22 ?? 0 },
    { name: 'Early breastfeeding', reached: counts.i31 ?? 0, total: counts.i23 ?? 0 },
    { name: 'ORS + zinc', reached: counts.i38 ?? 0, total: counts.i37 ?? 0 },
    { name: 'Pneumonia antibiotic', reached: counts.i40 ?? 0, total: counts.i39 ?? 0 },
  ];

  const familyPlanning = [
    { name: 'Short-term', count: counts.i17 ?? 0 },
    { name: 'Long-term', count: counts.i16 ?? 0 },
  ];

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-1 py-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
          <p className="text-sm text-muted-foreground">
            Most used service indicators for {rangeFrom} to {rangeTo}.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" asChild>
            <Link href="/dashboard/indicators">All 40 indicators</Link>
          </Button>
        </div>
      </div>

      <Card>
        <CardContent className="flex flex-wrap items-end gap-3 pt-6">
          <form action="/dashboard" className="flex flex-wrap items-end gap-3">
            <label className="flex flex-col gap-1 text-sm">
              From
              <input
                type="date"
                name="from"
                defaultValue={rangeFrom}
                className="h-9 rounded-md border bg-background px-3"
              />
            </label>
            <label className="flex flex-col gap-1 text-sm">
              To
              <input
                type="date"
                name="to"
                defaultValue={rangeTo}
                className="h-9 rounded-md border bg-background px-3"
              />
            </label>
            <Button type="submit">Apply</Button>
          </form>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" asChild>
              <Link href={hrefFor(thisQuarter.from, thisQuarter.to)}>
                This quarter
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href={hrefFor(previousQuarter.from, previousQuarter.to)}>
                Last quarter
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href={hrefFor(`${year}-01-01`, isoDate(today))}>
                This year
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href={hrefFor(`${year - 1}-01-01`, `${year - 1}-12-31`)}>
                Last year
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map((card) => (
          <Card key={card.label}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {card.label}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-semibold tabular-nums">
                {card.value.toLocaleString()}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{card.note}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <IndicatorCharts
        monthly={monthly}
        illnesses={illnesses}
        coverage={coverage}
        familyPlanning={familyPlanning}
      />
    </div>
  );
}
