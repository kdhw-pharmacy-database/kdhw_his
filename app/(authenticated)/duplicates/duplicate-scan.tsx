'use client';

import { useCallback, useEffect, useState } from 'react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  cleanDuplicateRecords,
  scanDuplicateRecords,
  softDeleteOneDuplicate,
  viewDuplicateRecords,
} from './actions';
import type {
  DuplicateDetail,
  DuplicateRow,
  DuplicateServiceKey,
} from '@/lib/duplicate-types';

type ScanRange = { from: string; to: string; projectId: string };

export default function DuplicateScan({
  projects,
  canHardDelete,
}: {
  projects: { label: string; value: string }[];
  canHardDelete: boolean;
}) {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [projectId, setProjectId] = useState('all');
  const [applied, setApplied] = useState<ScanRange>({
    from: '',
    to: '',
    projectId: '',
  });
  const [rows, setRows] = useState<DuplicateRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [busyKey, setBusyKey] = useState<string | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailKey, setDetailKey] = useState<DuplicateServiceKey | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [detail, setDetail] = useState<{
    label: string;
    showTreatment: boolean;
    truncated: boolean;
    rows: DuplicateDetail[];
  } | null>(null);

  const scan = useCallback(async (range?: ScanRange) => {
    const next = range ?? { from, to, projectId };
    setLoading(true);
    const result = await scanDuplicateRecords({
      from: next.from,
      to: next.to,
      projectId: next.projectId === 'all' ? '' : next.projectId,
    });
    setLoading(false);
    if (result.error || !result.data) {
      toast.error(result.error ?? 'Scan failed');
      return;
    }
    setRows(result.data.rows);
    setApplied({
      from: next.from,
      to: next.to,
      projectId: next.projectId === 'all' ? '' : next.projectId,
    });
  }, [from, to, projectId]);

  useEffect(() => {
    void scan({ from: '', to: '', projectId: 'all' });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const totalExtra = rows.reduce((sum, row) => sum + row.extraRows, 0);
  const totalOrphans = rows.reduce((sum, row) => sum + row.orphanLabs, 0);
  const totalGroups = rows.reduce((sum, row) => sum + row.groups, 0);
  const projectLabel =
    projects.find((project) => project.value === applied.projectId)?.label ??
    'all projects';

  async function view(key: DuplicateServiceKey, label: string) {
    setDetailKey(key);
    setDetailLoading(true);
    setDetailOpen(true);
    setDetail({ label, showTreatment: false, truncated: false, rows: [] });
    const result = await viewDuplicateRecords({
      key,
      from: applied.from,
      to: applied.to,
      projectId: applied.projectId,
    });
    setDetailLoading(false);
    if (result.error || !result.data) {
      setDetailOpen(false);
      toast.error(result.error ?? 'Could not load details');
      return;
    }
    setDetail(result.data);
  }

  async function clean(
    key: DuplicateServiceKey | 'all',
    label: string,
    extra: number,
    orphans: number,
    mode: 'soft' | 'hard'
  ) {
    if (mode === 'soft' && extra === 0) return;
    if (mode === 'hard' && extra + orphans === 0) return;
    const accepted = window.confirm(
      mode === 'hard'
        ? `Hard delete ${label} for ${projectLabel}? This permanently removes ${extra} duplicate row${extra === 1 ? '' : 's'} and ${orphans} orphan lab row${orphans === 1 ? '' : 's'}. The earliest record in each group is kept.`
        : `Soft delete ${label} for ${projectLabel}? This marks ${extra} extra record${extra === 1 ? '' : 's'} as deleted. The earliest record in each group is kept.`
    );
    if (!accepted) return;

    setBusyKey(`${mode}-${key}`);
    const result = await cleanDuplicateRecords({
      key,
      from: applied.from,
      to: applied.to,
      projectId: applied.projectId,
      mode,
    });
    setBusyKey(null);
    if (result.error || !result.data) {
      toast.error(result.error ?? 'Clean failed');
      return;
    }
    const removedRows = result.data.reduce((sum, item) => sum + item.removedRows, 0);
    const removedLabs = result.data.reduce((sum, item) => sum + item.removedLabs, 0);
    toast.success(
      mode === 'hard'
        ? `Hard deleted ${removedRows} rows and ${removedLabs} lab rows`
        : `Marked ${removedRows} rows as deleted`
    );
    await scan();
    if (detailOpen && detailKey) {
      await view(detailKey, detail?.label ?? detailKey);
    }
  }

  async function softDeleteOne(id: number, regId: string) {
    if (!detailKey) return;
    const accepted = window.confirm(
      `Soft delete register ${regId || id}? This marks that record as deleted.`
    );
    if (!accepted) return;

    setDeletingId(id);
    const result = await softDeleteOneDuplicate({
      key: detailKey,
      id,
      from: applied.from,
      to: applied.to,
      projectId: applied.projectId,
    });
    setDeletingId(null);
    if (result.error) {
      toast.error(result.error);
      return;
    }
    toast.success('Marked 1 row as deleted');
    await scan(applied);
    const refreshed = await viewDuplicateRecords({
      key: detailKey,
      from: applied.from,
      to: applied.to,
      projectId: applied.projectId,
    });
    if (refreshed.error || !refreshed.data) {
      toast.error(refreshed.error ?? 'Could not refresh details');
      return;
    }
    setDetail(refreshed.data);
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Duplicate records</h1>
        <p className="mt-1 max-w-3xl text-sm text-muted-foreground">
          This finds repeated visits for the same patient on the same date.
          For GM, Medical OPD, and Surgery OPD, the first diagnosis must match
          too. Records that were already deleted are left out. Soft delete
          keeps the earliest record and marks the copies as deleted. Hard
          delete permanently removes those copies and is only for a
          super-admin. Choose a project to limit the scan. Lab rows with no
          matching record are counted only when all projects are selected.
        </p>
      </div>

      <form
        className="flex flex-wrap items-end gap-3"
        onSubmit={(event) => {
          event.preventDefault();
          void scan();
        }}
      >
        <label className="flex flex-col gap-1 text-sm font-medium">
          Project
          <Select value={projectId} onValueChange={setProjectId}>
            <SelectTrigger className="w-[200px]">
              <SelectValue placeholder="All projects" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All projects</SelectItem>
              {projects.map((project) => (
                <SelectItem key={project.value} value={project.value}>
                  {project.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </label>
        <label className="space-y-1 text-sm font-medium">
          From
          <Input
            type="date"
            value={from}
            onChange={(event) => setFrom(event.target.value)}
          />
        </label>
        <label className="space-y-1 text-sm font-medium">
          To
          <Input
            type="date"
            value={to}
            onChange={(event) => setTo(event.target.value)}
          />
        </label>
        <Button type="submit" disabled={loading || busyKey !== null}>
          {loading ? 'Scanning...' : 'Scan'}
        </Button>
        <Button
          type="button"
          variant="outline"
          disabled={loading || busyKey !== null || totalExtra === 0}
          onClick={() =>
            void clean('all', 'all services', totalExtra, totalOrphans, 'soft')
          }
        >
          {busyKey === 'soft-all' ? 'Updating...' : 'Soft delete all'}
        </Button>
        {canHardDelete ? (
          <Button
            type="button"
            variant="destructive"
            disabled={
              loading || busyKey !== null || totalExtra + totalOrphans === 0
            }
            onClick={() =>
              void clean('all', 'all services', totalExtra, totalOrphans, 'hard')
            }
          >
            {busyKey === 'hard-all' ? 'Deleting...' : 'Hard delete all'}
          </Button>
        ) : null}
      </form>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Service</TableHead>
            <TableHead className="text-right">Duplicate groups</TableHead>
            <TableHead className="text-right">Extra rows</TableHead>
            <TableHead className="text-right">Orphan lab rows</TableHead>
            <TableHead />
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.key}>
              <TableCell className="font-medium">{row.label}</TableCell>
              <TableCell className="text-right">{row.groups}</TableCell>
              <TableCell className="text-right">{row.extraRows}</TableCell>
              <TableCell className="text-right">{row.orphanLabs}</TableCell>
              <TableCell className="text-right">
                <div className="flex justify-end gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    disabled={loading || detailLoading || row.extraRows === 0}
                    onClick={() => void view(row.key, row.label)}
                  >
                    View
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    disabled={
                      loading || busyKey !== null || row.extraRows === 0
                    }
                    onClick={() =>
                      void clean(
                        row.key,
                        row.label,
                        row.extraRows,
                        row.orphanLabs,
                        'soft'
                      )
                    }
                  >
                    {busyKey === `soft-${row.key}` ? 'Updating...' : 'Soft delete'}
                  </Button>
                  {canHardDelete ? (
                    <Button
                      size="sm"
                      variant="destructive"
                      disabled={
                        loading ||
                        busyKey !== null ||
                        row.extraRows + row.orphanLabs === 0
                      }
                      onClick={() =>
                        void clean(
                          row.key,
                          row.label,
                          row.extraRows,
                          row.orphanLabs,
                          'hard'
                        )
                      }
                    >
                      {busyKey === `hard-${row.key}`
                        ? 'Deleting...'
                        : 'Hard delete'}
                    </Button>
                  ) : null}
                </div>
              </TableCell>
            </TableRow>
          ))}
          <TableRow>
            <TableCell className="font-bold">Total</TableCell>
            <TableCell className="text-right font-bold">{totalGroups}</TableCell>
            <TableCell className="text-right font-bold">{totalExtra}</TableCell>
            <TableCell className="text-right font-bold">{totalOrphans}</TableCell>
            <TableCell />
          </TableRow>
        </TableBody>
      </Table>

      <Dialog open={detailOpen} onOpenChange={setDetailOpen}>
        <DialogContent className="max-h-[80vh] max-w-5xl overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{detail?.label} duplicates</DialogTitle>
            <DialogDescription>
              The earliest record in each group is kept.
            </DialogDescription>
          </DialogHeader>
          {detailLoading ? (
            <p className="text-sm text-muted-foreground">Loading...</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Register ID</TableHead>
                  <TableHead>Provided date</TableHead>
                  <TableHead>Inserted date</TableHead>
                  {detail?.showTreatment ? <TableHead>Treatment</TableHead> : null}
                  <TableHead>Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {detail?.rows.map((item) => (
                  <TableRow
                    key={item.id}
                    className={item.remove ? 'bg-red-50 text-red-700' : undefined}
                  >
                    <TableCell>{item.regId}</TableCell>
                    <TableCell>{item.providedDate}</TableCell>
                    <TableCell>{item.insertedDate}</TableCell>
                    {detail.showTreatment ? (
                      <TableCell className="max-w-xs whitespace-normal" title={item.treatment}>
                        {item.treatment}
                      </TableCell>
                    ) : null}
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <span>{item.remove ? 'Extra' : 'Keep'}</span>
                        <Button
                          size="sm"
                          variant="outline"
                          disabled={deletingId !== null || busyKey !== null}
                          onClick={() => void softDeleteOne(item.id, item.regId)}
                        >
                          {deletingId === item.id ? 'Updating...' : 'Soft delete'}
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
