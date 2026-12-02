'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

type ProjectOption = { id: string; name: string };

export default function AncVisitTimingForm({
  projects,
}: {
  projects: ProjectOption[];
}) {
  const [projectId, setProjectId] = useState('all');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [running, setRunning] = useState(false);
  const [processedWomen, setProcessedWomen] = useState(0);
  const [totalWomen, setTotalWomen] = useState(0);
  const [updatedRows, setUpdatedRows] = useState(0);
  const [finished, setFinished] = useState(false);

  const percent =
    totalWomen > 0
      ? Math.min(100, Math.round((processedWomen / totalWomen) * 100))
      : 0;

  async function run() {
    if (!from || !to) {
      toast.error('Choose the start date and end date');
      return;
    }
    setRunning(true);
    setFinished(false);
    setProcessedWomen(0);
    setTotalWomen(0);
    setUpdatedRows(0);

    let cursor = '';
    let women = 0;
    let rows = 0;
    try {
      for (;;) {
        const response = await fetch('/api/anc-visit-timing', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            projectId: projectId === 'all' ? '' : projectId,
            from,
            to,
            cursor,
          }),
        });
        const result = await response.json();
        if (!response.ok) {
          throw new Error(result.error || 'Calculation failed');
        }
        women += Number(result.batchWomen ?? 0);
        rows += Number(result.batchRows ?? 0);
        setTotalWomen(Number(result.totalWomen ?? 0));
        setProcessedWomen(women);
        setUpdatedRows(rows);
        if (result.done) {
          setProcessedWomen(Math.max(women, Number(result.totalWomen ?? 0)));
          setFinished(true);
          break;
        }
        cursor = String(result.nextCursor ?? '');
        if (!cursor) break;
      }
      setFinished(true);
      toast.success(
        women === 0
          ? 'No ANC visits matched this project and date range'
          : `Updated ${rows} ANC visits for ${women} women`
      );
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : 'Calculation failed'
      );
    } finally {
      setRunning(false);
    }
  }

  return (
    <Card className="max-w-xl">
      <CardHeader>
        <CardTitle>ANC visit timing</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <label className="block space-y-1 text-sm font-medium">
          Project
          <Select
            value={projectId}
            onValueChange={setProjectId}
            disabled={running}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select project" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All projects</SelectItem>
              {projects.map((project) => (
                <SelectItem key={project.id} value={project.id}>
                  {project.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </label>
        <div className="grid grid-cols-2 gap-3">
          <label className="space-y-1 text-sm font-medium">
            From
            <Input
              type="date"
              value={from}
              max={to || undefined}
              disabled={running}
              onChange={(event) => setFrom(event.target.value)}
            />
          </label>
          <label className="space-y-1 text-sm font-medium">
            To
            <Input
              type="date"
              value={to}
              min={from || undefined}
              disabled={running}
              onChange={(event) => setTo(event.target.value)}
            />
          </label>
        </div>
        <Button type="button" disabled={running} onClick={() => void run()}>
          {running ? 'Calculating...' : 'Calculate'}
        </Button>
        {running || finished ? (
          <div className="space-y-2">
            <Progress
              value={totalWomen === 0 ? (finished ? 100 : 0) : percent}
            />
            <p className="text-sm text-muted-foreground">
              {totalWomen === 0 && finished
                ? 'No matching women.'
                : `${processedWomen} of ${totalWomen} women, ${updatedRows} visits updated.`}
            </p>
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}
