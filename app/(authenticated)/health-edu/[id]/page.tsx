'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { format } from 'date-fns';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Pencil, ArrowLeft } from 'lucide-react';
import { type Attendee } from '../_components/health-edu-form';

interface SessionDetail {
    id: number;
    clinicName: string;
    sessionDate: string;
    orgName: string | null;
    recordNo: string | null;
    township: string | null;
    villageName: string | null;
    customVillageName: string | null;
    sessionTopic: string;
    topicOther: string | null;
    maleUnder15: number;
    femaleUnder15: number;
    maleOver15: number;
    femaleOver15: number;
    totalMale: number;
    totalFemale: number;
    grandTotal: number;
    attendees: string;
    notes: string | null;
    reporterName: string | null;
    createdAt: string;
    updatedAt: string;
}

export default function ViewHealthEduPage() {
    const { id } = useParams<{ id: string }>();
    const router = useRouter();
    const [session, setSession] = useState<SessionDetail | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetch(`/api/health-edu/${id}`)
            .then(r => r.json())
            .then(data => { if (data.error) setError(data.error); else setSession(data); })
            .catch(() => setError('Failed to load session'))
            .finally(() => setIsLoading(false));
    }, [id]);

    if (isLoading) return <div className="container mx-auto py-16 text-center text-muted-foreground">Loading...</div>;
    if (error || !session) return <div className="container mx-auto py-16 text-center text-destructive">{error || 'Not found'}</div>;

    const topics: string[] = JSON.parse(session.sessionTopic || '[]');
    const attendees: Attendee[] = JSON.parse(session.attendees || '[]');

    return (
        <div className="container mx-auto py-8 max-w-5xl">
            {/* Page header */}
            <div className="mb-6 flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-primary">RH Awareness</h1>
                    <p className="text-muted-foreground text-sm">Health Education Session — #{session.id}</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" onClick={() => router.push('/health-edu')}>
                        <ArrowLeft className="h-4 w-4 mr-1" /> Back
                    </Button>
                    <Button onClick={() => router.push(`/health-edu/${id}/edit`)}>
                        <Pencil className="h-4 w-4 mr-1" /> Edit
                    </Button>
                </div>
            </div>

            <div className="space-y-6">
                {/* Session Info */}
                <Card>
                    <CardHeader><CardTitle className="text-base">Session Information</CardTitle></CardHeader>
                    <CardContent>
                        <dl className="grid grid-cols-2 gap-x-8 gap-y-3 text-sm md:grid-cols-3">
                            <div>
                                <dt className="text-muted-foreground">Clinic Name / ဆေးခန်းအမည် </dt>
                                <dd className="font-medium">{session.clinicName}</dd>
                            </div>
                            <div>
                                <dt className="text-muted-foreground">Date / ရက်စွဲ</dt>
                                <dd className="font-medium">{format(new Date(session.sessionDate), 'PP')}</dd>
                            </div>
                            <div>
                                <dt className="text-muted-foreground">Organization / အဖွဲ့အစည်းအမည်</dt>
                                <dd className="font-medium">{session.orgName || '—'}</dd>
                            </div>
                            <div>
                                <dt className="text-muted-foreground">ကျန်းမာရေးပညာပေးသူ</dt>
                                <dd className="font-medium">{session.recordNo || '—'}</dd>
                            </div>
                            <div>
                                <dt className="text-muted-foreground">Village / ကျေးရွာ</dt>
                                <dd className="font-medium">{session.villageName || session.township || '—'}</dd>
                            </div>
                            {session.customVillageName && (
                                <div>
                                    <dt className="text-muted-foreground">Custom Village Name</dt>
                                    <dd className="font-medium">{session.customVillageName}</dd>
                                </div>
                            )}
                            <div>
                                <dt className="text-muted-foreground">Reporter / ကြီးကြပ်စစ်ဆေးသူအမည်</dt>
                                <dd className="font-medium">{session.reporterName || '—'}</dd>
                            </div>
                        </dl>
                    </CardContent>
                </Card>

                {/* Topics */}
                <Card>
                    <CardHeader><CardTitle className="text-base">ကျန်းမာရေးပညာပေးသည့်အကြောင်းအရာ</CardTitle></CardHeader>
                    <CardContent>
                        {topics.length === 0 ? (
                            <p className="text-muted-foreground text-sm">No topics selected</p>
                        ) : (
                            <div className="flex flex-wrap gap-2">
                                {topics.map(t => <Badge key={t} variant="secondary">{t}</Badge>)}
                            </div>
                        )}
                        {session.topicOther && (
                            <p className="mt-2 text-sm text-muted-foreground">Other: {session.topicOther}</p>
                        )}
                    </CardContent>
                </Card>

                {/* Attendance Register */}
                <Card>
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle className="text-base">Attendance Register / တက်ရောက်သူစာရင်း</CardTitle>
                            <div className="flex gap-6 text-sm font-medium">
                                <span>ကျား <span className="font-bold text-primary">{session.totalMale}</span></span>
                                <span>မ <span className="font-bold text-primary">{session.totalFemale}</span></span>
                                <span>စုစုပေါင်း <span className="font-bold text-primary">{session.grandTotal}</span></span>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="p-0">
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm border-collapse">
                                <thead>
                                    <tr className="bg-muted">
                                        <th className="border px-2 py-1 text-center w-10">နံပါတ်</th>
                                        <th className="border px-3 py-1 text-left">အမည်</th>
                                        <th className="border px-3 py-1 text-center">အသက်</th>
                                        <th className="border px-3 py-1 text-center">ကျား/မ</th>
                                        <th className="border px-3 py-1 text-left">အလုပ်အကိုင်</th>
                                        <th className="border px-3 py-1 text-center">မသန်စွမ်း</th>
                                        <th className="border px-3 py-1 text-center">IDP</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {attendees.length === 0 ? (
                                        <tr><td colSpan={7} className="border px-3 py-4 text-center text-muted-foreground">No attendees recorded</td></tr>
                                    ) : attendees.map((a, i) => (
                                        <tr key={i} className="hover:bg-muted/30">
                                            <td className="border px-2 py-1 text-center text-muted-foreground text-xs">{i + 1}</td>
                                            <td className="border px-3 py-1 font-medium">{a.name}</td>
                                            <td className="border px-3 py-1 text-center">{a.age}</td>
                                            <td className="border px-3 py-1 text-center">
                                                <Badge variant={a.sex === 'M' ? 'default' : 'secondary'} className="text-xs">
                                                    {a.sex === 'M' ? 'ကျား' : a.sex === 'F' ? 'မ' : '—'}
                                                </Badge>
                                            </td>
                                            <td className="border px-3 py-1">{a.occupation || '—'}</td>
                                            <td className="border px-3 py-1 text-center">{a.disability || '—'}</td>
                                            <td className="border px-3 py-1 text-center">{a.idp || '—'}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </CardContent>
                </Card>

                {/* Attendance Summary */}
                <Card>
                    <CardHeader><CardTitle className="text-base">ကျန်းမာရေးပညာပေးဆွေးနွေးသို့တက်ရောက်လူဦးရေအရေအတွက်</CardTitle></CardHeader>
                    <CardContent className="p-0">
                        <table className="w-full text-sm border-collapse">
                            <thead>
                                <tr className="bg-muted/50">
                                    <th className="border px-3 py-2 text-left">အသက်</th>
                                    <th className="border px-3 py-2 text-center">ကျား</th>
                                    <th className="border px-3 py-2 text-center">မ</th>
                                    <th className="border px-3 py-2 text-center">စုစုပေါင်း</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td className="border px-3 py-2">အသက် ၁၅ နှစ်အောက်</td>
                                    <td className="border px-3 py-2 text-center">{session.maleUnder15}</td>
                                    <td className="border px-3 py-2 text-center">{session.femaleUnder15}</td>
                                    <td className="border px-3 py-2 text-center">{session.maleUnder15 + session.femaleUnder15}</td>
                                </tr>
                                <tr>
                                    <td className="border px-3 py-2">၁၅ နှစ်နှင့်အထက်</td>
                                    <td className="border px-3 py-2 text-center">{session.maleOver15}</td>
                                    <td className="border px-3 py-2 text-center">{session.femaleOver15}</td>
                                    <td className="border px-3 py-2 text-center">{session.maleOver15 + session.femaleOver15}</td>
                                </tr>
                                <tr className="bg-muted/30 font-semibold">
                                    <td className="border px-3 py-2">စုစုပေါင်း</td>
                                    <td className="border px-3 py-2 text-center text-primary">{session.totalMale}</td>
                                    <td className="border px-3 py-2 text-center text-primary">{session.totalFemale}</td>
                                    <td className="border px-3 py-2 text-center text-primary">{session.grandTotal}</td>
                                </tr>
                            </tbody>
                        </table>
                    </CardContent>
                </Card>

                {/* Notes */}
                {session.notes && (
                    <Card>
                        <CardHeader><CardTitle className="text-base">မှတ်ချက် / Notes</CardTitle></CardHeader>
                        <CardContent><p className="text-sm whitespace-pre-wrap">{session.notes}</p></CardContent>
                    </Card>
                )}

                {/* Meta */}
                <p className="text-xs text-muted-foreground text-right">
                    Created: {format(new Date(session.createdAt), 'PPp')} · Updated: {format(new Date(session.updatedAt), 'PPp')}
                </p>
            </div>
        </div>
    );
}
