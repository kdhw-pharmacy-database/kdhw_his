'use client';

import VcmForm from '../_components/vcm-form';

export default function NewVcmPage() {
    return (
        <div className="container mx-auto py-8 max-w-6xl">
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-primary">Village Committee Meeting Minutes</h1>
                <p className="text-muted-foreground text-sm">ကျေးရွာကော်မတီအစည်းအဝေးမှတ်တမ်း</p>
            </div>
            <VcmForm />
        </div>
    );
}
