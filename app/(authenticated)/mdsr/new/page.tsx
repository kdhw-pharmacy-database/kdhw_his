'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';

import { mdsrFormSchema, type MDSRFormValues } from '@/lib/validations/mdsr';
import { MDSRForm } from '../_components/mdsr-form';
import { toast } from 'sonner';
import { useEffect } from 'react';
import { getLocalstoreValue } from '@/lib/utils';

export default function NewMDSRPage() {
  const router = useRouter();

  const form = useForm<MDSRFormValues>({
    resolver: zodResolver(mdsrFormSchema),
    defaultValues: {
      year: new Date().getFullYear(),
      month: new Date().getMonth() + 1,
      // projectId: 'P-001',
      state: 'DIV-04',
      distanceMiles: 0,
      distanceHours: 0,
      distanceMinutes: 0,
      age: 0,
      gravida: 0,
      para: 0,
      abortion: 0,
      ancVisitTotal: 0,
      riskSymptoms: [],
      directReasons: [],
      indirectReasons: [],
      delay1: false,
      delay2: false,
      delay3: false,

      township: '',
      village: '',
      reporterState: 'DIV-04',
    },
  });
  useEffect(() => {
    document.title = 'New MDSR Report';
    let projectId = getLocalstoreValue('project');
    form.setValue('projectId', projectId || 'NONE');
  }, []);
  async function onSubmit(data: MDSRFormValues) {
    try {
      const response = await fetch('/api/mdsr', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error('Failed to submit form');
      }

      toast('Success', {
        description: 'MDSR report has been successfully submitted',
      });

      // router.push('/mdsr');
      form.reset({
        year: new Date().getFullYear(),
        month: new Date().getMonth() + 1,
        projectId: 'P-001',
        state: 'DIV-04',
        distanceMiles: 0,
        distanceHours: 0,
        distanceMinutes: 0,
        age: 0,
        gravida: 0,
        para: 0,
        abortion: 0,
        ancVisitTotal: 0,
        riskSymptoms: [],
        directReasons: [],
        indirectReasons: [],
        delay1: false,
        delay2: false,
        delay3: false,
        reporterState: 'DIV-04',
      });

      // Scroll to top after reset
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
      toast('Error', {
        description: 'Failed to submit MDSR report. Please try again.',
      });
    }
  }

  return (
    <div className="container mx-auto py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-primary">
          Maternal Death Surveillance and Response (MDSR) Report
        </h1>
      </div>

      <MDSRForm
        form={form}
        onSubmit={onSubmit}
        isSubmitting={form.formState.isSubmitting}
      />
    </div>
  );
}
