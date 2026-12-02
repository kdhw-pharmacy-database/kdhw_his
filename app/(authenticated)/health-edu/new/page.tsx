'use client';

import HealthEduForm from '../_components/health-edu-form';

export default function NewHealthEduPage() {
    return (
        <div className="container mx-auto py-8 max-w-5xl">
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-primary">RH Awareness</h1>
                <p className="text-muted-foreground text-sm">ကျန်းမာရေးပညာပေးဆွေးနွေးခြင်းပုံစံ</p>
            </div>
            <HealthEduForm />
        </div>
    );
}
