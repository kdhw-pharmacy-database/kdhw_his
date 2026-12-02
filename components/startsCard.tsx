'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export default function StatsCard({
  title,
  icon: Icon,
  stats,
}: {
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  stats: Record<string, { count: number; change: string; positive: boolean }>;
}) {
  const [selectedView, setSelectedView] = useState<keyof typeof stats>('today');
  const currentStats = stats[selectedView];

  return (
    <Card className="w-full max-w-md shadow-md">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl font-semibold flex items-center gap-2">
            <Icon className="h-5 w-5 text-primary" />
            {title}
          </CardTitle>
          <Select
            value={selectedView}
            onValueChange={(value) =>
              setSelectedView(value as keyof typeof stats)
            }
          >
            <SelectTrigger className="w-[120px] h-8">
              <SelectValue placeholder="Select view" />
            </SelectTrigger>
            <SelectContent>
              {Object.keys(stats).map((key) => (
                <SelectItem key={key} value={key}>
                  {key.charAt(0).toUpperCase() + key.slice(1)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent>
        <div className="pt-4">
          <StatDisplay
            label={`${selectedView.charAt(0).toUpperCase() + selectedView.slice(1)} ${title}`}
            count={currentStats?.count}
            change={currentStats?.change}
            positive={currentStats?.positive}
          />
        </div>
      </CardContent>
    </Card>
  );
}

function StatDisplay({
  label,
  count,
  change,
  positive,
}: {
  label: string;
  count: number;
  change: string;
  positive: boolean;
}) {
  return (
    <div className="space-y-2">
      <p className="text-sm text-muted-foreground">{label}</p>
      <div className="flex items-baseline justify-between">
        <h2 className="text-3xl font-bold tracking-tight">
          {count?.toLocaleString()}
        </h2>
        <div
          className={`text-sm font-medium ${positive ? 'text-green-500' : 'text-red-500'} flex items-center`}
        >
          {change}
        </div>
      </div>
    </div>
  );
}
