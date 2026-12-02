'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import HealthEduForm, { type HealthEduFormData, type Attendee } from '../../_components/health-edu-form';
import { format } from 'date-fns';

export default function EditHealthEduPage() {
    const { id } = useParams<{ id: string }>();
    const [initialData, setInitialData] = useState<HealthEduFormData | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetch(`/api/health-edu/${id}`)
            .then(r => r.json())
            .then(data => {
                if (data.error) { setError(data.error); return; }
                const attendees: Attendee[] = JSON.parse(data.attendees || '[]');
                setInitialData({
                    clinicName: data.clinicName,
                    sessionDate: format(new Date(data.sessionDate), 'yyyy-MM-dd'),
                    orgName: data.orgName || '',
                    recordNo: data.recordNo || '',
                    village: data.township || '',
                    selectedTopics: JSON.parse(data.sessionTopic || '[]'),
                    topicOther: data.topicOther || '',
                    attendees,
                    notes: data.notes || '',
                    reporterName: data.reporterName || '',
                    manualMaleUnder15: data.maleUnder15 || 0,
                    manualFemaleUnder15: data.femaleUnder15 || 0,
                    manualMaleOver15: data.maleOver15 || 0,
                    manualFemaleOver15: data.femaleOver15 || 0,
                    customVillageName: data.customVillageName || '',
                });
            })
            .catch(() => setError('Failed to load session'))
            .finally(() => setIsLoading(false));
    }, [id]);

    if (isLoading) return <div className="container mx-auto py-16 text-center text-muted-foreground">Loading...</div>;
    if (error) return <div className="container mx-auto py-16 text-center text-destructive">{error}</div>;

    return (
        <div className="container mx-auto py-8 max-w-5xl">
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-primary">Edit Session — RH Awareness</h1>
                <p className="text-muted-foreground text-sm">ကျန်းမာရေးပညာပေးဆွေးနွေးခြင်းပုံစံ</p>
            </div>
            {initialData && (
                <HealthEduForm initialData={initialData} sessionId={Number(id)} isEdit />
            )}
        </div>
    );
}
