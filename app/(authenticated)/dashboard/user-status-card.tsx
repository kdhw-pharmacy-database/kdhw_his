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
import { Users } from 'lucide-react';

export default function UserStatsCard() {
  const [selectedView, setSelectedView] = useState('daily');

  // Sample data - replace with your actual data
  const stats = {
    daily: {
      count: 1254,
      change: '+12.5%',
      positive: true,
    },
    monthly: {
      count: 28750,
      change: '+8.2%',
      positive: true,
    },
    yearly: {
      count: 342680,
      change: '-2.4%',
      positive: false,
    },
  };

  // Determine which stats to display based on selection
  const currentStats = stats[selectedView as keyof typeof stats];

  return (
    <Card className="w-full max-w-md shadow-md">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl font-semibold flex items-center gap-2">
            <Users className="h-5 w-5 text-primary" />
            User Statistics
          </CardTitle>
          <Select value={selectedView} onValueChange={setSelectedView}>
            <SelectTrigger className="w-[120px] h-8">
              <SelectValue placeholder="Select view" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="daily">Daily</SelectItem>
              <SelectItem value="monthly">Monthly</SelectItem>
              <SelectItem value="yearly">Yearly</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent>
        <div className="pt-4">
          <StatDisplay
            label={`${selectedView.charAt(0).toUpperCase() + selectedView.slice(1)} Users`}
            count={currentStats.count}
            change={currentStats.change}
            positive={currentStats.positive}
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
