'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { format } from 'date-fns';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '@/components/ui/pagination';
import { CalendarIcon, Download, MoreVertical, Plus, Search } from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface HealthEduSession {
    id: number;
    clinicName: string;
    sessionDate: string;
    orgName: string | null;
    township: string | null;
    villageName: string | null;
    customVillageName: string | null;
    sessionTopic: string;
    grandTotal: number;
    reporterName: string | null;
    createdAt: string;
}

export default function HealthEduListPage() {
    const router = useRouter();
    const [sessions, setSessions] = useState<HealthEduSession[]>([]);
    const [filtered, setFiltered] = useState<HealthEduSession[]>([]);
    const [search, setSearch] = useState('');
    const [dateFrom, setDateFrom] = useState<Date>();
    const [dateTo, setDateTo] = useState<Date>();
    const [isLoading, setIsLoading] = useState(true);
    const [page, setPage] = useState(1);
    const pageSize = 10;

    useEffect(() => { fetchSessions(); }, []);

    useEffect(() => {
        let result = [...sessions];
        if (search) {
            result = result.filter(s =>
                s.clinicName.toLowerCase().includes(search.toLowerCase()) ||
                s.villageName?.toLowerCase().includes(search.toLowerCase()) ||
                s.reporterName?.toLowerCase().includes(search.toLowerCase())
            );
        }
        if (dateFrom) result = result.filter(s => new Date(s.sessionDate) >= dateFrom);
        if (dateTo) result = result.filter(s => new Date(s.sessionDate) <= dateTo);
        setFiltered(result);
    }, [sessions, search, dateFrom, dateTo]);

    useEffect(() => {
        setPage(1);
    }, [search, dateFrom, dateTo]);

    const fetchSessions = async () => {
        try {
            setIsLoading(true);
            const res = await fetch('/api/health-edu');
            if (!res.ok) throw new Error();
            setSessions(await res.json());
        } catch {
            toast('Error', { description: 'Failed to load sessions' });
        } finally {
            setIsLoading(false);
        }
    };

    const handleDelete = async (id: number) => {
        if (!confirm('Delete this session?')) return;
        try {
            const res = await fetch(`/api/health-edu/${id}`, { method: 'DELETE' });
            if (!res.ok) throw new Error();
            toast('Success', { description: 'Session deleted' });
            fetchSessions();
        } catch {
            toast('Error', { description: 'Failed to delete' });
        }
    };

    const handleExport = async () => {
        try {
            const params = new URLSearchParams();
            if (dateFrom) params.append('dateFrom', dateFrom.toISOString());
            if (dateTo) params.append('dateTo', dateTo.toISOString());
            const res = await fetch(`/api/health-edu/export?${params}`);
            if (!res.ok) throw new Error();
            const blob = await res.blob();
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `health-edu-${format(new Date(), 'yyyy-MM-dd')}.xlsx`;
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
            document.body.removeChild(a);
            toast('Success', { description: 'Exported successfully' });
        } catch {
            toast('Error', { description: 'Failed to export' });
        }
    };

    const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
    const currentPage = Math.min(page, totalPages);
    const pageStart = filtered.length === 0 ? 0 : (currentPage - 1) * pageSize;
    const pageRows = filtered.slice(pageStart, pageStart + pageSize);

    return (
        <div className="container mx-auto py-8">
            <Card>
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <div>
                            <CardTitle className="text-2xl">RH Awareness Sessions</CardTitle>
                            <CardDescription>ကျန်းမာရေးပညာပေးဆွေးနွေးခြင်းပုံစံ</CardDescription>
                        </div>
                        <Button onClick={() => router.push('/health-edu/new')}>
                            <Plus className="mr-2 h-4 w-4" /> New Session
                        </Button>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end">
                        <div className="flex-1">
                            <label className="mb-2 block text-sm font-medium">Search</label>
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                <Input placeholder="Search by clinic, township, reporter..." value={search} onChange={e => setSearch(e.target.value)} className="pl-9" />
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
                                    <TableHead>Clinic Name</TableHead>
                                    <TableHead>Village</TableHead>
                                    <TableHead>Custom Village</TableHead>
                                    <TableHead>Topics</TableHead>
                                    <TableHead>Total Attendees</TableHead>
                                    <TableHead>Reporter</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {isLoading ? (
                                    <TableRow><TableCell colSpan={8} className="text-center">Loading...</TableCell></TableRow>
                                ) : filtered.length === 0 ? (
                                    <TableRow><TableCell colSpan={8} className="text-center">No sessions found</TableCell></TableRow>
                                ) : pageRows.map(s => {
                                    const topics: string[] = JSON.parse(s.sessionTopic || '[]');
                                    return (
                                        <TableRow key={s.id}>
                                            <TableCell>{format(new Date(s.sessionDate), 'PP')}</TableCell>
                                            <TableCell className="font-medium">{s.clinicName}</TableCell>
                                            <TableCell>{s.villageName || '-'}</TableCell>
                                            <TableCell>{s.township === 'OTH-001-VIL-001' ? (s.customVillageName || '-') : '-'}</TableCell>
                                            <TableCell className="text-sm text-muted-foreground max-w-[200px] truncate">{topics.join(', ')}</TableCell>
                                            <TableCell>{s.grandTotal}</TableCell>
                                            <TableCell>{s.reporterName || '-'}</TableCell>
                                            <TableCell className="text-right">
                                                <DropdownMenu>
                                                    <DropdownMenuTrigger asChild>
                                                        <Button variant="ghost" size="icon"><MoreVertical className="h-4 w-4" /></Button>
                                                    </DropdownMenuTrigger>
                                                    <DropdownMenuContent align="end">
                                                        <DropdownMenuItem onClick={() => router.push(`/health-edu/${s.id}`)}>View Details</DropdownMenuItem>
                                                        <DropdownMenuItem onClick={() => router.push(`/health-edu/${s.id}/edit`)}>Edit</DropdownMenuItem>
                                                        <DropdownMenuItem onClick={() => handleDelete(s.id)} className="text-destructive">Delete</DropdownMenuItem>
                                                    </DropdownMenuContent>
                                                </DropdownMenu>
                                            </TableCell>
                                        </TableRow>
                                    );
                                })}
                            </TableBody>
                        </Table>
                    </div>
                    <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div className="text-sm text-muted-foreground">
                            Showing {filtered.length === 0 ? 0 : pageStart + 1}–{Math.min(pageStart + pageSize, filtered.length)} of {filtered.length} sessions
                        </div>
                        {filtered.length > pageSize && (
                            <Pagination className="mx-0 w-auto justify-end">
                                <PaginationContent>
                                    <PaginationItem>
                                        <PaginationPrevious
                                            href="#"
                                            onClick={(e) => {
                                                e.preventDefault();
                                                if (currentPage > 1) setPage(currentPage - 1);
                                            }}
                                            className={currentPage === 1 ? 'pointer-events-none opacity-50' : ''}
                                        />
                                    </PaginationItem>
                                    {Array.from({ length: totalPages }, (_, i) => i + 1)
                                        .filter((n) => n === 1 || n === totalPages || (n >= currentPage - 1 && n <= currentPage + 1))
                                        .map((n, i, array) => {
                                            const link = (
                                                <PaginationItem key={n}>
                                                    <PaginationLink
                                                        href="#"
                                                        onClick={(e) => {
                                                            e.preventDefault();
                                                            setPage(n);
                                                        }}
                                                        isActive={currentPage === n}
                                                    >
                                                        {n}
                                                    </PaginationLink>
                                                </PaginationItem>
                                            );
                                            if (i > 0 && array[i - 1] !== n - 1) {
                                                return (
                                                    <React.Fragment key={`ellipsis-${n}`}>
                                                        <PaginationItem>
                                                            <span className="px-2">...</span>
                                                        </PaginationItem>
                                                        {link}
                                                    </React.Fragment>
                                                );
                                            }
                                            return link;
                                        })}
                                    <PaginationItem>
                                        <PaginationNext
                                            href="#"
                                            onClick={(e) => {
                                                e.preventDefault();
                                                if (currentPage < totalPages) setPage(currentPage + 1);
                                            }}
                                            className={currentPage === totalPages ? 'pointer-events-none opacity-50' : ''}
                                        />
                                    </PaginationItem>
                                </PaginationContent>
                            </Pagination>
                        )}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
