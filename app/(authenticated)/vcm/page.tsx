'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { format } from 'date-fns';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { CalendarIcon, Download, MoreVertical, Plus, Search } from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface VcmRecord {
    id: number;
    clinicName: string;
    meetingDate: string;
    village: string | null;
    villageName: string | null;
    township: string | null;
    orgName: string | null;
    place: string | null;
    maleCount: number;
    femaleCount: number;
    totalCount: number;
    createdAt: string;
}

export default function VcmListPage() {
    const router = useRouter();
    const [records, setRecords] = useState<VcmRecord[]>([]);
    const [filtered, setFiltered] = useState<VcmRecord[]>([]);
    const [search, setSearch] = useState('');
    const [dateFrom, setDateFrom] = useState<Date>();
    const [dateTo, setDateTo] = useState<Date>();
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => { fetchRecords(); }, []);

    useEffect(() => {
        let result = [...records];
        if (search) {
            const s = search.toLowerCase();
            result = result.filter(r =>
                r.clinicName.toLowerCase().includes(s) ||
                r.villageName?.toLowerCase().includes(s) ||
                r.orgName?.toLowerCase().includes(s) ||
                r.place?.toLowerCase().includes(s)
            );
        }
        if (dateFrom) result = result.filter(r => new Date(r.meetingDate) >= dateFrom);
        if (dateTo) result = result.filter(r => new Date(r.meetingDate) <= dateTo);
        setFiltered(result);
    }, [records, search, dateFrom, dateTo]);

    const fetchRecords = async () => {
        try {
            setIsLoading(true);
            const res = await fetch('/api/vcm');
            if (!res.ok) throw new Error();
            setRecords(await res.json());
        } catch {
            toast('Error', { description: 'Failed to load records' });
        } finally {
            setIsLoading(false);
        }
    };

    const handleDelete = async (id: number) => {
        if (!confirm('Delete this record?')) return;
        try {
            const res = await fetch(`/api/vcm/${id}`, { method: 'DELETE' });
            if (!res.ok) throw new Error();
            toast('Success', { description: 'Record deleted' });
            fetchRecords();
        } catch {
            toast('Error', { description: 'Failed to delete' });
        }
    };

    const handleExport = async () => {
        try {
            const params = new URLSearchParams();
            if (dateFrom) params.append('dateFrom', dateFrom.toISOString());
            if (dateTo) params.append('dateTo', dateTo.toISOString());
            const res = await fetch(`/api/vcm/export?${params}`);
            if (!res.ok) throw new Error();
            const blob = await res.blob();
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `vcm-minutes-${format(new Date(), 'yyyy-MM-dd')}.xlsx`;
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
            document.body.removeChild(a);
            toast('Success', { description: 'Exported successfully' });
        } catch {
            toast('Error', { description: 'Failed to export' });
        }
    };

    return (
        <div className="container mx-auto py-8">
            <Card>
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <div>
                            <CardTitle className="text-2xl">Village Committee Meeting Minutes</CardTitle>
                            <CardDescription>ကျေးရွာကော်မတီအစည်းအဝေးမှတ်တမ်း</CardDescription>
                        </div>
                        <Button onClick={() => router.push('/vcm/new')}>
                            <Plus className="mr-2 h-4 w-4" /> New Minutes
                        </Button>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end">
                        <div className="flex-1">
                            <label className="mb-2 block text-sm font-medium">Search</label>
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                <Input placeholder="Search by clinic, village, org..." value={search} onChange={e => setSearch(e.target.value)} className="pl-9" />
                            </div>
                        </div>
                        <div>
                            <label className="mb-2 block text-sm font-medium">Date From</label>
                            <Popover>
                                <PopoverTrigger asChild>
                                    <Button variant="outline" className={cn('w-full justify-start text-left font-normal md:w-[180px]', !dateFrom && 'text-muted-foreground')}>
                                        <CalendarIcon className="mr-2 h-4 w-4" />
                                        {dateFrom ? format(dateFrom, 'PP') : 'Pick a date'}
                                    </Button>
                                </PopoverTrigger>
                                <PopoverContent className="w-auto p-0"><Calendar mode="single" selected={dateFrom} onSelect={setDateFrom} initialFocus /></PopoverContent>
                            </Popover>
                        </div>
                        <div>
                            <label className="mb-2 block text-sm font-medium">Date To</label>
                            <Popover>
                                <PopoverTrigger asChild>
                                    <Button variant="outline" className={cn('w-full justify-start text-left font-normal md:w-[180px]', !dateTo && 'text-muted-foreground')}>
                                        <CalendarIcon className="mr-2 h-4 w-4" />
                                        {dateTo ? format(dateTo, 'PP') : 'Pick a date'}
                                    </Button>
                                </PopoverTrigger>
                                <PopoverContent className="w-auto p-0"><Calendar mode="single" selected={dateTo} onSelect={setDateTo} initialFocus /></PopoverContent>
                            </Popover>
                        </div>
                        <Button onClick={handleExport} variant="outline">
                            <Download className="mr-2 h-4 w-4" /> Export Excel
                        </Button>
                    </div>

                    <div className="rounded-md border">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Date</TableHead>
                                    <TableHead>Clinic</TableHead>
                                    <TableHead>Village</TableHead>
                                    <TableHead>Organization</TableHead>
                                    <TableHead>Male</TableHead>
                                    <TableHead>Female</TableHead>
                                    <TableHead>Total</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {isLoading ? (
                                    <TableRow><TableCell colSpan={8} className="text-center">Loading...</TableCell></TableRow>
                                ) : filtered.length === 0 ? (
                                    <TableRow><TableCell colSpan={8} className="text-center">No records found</TableCell></TableRow>
                                ) : filtered.map(r => (
                                    <TableRow key={r.id}>
                                        <TableCell>{format(new Date(r.meetingDate), 'PP')}</TableCell>
                                        <TableCell className="font-medium">{r.clinicName}</TableCell>
                                        <TableCell>{r.villageName || '-'}</TableCell>
                                        <TableCell>{r.orgName || '-'}</TableCell>
                                        <TableCell>{r.maleCount}</TableCell>
                                        <TableCell>{r.femaleCount}</TableCell>
                                        <TableCell className="font-medium">{r.totalCount}</TableCell>
                                        <TableCell className="text-right">
                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                    <Button variant="ghost" size="icon"><MoreVertical className="h-4 w-4" /></Button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent align="end">
                                                    <DropdownMenuItem onClick={() => router.push(`/vcm/${r.id}`)}>View Details</DropdownMenuItem>
                                                    <DropdownMenuItem onClick={() => router.push(`/vcm/${r.id}/edit`)}>Edit</DropdownMenuItem>
                                                    <DropdownMenuItem onClick={() => handleDelete(r.id)} className="text-destructive">Delete</DropdownMenuItem>
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                    <div className="mt-4 text-sm text-muted-foreground">Showing {filtered.length} of {records.length} records</div>
                </CardContent>
            </Card>
        </div>
    );
}
