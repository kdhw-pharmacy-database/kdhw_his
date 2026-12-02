'use client';
import type { UseFormReturn } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Form } from '@/components/ui/form';
import type { MDSRFormValues } from '@/lib/validations/mdsr';
import { ReportInformation } from './report-information';
import { DeceasedLocation } from './deceased-location';
import { DeathInformation } from './death-information';
import { PregnancyInformation } from './pregnancy-information';
import { ANCVisits } from './anc-visits';
import { RiskSymptoms } from './risk-symptoms';
import { DeliveryInformation } from './delivery-information';
import { PostnatalInformation } from './postnatal-information';
import { DeathReasons } from './death-reasons';
import { DeathLocation } from './death-location';
import { DelaysAndReporter } from './delays-and-reporter';

interface MDSRFormProps {
  form: UseFormReturn<MDSRFormValues>;
  onSubmit: (data: MDSRFormValues) => Promise<void>;
  isSubmitting: boolean;
  isEdit?: boolean;
}

export function MDSRForm({
  form,
  onSubmit,
  isSubmitting,
  isEdit = false,
}: MDSRFormProps) {
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <ReportInformation form={form} />
        <DeceasedLocation form={form} />
        <DeathInformation form={form} />
        <PregnancyInformation form={form} />
        <ANCVisits form={form} />
        <RiskSymptoms form={form} />
        <DeliveryInformation form={form} />
        <PostnatalInformation form={form} />
        <DeathReasons form={form} />
        <DeathLocation form={form} />
        <DelaysAndReporter form={form} />

        <div className="flex gap-4 justify-center pt-6">
          <Button
            type="button"
            variant="outline"
            onClick={() => form.reset()}
            disabled={isSubmitting}
          >
            {isEdit ? 'Reset' : 'Clear'}
          </Button>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Saving...' : isEdit ? 'Update' : 'Save'}
          </Button>
        </div>
      </form>
    </Form>
  );
}
