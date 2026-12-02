'use client';

import VhcForm from '../_components/vhc-form';

export default function NewVhcPage() {
    return (
        <div className="container mx-auto py-8 max-w-6xl">
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-primary">Village Health Committee Register</h1>
                <p className="text-muted-foreground text-sm">ကျေးရွာကျန်းမာရေးကော်မတီစာရင်း</p>
            </div>
            <VhcForm />
        </div>
    );
}
