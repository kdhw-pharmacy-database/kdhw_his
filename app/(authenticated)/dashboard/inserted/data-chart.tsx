'use client';
import { Card, CardContent } from '@/components/ui/card';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

export function InsertedDataChart({
  data,
  loading,
}: {
  data: any[];
  loading: boolean;
}) {
  if (loading) {
    return (
      <div className="flex justify-center py-8">Loading chart data...</div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="flex justify-center py-8">
        No data available for the selected filters.
      </div>
    );
  }

  // Sort data by insert count in descending order
  const sortedData = [...data].sort(
    (a, b) => b.insertedCount - a.insertedCount
  );

  // Take top 10 users for better visualization
  const chartData = sortedData.slice(0, 10);

  return (
    <Card>
      <CardContent className="p-6">
        <div className="h-[400px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              margin={{
                top: 20,
                right: 30,
                left: 20,
                bottom: 60,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                dataKey="username"
                angle={-45}
                textAnchor="end"
                height={70}
              />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar
                dataKey="insertedCount"
                name="Inserted Count"
                fill="#00A1D6"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
