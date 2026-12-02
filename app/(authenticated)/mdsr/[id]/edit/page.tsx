'use client';

import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter, useParams } from 'next/navigation';
import { mdsrFormSchema, type MDSRFormValues } from '@/lib/validations/mdsr';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';
import { MDSRForm } from '../../_components/mdsr-form';
import { z } from 'zod';

export default function EditMDSRPage() {
  const router = useRouter();
  const params = useParams();
  const [isLoading, setIsLoading] = useState(true);

  const form = useForm<MDSRFormValues>({
    resolver: zodResolver(mdsrFormSchema),
    defaultValues: {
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
    },
  });

  useEffect(() => {
    async function fetchReport() {
      try {
        const response = await fetch(`/api/mdsr/${params.id}`);
        if (!response.ok) throw new Error('Failed to fetch report');

        const data = await response.json();

        // Transform the data to match form structure
        const formData: MDSRFormValues = {
          year: data.year || new Date().getFullYear(),
          month: data.month || new Date().getMonth() + 1,
          projectId: data.projectId,
          state: data.state || 'DIV-04',
          township: data.township || '',
          townshipOther: data.townshipOther || '',
          village: data.village || '',
          villageOther: data.villageOther || '',
          nearestClinic: data.nearestClinic || '',
          nearestClinicOther: data.nearestClinicOther || '',
          distanceMiles: data.distanceMiles || 0,
          distanceHours: data.distanceHours || 0,
          distanceMinutes: data.distanceMinutes || 0,
          transportMethod: data.transportMethod || '',
          transportOther: data.transportOther || '',
          deceasedName: data.deceasedName || '',
          ethnicity: data.ethnicity || '',
          age: data.age || 0,
          deathPeriod: data.deathPeriod || '1',
          weeksBeforeBirth: data.weeksBeforeBirth || null,
          monthsBeforeBirth: data.monthsBeforeBirth || '',
          hoursAfterBirth: data.hoursAfterBirth,
          daysAfterBirth: data.daysAfterBirth || '',
          gravida: data.gravida || 0,
          para: data.para || 0,
          abortion: data.abortion || 0,
          ancVisitTotal: data.ancVisits || 0,
          ancVisitCount: data.ancVisitCount || '0',
          ancVisit1Provider: data.ancVisit1Provider || '',
          ancVisit1Place: data.ancVisit1Place || '',
          ancVisit1PlaceOther: data.ancVisit1PlaceOther || '',
          ancVisit2Provider: data.ancVisit2Provider || '',
          ancVisit2Place: data.ancVisit2Place || '',
          ancVisit2PlaceOther: data.ancVisit2PlaceOther || '',
          ancVisit3Provider: data.ancVisit3Provider || '',
          ancVisit3Place: data.ancVisit3Place || '',
          ancVisit3PlaceOther: data.ancVisit3PlaceOther || '',
          ancVisit4Provider: data.ancVisit4Provider || '',
          ancVisit4Place: data.ancVisit4Place || '',
          ancVisit4PlaceOther: data.ancVisit4PlaceOther || '',
          ancVisit5Provider: data.ancVisit5Provider || '',
          ancVisit5Place: data.ancVisit5Place || '',
          ancVisit5PlaceOther: data.ancVisit5PlaceOther || '',
          riskSymptoms: data.riskSymptoms || [],
          riskSymptomOther: data.riskSymptomOther || '',
          deliveryProvider: data.deliveryProvider || [],
          deliveryPlace: data.deliveryPlace || [],
          deliveryProviderOther: data.deliveryProviderOther || '',
          deliveryPlaceOther: data.deliveryPlaceOther || '',
          postnatalProvider: data.postnatalProvider || [],
          postnatalPlace: data.postnatalPlace || [],
          postnatalProviderOther: data.postnatalProviderOther || '',
          postnatalPlaceOther: data.postnatalPlaceOther || '',
          directReasons: data.directReasons || [],
          indirectReasons: data.indirectReasons || [],
          directReasonOther: data.directReasonOther || '',
          indirectReasonOther: data.indirectReasonOther || '',
          deathLocation: data.deathLocation || '1',
          deathTime: data.deathTime || '',
          deathDate: data.deathDate
            ? new Date(data.deathDate).toISOString().split('T')[0]
            : '',
          deathSummary: data.deathSummary || '',
          facilityName: data.facilityName || '',
          facilityTownship: data.facilityTownship || '',
          facilityType: data.facilityType || '',
          admissionTime: data.admissionTime || '',
          admissionDate: data.admissionDate
            ? new Date(data.admissionDate).toISOString().split('T')[0]
            : '',
          delay1: data.delay1 || false,
          delay1Reason1: data.delay1Reason1 || '',
          delay1Reason2: data.delay1Reason2 || '',
          delay1Reason3: data.delay1Reason3 || '',
          delay2: data.delay2 || false,
          delay2Reason1: data.delay2Reason1 || '',
          delay2Reason2: data.delay2Reason2 || '',
          delay2Reason3: data.delay2Reason3 || '',
          delay3: data.delay3 || false,
          delay3Reason1: data.delay3Reason1 || '',
          delay3Reason2: data.delay3Reason2 || '',
          delay3Reason3: data.delay3Reason3 || '',
          lessonsLearned: data.lessonsLearned || '',
          solutions: data.solutions,
          investigationDate: data.investigationDate
            ? new Date(data.investigationDate).toISOString().split('T')[0]
            : '',
          reportDate: data.reportDate
            ? new Date(data.reportDate).toISOString().split('T')[0]
            : '',
          reporterName: data.reporterName || '',
          reporterPosition: data.reporterPosition || '',
          reporterState: data.reporterState || '',
          reporterTownship: data.reporterTownship || '',
          reporterVillage: data.reporterVillage || '',
          reporterClinic: data.reporterClinic || '',
          remark: data.remark || '',
        };

        form.reset(formData);
      } catch (error) {
        toast('Error', {
          description: 'Failed to load MDSR report',
        });
        router.push('/mdsr');
      } finally {
        setIsLoading(false);
      }
    }

    if (params.id) {
      fetchReport();
    }
  }, [params.id, form, toast, router]);

  useEffect(() => {
    //console.log('Zod validation errors:', form.formState.errors);
  }, [form.formState.errors]);

  async function onSubmit(data: MDSRFormValues) {
    //console.log('Form data before submit:', data); // 👈 Add this
    try {
      const response = await fetch(`/api/mdsr/${params.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
    } catch (error) {
      console.error('Form submission error:', error); // 👈 Add this
      toast('Error', {
        description: 'Failed to update MDSR report. Please try again.',
      });
    }

    try {
      const response = await fetch(`/api/mdsr/${params.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error('Failed to update form');
      }

      toast('Success', {
        description: 'MDSR report has been successfully updated',
      });

      router.push('/mdsr');
    } catch (error) {
      toast('Error', {
        description: 'Failed to update MDSR report. Please try again.',
      });
    }
  }

  if (isLoading) {
    return (
      <div className="container mx-auto py-10">
        <div className="flex items-center justify-center">
          <p className="text-muted-foreground">Loading report...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-10">
      <div className="mb-8 flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-3xl font-bold text-primary">Edit MDSR Report</h1>
      </div>

      <MDSRForm
        form={form}
        onSubmit={onSubmit}
        isSubmitting={form.formState.isSubmitting}
        isEdit
      />
    </div>
  );
}
