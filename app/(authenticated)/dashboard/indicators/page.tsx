import Link from 'next/link';
import Image from 'next/image';
import { authSession } from '@/lib/serverUtils';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { indicatorAreas, indicatorCatalog } from '@/lib/indicators/catalog';
import { getIndicatorCounts } from '@/lib/indicators/get-indicators';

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

function currentQuarter(today: Date) {
  return Math.floor(today.getMonth() / 3) + 1;
}

function hrefFor(from: string, to: string) {
  return `/dashboard/indicators?from=${from}&to=${to}`;
}

function percent(part: number, whole: number) {
  if (!whole) return null;
  return Math.round((part / whole) * 1000) / 10;
}

export default async function IndicatorDashboardPage({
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

  const counts = await getIndicatorCounts(rangeFrom, rangeTo);
  const today = new Date();
  const year = today.getFullYear();
  const quarter = currentQuarter(today);
  const thisQuarter = quarterRange(year, quarter);
  const previousQuarter =
    quarter === 1 ? quarterRange(year - 1, 4) : quarterRange(year, quarter - 1);
  const thisYear = { from: `${year}-01-01`, to: isoDate(today) };
  const lastYear = { from: `${year - 1}-01-01`, to: `${year - 1}-12-31` };

  const headlines = [1, 18, 22, 23, 25, 36].map((no) => {
    const item = indicatorCatalog.find((row) => row.no === no)!;
    return { ...item, count: counts[`i${no}`] ?? 0 };
  });

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-1 py-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Service indicators
          </h1>
          <p className="text-sm text-muted-foreground">
            Counts from the clinic logbooks for {rangeFrom} to {rangeTo}.
          </p>
        </div>
        <Button variant="outline" asChild>
          <Link href="/dashboard">Back to dashboard</Link>
        </Button>
      </div>

      <Card>
        <CardContent className="flex flex-wrap items-end gap-3 pt-6">
          <form
            action="/dashboard/indicators"
            className="flex flex-wrap items-end gap-3"
          >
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
              <Link href={hrefFor(thisYear.from, thisYear.to)}>This year</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href={hrefFor(lastYear.from, lastYear.to)}>Last year</Link>
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {headlines.map((item) => (
          <Card key={item.no}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {item.no}. {item.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-semibold tabular-nums">
                {item.count.toLocaleString()}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {indicatorAreas.map((area) => (
        <section key={area} className="space-y-3">
          <h2 className="text-lg font-semibold">{area}</h2>
          <div className="grid gap-3 md:grid-cols-2">
            {indicatorCatalog
              .filter((item) => item.area === area)
              .map((item) => {
                const count = counts[`i${item.no}`] ?? 0;
                const share = item.share
                  ? percent(count, counts[`i${item.share.of}`] ?? 0)
                  : null;
                return (
                  <Card key={item.no}>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-base font-medium leading-snug">
                        <span className="mr-2 text-muted-foreground">
                          {item.no}.
                        </span>
                        {item.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <div className="flex items-baseline justify-between gap-3">
                        <p className="text-3xl font-semibold tabular-nums">
                          {count.toLocaleString()}
                        </p>
                        {share !== null && (
                          <p className="text-sm text-muted-foreground">
                            {share}% {item.share?.label}
                          </p>
                        )}
                      </div>
                      <p className="text-xs uppercase tracking-wide text-muted-foreground">
                        {item.source}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {item.method}
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
          </div>
        </section>
      ))}
    </div>
  );
}
