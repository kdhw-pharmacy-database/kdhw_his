'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectTrigger,
  SelectItem,
  SelectContent,
  SelectValue,
} from '@/components/ui/select';
import { format } from 'date-fns';

export default function ExportSqlPage() {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [option, setOption] = useState<'providedDate' | 'insertedDate'>(
    'insertedDate'
  );
  const [loading, setLoading] = useState(false);

  const handleExport = async () => {
    if (!from || !to || !option) {
      alert('Please select all fields');
      return;
    }

    setLoading(true);

    try {
      const query = new URLSearchParams({ from, to, option });
      const res = await fetch(`/api/export-sql?${query.toString()}`);

      if (!res.ok) throw new Error('Failed to export');

      const blob = await res.blob();
      const url = URL.createObjectURL(blob);

      const link = document.createElement('a');
      link.href = url;
      link.download = `export_${option}_${from}_${to}.sql`;
      link.click();

      URL.revokeObjectURL(url);
    } catch (err) {
      console.error(err);
      alert('Export failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 border rounded-2xl shadow-md space-y-6">
      <h1 className="text-xl font-bold">Export SQL</h1>

      <div className="space-y-2">
        <Label>From Date</Label>
        <Input
          type="date"
          max={new Date().toISOString().split('T')[0]}
          value={from}
          onChange={(e) => setFrom(e.target.value)}
        />
      </div>

      <div className="space-y-2">
        <Label>To Date</Label>
        <Input type="date" value={to} onChange={(e) => setTo(e.target.value)} />
      </div>

      <div className="space-y-2">
        <Label>Filter By</Label>
        <Select value={option} onValueChange={(val) => setOption(val as any)}>
          <SelectTrigger>
            <SelectValue placeholder="Select filter" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="providedDate">Provided Date</SelectItem>
            <SelectItem value="insertedDate">Inserted Date</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Button onClick={handleExport} disabled={loading} className="w-full">
        {loading ? 'Exporting...' : 'Export SQL'}
      </Button>
    </div>
  );
}
