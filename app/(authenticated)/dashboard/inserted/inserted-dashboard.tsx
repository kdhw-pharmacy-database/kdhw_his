'use client';

import { useState, useEffect, useMemo } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { fetchServiceSummary, fetchUserKPI, fetchDailyInsertionTrend, fetchUserDetailedBreakdown } from './data';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Users, Database, TrendingUp, Trophy, Activity } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface LabelValue {
  label: string;
  value: number;
}

function KPIBadge({ value, thresholds }: { value: number; thresholds: [number, number] }) {
  if (value >= thresholds[1]) return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Excellent</Badge>;
  if (value >= thresholds[0]) return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Good</Badge>;
  return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">Low</Badge>;
}

export default function InsertedDashboard({ projects }: any) {
  const [project, setProject] = useState('P-001');
  const [timeRange, setTimeRange] = useState('TODAY');
  const [serviceSummary, setServiceSummary] = useState<any[]>([]);
  const [userKPI, setUserKPI] = useState<any[]>([]);
  const [dailyTrend, setDailyTrend] = useState<any[]>([]);
  const [userDetail, setUserDetail] = useState<any[]>([]);
  const [summaryLoading, setSummaryLoading] = useState(true);

  // Fetch summary and KPI data
  useEffect(() => {
    const loadSummary = async () => {
      setSummaryLoading(true);
      try {
        const [summary, kpi, trend, detail] = await Promise.all([
          fetchServiceSummary(project, timeRange),
          fetchUserKPI(project, timeRange),
          fetchDailyInsertionTrend(project, timeRange),
          fetchUserDetailedBreakdown(timeRange),
        ]);
        setServiceSummary(summary);
        setUserKPI(kpi);
        setDailyTrend(trend);
        setUserDetail(detail);
      } catch {
        setServiceSummary([]);
        setUserKPI([]);
        setDailyTrend([]);
        setUserDetail([]);
      } finally {
        setSummaryLoading(false);
      }
    };
    loadSummary();
  }, [project, timeRange]);

  // KPI calculations
  const kpiStats = useMemo(() => {
    const totalRecords = serviceSummary.reduce((sum, s) => sum + s.totalRecords, 0);
    const totalUsers = new Set(userKPI.map(u => u.username)).size;
    const avgPerUser = totalUsers > 0 ? Math.round(totalRecords / totalUsers) : 0;
    const topPerformer = userKPI[0];
    return { totalRecords, totalUsers, avgPerUser, topPerformer };
  }, [serviceSummary, userKPI]);

  // Group user detail by username
  const groupedUserDetail = useMemo(() => {
    const map = new Map<string, { total: number; rows: { service: string; project: string; count: number }[] }>();
    for (const row of userDetail) {
      const existing = map.get(row.username) || { total: 0, rows: [] };
      existing.total += row.count;
      existing.rows.push({ service: row.service, project: row.project, count: row.count });
      map.set(row.username, existing);
    }
    return Array.from(map.entries())
      .map(([username, data]) => ({ username, total: data.total, rows: data.rows.sort((a, b) => b.count - a.count) }))
      .sort((a, b) => b.total - a.total);
  }, [userDetail]);

  function getLabelByValue(value: string | number, list: LabelValue[]): string {
    return list.find((item) => item.value === value)?.label || String(value);
  }

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Project</CardTitle>
          </CardHeader>
          <CardContent>
            <Select value={project} onValueChange={setProject}>
              <SelectTrigger><SelectValue placeholder="Select project" /></SelectTrigger>
              <SelectContent>
                {projects.map((p: any) => (
                  <SelectItem key={p.value} value={p.value}>{p.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Time Period</CardTitle>
          </CardHeader>
          <CardContent>
            <Select value={timeRange} onValueChange={setTimeRange}>
              <SelectTrigger><SelectValue placeholder="Select time period" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="TODAY">Today</SelectItem>
                <SelectItem value="YESTERDAY">Yesterday</SelectItem>
                <SelectItem value="7">Last 7 Days</SelectItem>
                <SelectItem value="30">Last 30 Days</SelectItem>
                <SelectItem value="60">Last 60 Days</SelectItem>
                <SelectItem value="365">Last 365 Days</SelectItem>
              </SelectContent>
            </Select>
          </CardContent>
        </Card>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg"><Database className="h-5 w-5 text-blue-600" /></div>
              <div>
                <p className="text-sm text-muted-foreground">Total Records</p>
                <p className="text-2xl font-bold">{summaryLoading ? '...' : kpiStats.totalRecords.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-lg"><Users className="h-5 w-5 text-green-600" /></div>
              <div>
                <p className="text-sm text-muted-foreground">Active Users</p>
                <p className="text-2xl font-bold">{summaryLoading ? '...' : kpiStats.totalUsers}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-100 rounded-lg"><TrendingUp className="h-5 w-5 text-purple-600" /></div>
              <div>
                <p className="text-sm text-muted-foreground">Avg per User</p>
                <p className="text-2xl font-bold">{summaryLoading ? '...' : kpiStats.avgPerUser}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-yellow-100 rounded-lg"><Trophy className="h-5 w-5 text-yellow-600" /></div>
              <div>
                <p className="text-sm text-muted-foreground">Top Performer</p>
                <p className="text-lg font-bold truncate">{summaryLoading ? '...' : (kpiStats.topPerformer?.username || '-')}</p>
                {!summaryLoading && kpiStats.topPerformer && (
                  <p className="text-xs text-muted-foreground">{kpiStats.topPerformer.totalRecords} records</p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="overview">
        <TabsList className="grid w-full grid-cols-4 mb-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="trend">Trend</TabsTrigger>
          <TabsTrigger value="users">User KPI</TabsTrigger>
          <TabsTrigger value="userdetail">User Detail</TabsTrigger>
        </TabsList>

        {/* Trend: Daily insertion line chart */}
        <TabsContent value="trend">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" /> Daily Insertion Trend
              </CardTitle>
              <CardDescription>
                Total records inserted per day across all services — {getLabelByValue(project, projects)},{' '}
                {timeRange === 'TODAY' ? 'today' : timeRange === 'YESTERDAY' ? 'yesterday' : `last ${timeRange} days`}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {summaryLoading ? (
                <div className="text-center py-8 text-muted-foreground">Loading...</div>
              ) : dailyTrend.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">No data for this period</div>
              ) : (
                <div className="h-[400px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={dailyTrend} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis
                        dataKey="date"
                        angle={-45}
                        textAnchor="end"
                        height={70}
                        tick={{ fontSize: 12 }}
                      />
                      <YAxis />
                      <Tooltip
                        labelFormatter={(label) => `Date: ${label}`}
                        formatter={(value: number) => [value.toLocaleString(), 'Records']}
                      />
                      <Line
                        type="monotone"
                        dataKey="count"
                        name="Records Inserted"
                        stroke="#00A1D6"
                        strokeWidth={2}
                        dot={{ r: 3 }}
                        activeDot={{ r: 6 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Overview: Service breakdown */}
        <TabsContent value="overview">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5" /> Service Breakdown
              </CardTitle>
              <CardDescription>
                Total records inserted per service — {getLabelByValue(project, projects)},{' '}
                {timeRange === 'TODAY' ? 'today' : timeRange === 'YESTERDAY' ? 'yesterday' : `last ${timeRange} days`}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {summaryLoading ? (
                <div className="text-center py-8 text-muted-foreground">Loading...</div>
              ) : serviceSummary.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">No data for this period</div>
              ) : (
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Service</TableHead>
                        <TableHead className="text-right">Total Records</TableHead>
                        <TableHead className="text-right">Active Users</TableHead>
                        <TableHead className="text-right">Avg/User</TableHead>
                        <TableHead className="text-center">Performance</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {serviceSummary.sort((a, b) => b.totalRecords - a.totalRecords).map((s) => {
                        const avg = s.activeUsers > 0 ? Math.round(s.totalRecords / s.activeUsers) : 0;
                        return (
                          <TableRow key={s.service}>
                            <TableCell className="font-medium">{s.service}</TableCell>
                            <TableCell className="text-right font-bold">{s.totalRecords.toLocaleString()}</TableCell>
                            <TableCell className="text-right">{s.activeUsers}</TableCell>
                            <TableCell className="text-right">{avg}</TableCell>
                            <TableCell className="text-center">
                              <KPIBadge value={s.totalRecords} thresholds={[10, 50]} />
                            </TableCell>
                          </TableRow>
                        );
                      })}
                      <TableRow className="bg-muted/50 font-bold">
                        <TableCell>Total</TableCell>
                        <TableCell className="text-right">{kpiStats.totalRecords.toLocaleString()}</TableCell>
                        <TableCell className="text-right">{kpiStats.totalUsers}</TableCell>
                        <TableCell className="text-right">{kpiStats.avgPerUser}</TableCell>
                        <TableCell></TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* User KPI: All users ranked */}
        <TabsContent value="users">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="h-5 w-5" /> User Performance Ranking
              </CardTitle>
              <CardDescription>
                All users ranked by total insertions across all services
              </CardDescription>
            </CardHeader>
            <CardContent>
              {summaryLoading ? (
                <div className="text-center py-8 text-muted-foreground">Loading...</div>
              ) : userKPI.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">No data</div>
              ) : (
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="w-12 text-center">#</TableHead>
                        <TableHead>Username</TableHead>
                        <TableHead className="text-right">Total Records</TableHead>
                        <TableHead className="text-right">Services</TableHead>
                        <TableHead>Active In</TableHead>
                        <TableHead className="text-center">Rating</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {userKPI.map((user, idx) => (
                        <TableRow key={user.username}>
                          <TableCell className="text-center font-bold">
                            {idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : idx + 1}
                          </TableCell>
                          <TableCell className="font-medium">{user.username}</TableCell>
                          <TableCell className="text-right font-bold">{user.totalRecords.toLocaleString()}</TableCell>
                          <TableCell className="text-right">{user.servicesCount}</TableCell>
                          <TableCell className="text-xs text-muted-foreground max-w-[200px] truncate">{user.services}</TableCell>
                          <TableCell className="text-center">
                            <KPIBadge value={user.totalRecords} thresholds={[20, 100]} />
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* User Detail: Per-user breakdown by project and service */}
        <TabsContent value="userdetail">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" /> User Insertion Detail
              </CardTitle>
              <CardDescription>
                Each user&apos;s insertions broken down by project and service —{' '}
                {timeRange === 'TODAY' ? 'today' : timeRange === 'YESTERDAY' ? 'yesterday' : `last ${timeRange} days`}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {summaryLoading ? (
                <div className="text-center py-8 text-muted-foreground">Loading...</div>
              ) : groupedUserDetail.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">No data</div>
              ) : (
                <div className="space-y-4">
                  {groupedUserDetail.map((user) => (
                    <div key={user.username} className="border rounded-lg overflow-hidden">
                      <div className="bg-muted px-4 py-3 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className="font-semibold">{user.username}</span>
                          <Badge variant="secondary">{user.rows.length} entries</Badge>
                        </div>
                        <span className="font-bold text-primary text-lg">{user.total.toLocaleString()} records</span>
                      </div>
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Service</TableHead>
                            <TableHead>Project</TableHead>
                            <TableHead className="text-right">Records</TableHead>
                            <TableHead className="text-right">% of Total</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {user.rows.map((row, idx) => (
                            <TableRow key={`${row.service}-${row.project}-${idx}`}>
                              <TableCell>
                                <Badge variant="outline" className="text-xs">{row.service}</Badge>
                              </TableCell>
                              <TableCell className="text-sm">{row.project}</TableCell>
                              <TableCell className="text-right font-medium">{row.count.toLocaleString()}</TableCell>
                              <TableCell className="text-right text-muted-foreground">
                                {Math.round((row.count / user.total) * 100)}%
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

      </Tabs>
    </div>
  );
}
