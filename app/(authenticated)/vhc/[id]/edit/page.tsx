'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import VhcForm, { type VhcFormData, type Member } from '../../_components/vhc-form';
import { format } from 'date-fns';

export default function EditVhcPage() {
    const { id } = useParams<{ id: string }>();
    const [initialData, setInitialData] = useState<VhcFormData | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetch(`/api/vhc/${id}`)
            .then(r => r.json())
            .then(data => {
                if (data.error) { setError(data.error); return; }
                const members: Member[] = JSON.parse(data.members || '[]');
                setInitialData({
                    clinicName: data.clinicName,
                    registerDate: format(new Date(data.registerDate), 'yyyy-MM-dd'),
                    village: data.village || '',
                    place: data.place || '',
                    members,
                });
            })
            .catch(() => setError('Failed to load register'))
            .finally(() => setIsLoading(false));
    }, [id]);

    if (isLoading) return <div className="container mx-auto py-16 text-center text-muted-foreground">Loading...</div>;
    if (error) return <div className="container mx-auto py-16 text-center text-destructive">{error}</div>;

    return (
        <div className="container mx-auto py-8 max-w-6xl">
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-primary">Edit Register — VHC</h1>
                <p className="text-muted-foreground text-sm">ကျေးရွာကျန်းမာရေးကော်မတီစာရင်း</p>
            </div>
            {initialData && (
                <VhcForm initialData={initialData} registerId={Number(id)} isEdit />
            )}
        </div>
    );
}
