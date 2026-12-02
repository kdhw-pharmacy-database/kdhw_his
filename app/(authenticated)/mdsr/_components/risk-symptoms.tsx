'use client';

import type { UseFormReturn } from 'react-hook-form';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import type { MDSRFormValues } from '@/lib/validations/mdsr';

const riskSymptomOptions = [
  { value: '1', label: 'သွေးအားနည်းခြင်း' },
  { value: '2', label: 'ပြင်းထန်ငှက်ဖျားရောဂါ' },
  { value: '3', label: '4 ကြိမ်နှင့်အထက် ကိုယ်ဝန်ဆောင်ဖူးခြင်း' },
  { value: '4', label: 'ကိုယ်ဝန်ဆောင်စဉ် သွေးဆင်းခြင်း' },
  { value: '5', label: 'သွေးတိုးခြင်း' },
  { value: '6', label: 'ယခင်ကိုယ်ဝန်အား ခွဲမွေးဖူးခြင်း' },
  { value: '7', label: 'HIV/AIDS' },
  { value: '8', label: 'ဆီးချိုရောဂါ' },
  { value: '9', label: 'အမြွှာကိုယ်ဝန်' },
  { value: '10', label: 'မည်သည့်လက္ခဏာမှ မတွေ့ရပါ' },
  { value: '11', label: 'အခြား' },
];

interface RiskSymptomsProps {
  form: UseFormReturn<MDSRFormValues>;
}

export function RiskSymptoms({ form }: RiskSymptomsProps) {
  const riskSymptoms = form.watch('riskSymptoms');

  return (
    <Accordion type="single" collapsible>
      <AccordionItem value="risk-symptoms" className="rounded-lg border bg-card px-4 text-card-foreground shadow-[0_1px_2px_0_rgb(30_41_59/0.06),0_1px_3px_0_rgb(30_41_59/0.08)]">
        <AccordionTrigger className="text-lg font-semibold">
          ၅။ ကိုယ်ဝန်ဆောင်စဉ်ကာလအတွင်း တွေ့ရှိခဲ့သော ဖြစ်နိုင်ချေ
          အန္တရာယ်လက္ခဏာများ
        </AccordionTrigger>
        <AccordionContent>
          <div className="space-y-6 p-4">
            <FormField
              control={form.control}
              name="riskSymptoms"
              render={() => (
                <FormItem>
                  <FormLabel>
                    ကိုယ်ဝန်ဆောင်စဉ်ကာလအတွင်းတွေ့ရှိခဲ့သောဖြစ်နိုင်ချေအန္တရာယ်လက္ခဏာများ
                  </FormLabel>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {riskSymptomOptions.map((symptom) => (
                      <FormField
                        key={symptom.value}
                        control={form.control}
                        name="riskSymptoms"
                        render={({ field }) => (
                          <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                            <FormControl>
                              <Checkbox
                                checked={field.value?.includes(symptom.value)}
                                onCheckedChange={(checked) => {
                                  const currentValue = field.value || [];
                                  const newValue = checked
                                    ? [...currentValue, symptom.value]
                                    : currentValue.filter(
                                        (value) => value !== symptom.value
                                      );
                                  field.onChange(newValue);
                                }}
                              />
                            </FormControl>
                            <FormLabel className="font-normal">
                              {symptom.label}
                            </FormLabel>
                          </FormItem>
                        )}
                      />
                    ))}
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />

            {riskSymptoms?.includes('11') && (
              <FormField
                control={form.control}
                name="riskSymptomOther"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>အခြား</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
