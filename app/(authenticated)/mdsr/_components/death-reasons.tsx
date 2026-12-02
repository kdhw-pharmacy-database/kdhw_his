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

const directReasonOptions = [
  { value: '1', label: 'Obstetric hemorrhage' },
  { value: '2', label: 'Maternal sepsis' },
  { value: '3', label: 'Pregnancy with abortive outcome' },
  { value: '4', label: 'Unanticipated complications of management' },
  { value: '5', label: 'Hypertensive disorder' },
  { value: '6', label: 'Other obstetric complication' },
  // { value: "1", label: "Hemorrhage" },
  // { value: "2", label: "Hypertensive disorders" },
  // { value: "3", label: "Sepsis" },
  // { value: "4", label: "Obstructed labor" },
  // { value: "5", label: "Abortion complications" },
  // { value: "6", label: "Other" },
];

const indirectReasonOptions = [
  { value: '1', label: 'Pre-existing medical disease' },
  { value: '2', label: 'Disease of the respiratory system' },
  { value: '3', label: 'Disease of the circulatory system' },
  { value: '4', label: 'Malignancies' },
  { value: '5', label: 'Disease of the digestive system Infections' },
  { value: '6', label: 'Disease of the blood' },
  { value: '7', label: 'Infections' },
  { value: '99', label: 'Other' },
  // { value: "2", label: "Malaria" },
  // { value: "3", label: "Heart disease" },
  // { value: "4", label: "Tuberculosis" },
  // { value: "5", label: "HIV/AIDS" },
  // { value: "6", label: "Diabetes" },
  // { value: "7", label: "Other" },
];

interface DeathReasonsProps {
  form: UseFormReturn<MDSRFormValues>;
}

export function DeathReasons({ form }: DeathReasonsProps) {
  const directReasons = form.watch('directReasons');
  const indirectReasons = form.watch('indirectReasons');

  return (
    <Accordion type="single" collapsible>
      <AccordionItem value="death-reasons" className="rounded-lg border bg-card px-4 text-card-foreground shadow-[0_1px_2px_0_rgb(30_41_59/0.06),0_1px_3px_0_rgb(30_41_59/0.08)]">
        <AccordionTrigger className="text-lg font-semibold">
          ၈။ သေဆုံးရသည့် အကြောင်းအရင်း
        </AccordionTrigger>
        <AccordionContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-4">
            <div className="space-y-4">
              <FormField
                control={form.control}
                name="directReasons"
                render={() => (
                  <FormItem>
                    <FormLabel>
                      ကိုယ်ဝန်နှင့်တိုက်ရိုက်သက်ဆိုင်သောအကြောင်းအရင်း
                    </FormLabel>
                    <div className="space-y-3">
                      {directReasonOptions.map((reason) => (
                        <FormField
                          key={reason.value}
                          control={form.control}
                          name="directReasons"
                          render={({ field }) => (
                            <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                              <FormControl>
                                <Checkbox
                                  checked={field.value?.includes(reason.value)}
                                  onCheckedChange={(checked) => {
                                    const currentValue = field.value || [];
                                    const newValue = checked
                                      ? [...currentValue, reason.value]
                                      : currentValue.filter(
                                          (value) => value !== reason.value
                                        );
                                    field.onChange(newValue);
                                  }}
                                />
                              </FormControl>
                              <FormLabel className="font-normal">
                                {reason.label}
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

              {directReasons?.includes('6') && (
                <FormField
                  control={form.control}
                  name="directReasonOther"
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

            <div className="space-y-4">
              <FormField
                control={form.control}
                name="indirectReasons"
                render={() => (
                  <FormItem>
                    <FormLabel>
                      ကိုယ်ဝန်နှင့်သွယ်ဝိုက်သက်ဆိုင်သောအကြောင်းအရင်း
                    </FormLabel>
                    <div className="space-y-3">
                      {indirectReasonOptions.map((reason) => (
                        <FormField
                          key={reason.value}
                          control={form.control}
                          name="indirectReasons"
                          render={({ field }) => (
                            <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                              <FormControl>
                                <Checkbox
                                  checked={field.value?.includes(reason.value)}
                                  onCheckedChange={(checked) => {
                                    const currentValue = field.value || [];
                                    const newValue = checked
                                      ? [...currentValue, reason.value]
                                      : currentValue.filter(
                                          (value) => value !== reason.value
                                        );
                                    field.onChange(newValue);
                                  }}
                                />
                              </FormControl>
                              <FormLabel className="font-normal">
                                {reason.label}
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

              {indirectReasons?.includes('99') && (
                <FormField
                  control={form.control}
                  name="indirectReasonOther"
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
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
