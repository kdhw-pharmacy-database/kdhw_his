'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { format } from 'date-fns';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Pencil, ArrowLeft } from 'lucide-react';
import { type Attendee } from '../_components/vcm-form';

interface RecordDetail {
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
    attendees: string;
    discussion: string | null;
    decision: string | null;
    futureWork: string | null;
    publicConsultation: string | null;
    createdAt: string;
    updatedAt: string;
}

export default function ViewVcmPage() {
    const { id } = useParams<{ id: string }>();
    const router = useRouter();
    const [record, setRecord] = useState<RecordDetail | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetch(`/api/vcm/${id}`)
            .then(r => r.json())
            .then(data => { if (data.error) setError(data.error); else setRecord(data); })
            .catch(() => setError('Failed to load'))
            .finally(() => setIsLoading(false));
    }, [id]);

    if (isLoading) return <div className="container mx-auto py-16 text-center text-muted-foreground">Loading...</div>;
    if (error || !record) return <div className="container mx-auto py-16 text-center text-destructive">{error || 'Not found'}</div>;

    const attendees: Attendee[] = JSON.parse(record.attendees || '[]');

    return (
        <div className="container mx-auto py-8 max-w-6xl">
            <div className="mb-6 flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-primary">Meeting Minutes</h1>
                    <p className="text-muted-foreground text-sm">Village Committee — #{record.id}</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" onClick={() => router.push('/vcm')}>
                        <ArrowLeft className="h-4 w-4 mr-1" /> Back
                    </Button>
                    <Button onClick={() => router.push(`/vcm/${id}/edit`)}>
                        <Pencil className="h-4 w-4 mr-1" /> Edit
                    </Button>
                </div>
            </div>

            <div className="space-y-6">
                <Card>
                    <CardHeader><CardTitle className="text-base">Meeting Information</CardTitle></CardHeader>
                    <CardContent>
                        <dl className="grid grid-cols-2 gap-x-8 gap-y-3 text-sm md:grid-cols-3">
                            <div><dt className="text-muted-foreground">Clinic</dt><dd className="font-medium">{record.clinicName}</dd></div>
                            <div><dt className="text-muted-foreground">Date</dt><dd className="font-medium">{format(new Date(record.meetingDate), 'PP')}</dd></div>
                            <div><dt className="text-muted-foreground">Village</dt><dd className="font-medium">{record.villageName || '—'}</dd></div>
                            <div><dt className="text-muted-foreground">Township</dt><dd className="font-medium">{record.township || '—'}</dd></div>
                            <div><dt className="text-muted-foreground">Organization</dt><dd className="font-medium">{record.orgName || '—'}</dd></div>
                            <div><dt className="text-muted-foreground">Place</dt><dd className="font-medium">{record.place || '—'}</dd></div>
                        </dl>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle className="text-base">Attendance</CardTitle>
                            <div className="flex gap-6 text-sm font-medium">
                                <span>ကျား <span className="font-bold text-primary">{record.maleCount}</span></span>
                                <span>မ <span className="font-bold text-primary">{record.femaleCount}</span></span>
                                <span>စုစုပေါင်း <span className="font-bold text-primary">{record.totalCount}</span></span>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="p-0">
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm border-collapse">
                                <thead>
                                    <tr className="bg-muted">
                                        <th className="border px-2 py-1 text-center w-10">No.</th>
                                        <th className="border px-3 py-1 text-left">Name</th>
                                        <th className="border px-3 py-1 text-left">Work Performed</th>
                                        <th className="border px-3 py-1 text-center">Age</th>
                                        <th className="border px-3 py-1 text-center">Gender</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {attendees.length === 0 ? (
                                        <tr><td colSpan={5} className="border px-3 py-4 text-center text-muted-foreground">No attendees recorded</td></tr>
                                    ) : attendees.map((a, i) => (
                                        <tr key={i} className="hover:bg-muted/30">
                                            <td className="border px-2 py-1 text-center text-muted-foreground text-xs">{i + 1}</td>
                                            <td className="border px-3 py-1 font-medium">{a.name}</td>
                                            <td className="border px-3 py-1">{a.workPerformed || '—'}</td>
                                            <td className="border px-3 py-1 text-center">{a.age}</td>
                                            <td className="border px-3 py-1 text-center">
                                                <Badge variant={a.gender === 'M' ? 'default' : 'secondary'} className="text-xs">
                                                    {a.gender === 'M' ? 'ကျား' : a.gender === 'F' ? 'မ' : '—'}
                                                </Badge>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader><CardTitle className="text-base">Meeting Content</CardTitle></CardHeader>
                    <CardContent className="space-y-4 text-sm">
                        {record.discussion && (
                            <div><p className="text-muted-foreground font-medium mb-1">Discussion / ဆွေးနွေးချက်</p><p className="whitespace-pre-wrap">{record.discussion}</p></div>
                        )}
                        {record.decision && (
                            <div><p className="text-muted-foreground font-medium mb-1">Decision / ဆုံးဖြတ်ချက်</p><p className="whitespace-pre-wrap">{record.decision}</p></div>
                        )}
                        {record.futureWork && (
                            <div><p className="text-muted-foreground font-medium mb-1">Future Work / ရှေ့ဆက်လုပ်ဆောင်ရန်</p><p className="whitespace-pre-wrap">{record.futureWork}</p></div>
                        )}
                        {record.publicConsultation && (
                            <div><p className="text-muted-foreground font-medium mb-1">Public Consultation / ပြည်သူ့ဆွေးနွေးတင်ပြချက်</p><p className="whitespace-pre-wrap">{record.publicConsultation}</p></div>
                        )}
                        {!record.discussion && !record.decision && !record.futureWork && !record.publicConsultation && (
                            <p className="text-muted-foreground">No meeting content recorded</p>
                        )}
                    </CardContent>
                </Card>

                <p className="text-xs text-muted-foreground text-right">
                    Created: {format(new Date(record.createdAt), 'PPp')} · Updated: {format(new Date(record.updatedAt), 'PPp')}
                </p>
            </div>
        </div>
    );
}
