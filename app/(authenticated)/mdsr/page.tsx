'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { format } from 'date-fns';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import { Calendar } from '@/components/ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import {
  CalendarIcon,
  MoreVertical,
  Plus,
  Search,
  Download,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface MDSRReport {
  id: string;
  reportDate: string;
  deceasedName: string;
  deceasedAge: number;
  ageDisplay: string;
  deathDate: string;
  deathPlace: string;
  causeOfDeath: string | null;
  divisionName: string;
  townshipName: string;
  villageName: string | null;
  createdAt: string;
}

export default function MDSRListPage() {
  const router = useRouter();

  const [reports, setReports] = useState<MDSRReport[]>([]);
  const [filteredReports, setFilteredReports] = useState<MDSRReport[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [dateFrom, setDateFrom] = useState<Date>();
  const [dateTo, setDateTo] = useState<Date>();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchReports();
  }, []);

  useEffect(() => {
    filterReports();
  }, [reports, searchQuery, dateFrom, dateTo]);

  const fetchReports = async () => {
    try {
      setIsLoading(true);
      const response = await fetch('/api/mdsr/list');
      if (!response.ok) throw new Error('Failed to fetch reports');
      const data = await response.json();
      setReports(data);
    } catch (error) {
      toast('Error', {
        description: 'Failed to load MDSR reports',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const filterReports = () => {
    let filtered = [...reports];

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(
        (report) =>
          report.deceasedName
            .toLowerCase()
            .includes(searchQuery.toLowerCase()) ||
          report.deathPlace.toLowerCase().includes(searchQuery.toLowerCase()) ||
          report.causeOfDeath
            ?.toLowerCase()
            .includes(searchQuery.toLowerCase()) ||
          report.divisionName
            ?.toLowerCase()
            .includes(searchQuery.toLowerCase()) ||
          report.townshipName
            ?.toLowerCase()
            .includes(searchQuery.toLowerCase()) ||
          report.villageName?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Date range filter
    if (dateFrom) {
      filtered = filtered.filter(
        (report) => new Date(report.deathDate) >= dateFrom
      );
    }
    if (dateTo) {
      filtered = filtered.filter(
        (report) => new Date(report.deathDate) <= dateTo
      );
    }

    setFilteredReports(filtered);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this report?')) return;

    try {
      const response = await fetch(`/api/mdsr/${id}`, {
        method: 'DELETE',
      });
      if (!response.ok) throw new Error('Failed to delete report');

      toast('Success', {
        description: 'Report deleted successfully',
      });
      fetchReports();
    } catch (error) {
      toast('Error', {
        description: 'Failed to delete report',
      });
    }
  };

  const handleExport = async () => {
    try {
      const params = new URLSearchParams();
      if (dateFrom) params.append('dateFrom', dateFrom.toISOString());
      if (dateTo) params.append('dateTo', dateTo.toISOString());

      const response = await fetch(`/api/mdsr/export?${params.toString()}`);
      if (!response.ok) throw new Error('Failed to export');

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `mdsr-reports-${format(new Date(), 'yyyy-MM-dd')}.xlsx`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);

      toast('Success', {
        description: 'Reports exported successfully',
      });
    } catch (error) {
      toast('Error', {
        description: 'Failed to export reports',
      });
    }
  };
  const handleExportFromView = async () => {
    try {
      const params = new URLSearchParams();
      if (dateFrom) params.append('dateFrom', format(dateFrom, 'yyyy-MM-dd'));
      if (dateTo) params.append('dateTo', format(dateTo, 'yyyy-MM-dd'));

      const response = await fetch(
        `/api/mdsr/export-view?${params.toString()}`
      );
      if (!response.ok) throw new Error('Failed to export from view');

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `mdsr-reports-complete-${format(new Date(), 'yyyy-MM-dd')}.xlsx`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);

      toast('Success', {
        description: 'Complete reports exported successfully',
      });
    } catch (error) {
      toast('Error', {
        description: 'Failed to export complete reports',
      });
    }
  };
  return (
    <div className="container mx-auto py-8">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl">MDSR Reports</CardTitle>
              <CardDescription>
                Maternal Death Surveillance and Response Reports
              </CardDescription>
            </div>
            <Button onClick={() => router.push('/mdsr/new')}>
              <Plus className="mr-2 h-4 w-4" />
              New Report
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end">
            <div className="flex-1">
              <label className="mb-2 block text-sm font-medium">Search</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search by name, place, location, or cause..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium">
                Date From
              </label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      'w-full justify-start text-left font-normal md:w-[200px]',
                      !dateFrom && 'text-muted-foreground'
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {dateFrom ? format(dateFrom, 'PPP') : 'Pick a date'}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={dateFrom}
                    onSelect={setDateFrom}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium">Date To</label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      'w-full justify-start text-left font-normal md:w-[200px]',
                      !dateTo && 'text-muted-foreground'
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {dateTo ? format(dateTo, 'PPP') : 'Pick a date'}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={dateTo}
                    onSelect={setDateTo}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
            <Button onClick={handleExportFromView} variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export Excel
            </Button>
            {/* <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">
                  <Download className="mr-2 h-4 w-4" />
                  Export Excel
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={handleExport}>
                  Export Basic
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleExportFromView}>
                  Export Complete (All Fields)
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu> */}
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Report Date</TableHead>
                  <TableHead>Deceased Name</TableHead>
                  <TableHead>Age</TableHead>
                  <TableHead>Death Date</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Death Place</TableHead>
                  <TableHead>Cause of Death</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {isLoading ? (
                  <TableRow>
                    <TableCell colSpan={8} className="text-center">
                      Loading...
                    </TableCell>
                  </TableRow>
                ) : filteredReports.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={8} className="text-center">
                      No reports found
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredReports.map((report) => (
                    <TableRow key={report.id}>
                      <TableCell>
                        {format(new Date(report.reportDate), 'PP')}
                      </TableCell>
                      <TableCell className="font-medium">
                        {report.deceasedName}
                      </TableCell>
                      <TableCell>{report.ageDisplay}</TableCell>
                      <TableCell>
                        {format(new Date(report.deathDate), 'PP')}
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">
                          <div>{report.divisionName}</div>
                          <div className="text-muted-foreground">
                            {report.townshipName}
                          </div>
                          {report.villageName && (
                            <div className="text-muted-foreground text-xs">
                              {report.villageName}
                            </div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>{report.deathPlace}</TableCell>
                      <TableCell>
                        {report.causeOfDeath ? (
                          <Badge variant="secondary">
                            {report.causeOfDeath}
                          </Badge>
                        ) : (
                          <span className="text-muted-foreground">N/A</span>
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem
                              onClick={() => router.push(`/mdsr/${report.id}`)}
                            >
                              View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() =>
                                router.push(`/mdsr/${report.id}/edit`)
                              }
                            >
                              Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() => handleDelete(report.id)}
                              className="text-destructive"
                            >
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>

          <div className="mt-4 text-sm text-muted-foreground">
            Showing {filteredReports.length} of {reports.length} reports
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
