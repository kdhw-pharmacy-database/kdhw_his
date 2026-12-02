'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import VcmForm, { type VcmFormData, type Attendee } from '../../_components/vcm-form';
import { format } from 'date-fns';

export default function EditVcmPage() {
    const { id } = useParams<{ id: string }>();
    const [initialData, setInitialData] = useState<VcmFormData | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetch(`/api/vcm/${id}`)
            .then(r => r.json())
            .then(data => {
                if (data.error) { setError(data.error); return; }
                const attendees: Attendee[] = JSON.parse(data.attendees || '[]');
                setInitialData({
                    village: data.village || '',
                    clinicName: data.clinicName,
                    township: data.township || '',
                    meetingDate: format(new Date(data.meetingDate), 'yyyy-MM-dd'),
                    orgName: data.orgName || '',
                    place: data.place || '',
                    attendees,
                    discussion: data.discussion || '',
                    decision: data.decision || '',
                    futureWork: data.futureWork || '',
                    publicConsultation: data.publicConsultation || '',
                });
            })
            .catch(() => setError('Failed to load'))
            .finally(() => setIsLoading(false));
    }, [id]);

    if (isLoading) return <div className="container mx-auto py-16 text-center text-muted-foreground">Loading...</div>;
    if (error) return <div className="container mx-auto py-16 text-center text-destructive">{error}</div>;

    return (
        <div className="container mx-auto py-8 max-w-6xl">
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-primary">Edit Meeting Minutes</h1>
                <p className="text-muted-foreground text-sm">ကျေးရွာကော်မတီအစည်းအဝေးမှတ်တမ်း</p>
            </div>
            {initialData && <VcmForm initialData={initialData} recordId={Number(id)} isEdit />}
        </div>
    );
}
