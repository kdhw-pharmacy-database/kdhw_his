'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { format } from 'date-fns';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Pencil, ArrowLeft } from 'lucide-react';
import { type Member } from '../_components/vhc-form';

interface RegisterDetail {
    id: number;
    clinicName: string;
    registerDate: string;
    village: string | null;
    villageName: string | null;
    place: string | null;
    maleCount: number;
    femaleCount: number;
    totalCount: number;
    members: string;
    createdAt: string;
    updatedAt: string;
}

export default function ViewVhcPage() {
    const { id } = useParams<{ id: string }>();
    const router = useRouter();
    const [register, setRegister] = useState<RegisterDetail | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetch(`/api/vhc/${id}`)
            .then(r => r.json())
            .then(data => { if (data.error) setError(data.error); else setRegister(data); })
            .catch(() => setError('Failed to load register'))
            .finally(() => setIsLoading(false));
    }, [id]);

    if (isLoading) return <div className="container mx-auto py-16 text-center text-muted-foreground">Loading...</div>;
    if (error || !register) return <div className="container mx-auto py-16 text-center text-destructive">{error || 'Not found'}</div>;

    const members: Member[] = JSON.parse(register.members || '[]');

    return (
        <div className="container mx-auto py-8 max-w-6xl">
            <div className="mb-6 flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-primary">VHC Register</h1>
                    <p className="text-muted-foreground text-sm">Village Health Committee — #{register.id}</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" onClick={() => router.push('/vhc')}>
                        <ArrowLeft className="h-4 w-4 mr-1" /> Back
                    </Button>
                    <Button onClick={() => router.push(`/vhc/${id}/edit`)}>
                        <Pencil className="h-4 w-4 mr-1" /> Edit
                    </Button>
                </div>
            </div>

            <div className="space-y-6">
                <Card>
                    <CardHeader><CardTitle className="text-base">Register Information</CardTitle></CardHeader>
                    <CardContent>
                        <dl className="grid grid-cols-2 gap-x-8 gap-y-3 text-sm md:grid-cols-3">
                            <div>
                                <dt className="text-muted-foreground">Clinic Name</dt>
                                <dd className="font-medium">{register.clinicName}</dd>
                            </div>
                            <div>
                                <dt className="text-muted-foreground">Date</dt>
                                <dd className="font-medium">{format(new Date(register.registerDate), 'PP')}</dd>
                            </div>
                            <div>
                                <dt className="text-muted-foreground">Village</dt>
                                <dd className="font-medium">{register.villageName || '—'}</dd>
                            </div>
                            <div>
                                <dt className="text-muted-foreground">Place</dt>
                                <dd className="font-medium">{register.place || '—'}</dd>
                            </div>
                        </dl>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle className="text-base">Committee Members</CardTitle>
                            <div className="flex gap-6 text-sm font-medium">
                                <span>ကျား <span className="font-bold text-primary">{register.maleCount}</span></span>
                                <span>မ <span className="font-bold text-primary">{register.femaleCount}</span></span>
                                <span>စုစုပေါင်း <span className="font-bold text-primary">{register.totalCount}</span></span>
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
                                        <th className="border px-3 py-1 text-left">Responsible</th>
                                        <th className="border px-3 py-1 text-center">Age</th>
                                        <th className="border px-3 py-1 text-center">Gender</th>
                                        <th className="border px-3 py-1 text-left">Work Performed</th>
                                        <th className="border px-3 py-1 text-left">Race</th>
                                        <th className="border px-3 py-1 text-left">Education</th>
                                        <th className="border px-3 py-1 text-center">Starting</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {members.length === 0 ? (
                                        <tr><td colSpan={9} className="border px-3 py-4 text-center text-muted-foreground">No members recorded</td></tr>
                                    ) : members.map((m, i) => (
                                        <tr key={i} className="hover:bg-muted/30">
                                            <td className="border px-2 py-1 text-center text-muted-foreground text-xs">{i + 1}</td>
                                            <td className="border px-3 py-1 font-medium">{m.name}</td>
                                            <td className="border px-3 py-1">{m.responsible || '—'}</td>
                                            <td className="border px-3 py-1 text-center">{m.age}</td>
                                            <td className="border px-3 py-1 text-center">
                                                <Badge variant={m.gender === 'M' ? 'default' : 'secondary'} className="text-xs">
                                                    {m.gender === 'M' ? 'ကျား' : m.gender === 'F' ? 'မ' : '—'}
                                                </Badge>
                                            </td>
                                            <td className="border px-3 py-1">{m.workPerformed || '—'}</td>
                                            <td className="border px-3 py-1">{m.race || '—'}</td>
                                            <td className="border px-3 py-1">{m.education || '—'}</td>
                                            <td className="border px-3 py-1 text-center">{m.startingDate || '—'}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </CardContent>
                </Card>

                <p className="text-xs text-muted-foreground text-right">
                    Created: {format(new Date(register.createdAt), 'PPp')} · Updated: {format(new Date(register.updatedAt), 'PPp')}
                </p>
            </div>
        </div>
    );
}
