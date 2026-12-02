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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import type { MDSRFormValues } from '@/lib/validations/mdsr';

const ancVisitOptions = [
  { value: '1', label: 'Visit 1' },
  { value: '2', label: 'Visit 2' },
  { value: '3', label: 'Visit 3' },
  { value: '4', label: 'Visit 4' },
  { value: '5', label: 'Visit 5' },
  { value: '99', label: "No ANC visit (or) Don't know" },
];

interface PregnancyInformationProps {
  form: UseFormReturn<MDSRFormValues>;
}

export function PregnancyInformation({ form }: PregnancyInformationProps) {
  return (
    <Accordion type="single" collapsible>
      <AccordionItem value="pregnancy-info" className="rounded-lg border bg-card px-4 text-card-foreground shadow-[0_1px_2px_0_rgb(30_41_59/0.06),0_1px_3px_0_rgb(30_41_59/0.08)]">
        <AccordionTrigger className="text-lg font-semibold">
          ၄။ ကိုယ်ဝန်ဆောင်စဉ်ကာလတွင်း အချက်အလက်များ
        </AccordionTrigger>
        <AccordionContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 p-4">
            <FormField
              control={form.control}
              name="gravida"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    ကိုယ်ဝန်ဆောင်ကြိမ်{' '}
                    <span className="text-destructive">*</span>
                  </FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      min="0"
                      max="10"
                      value={field.value ?? ''}
                      onChange={(e) =>
                        field.onChange(
                          e.target.value === ''
                            ? 0
                            : Number.parseInt(e.target.value)
                        )
                      }
                      onBlur={field.onBlur}
                      name={field.name}
                      ref={field.ref}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="para"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    မွေးဖွားကြိမ် <span className="text-destructive">*</span>
                  </FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      min="0"
                      max="10"
                      value={field.value ?? ''}
                      onChange={(e) =>
                        field.onChange(
                          e.target.value === ''
                            ? 0
                            : Number.parseInt(e.target.value)
                        )
                      }
                      onBlur={field.onBlur}
                      name={field.name}
                      ref={field.ref}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="abortion"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    ကိုယ်ဝန်ပျက်ကြိမ်{' '}
                    <span className="text-destructive">*</span>
                  </FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      min="0"
                      max="10"
                      value={field.value ?? ''}
                      onChange={(e) =>
                        field.onChange(
                          e.target.value === ''
                            ? 0
                            : Number.parseInt(e.target.value)
                        )
                      }
                      onBlur={field.onBlur}
                      name={field.name}
                      ref={field.ref}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="ancVisitTotal"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    ကိုယ်ဝန်ဆောင်စောင့်ရှောက်မှုခံယူသောအကြိမ်ရေ{' '}
                    <span className="text-destructive">*</span>
                  </FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      min="0"
                      max="10"
                      value={field.value ?? ''}
                      onChange={(e) =>
                        field.onChange(
                          e.target.value === ''
                            ? 0
                            : Number.parseInt(e.target.value)
                        )
                      }
                      onBlur={field.onBlur}
                      name={field.name}
                      ref={field.ref}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="ancVisitCount"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    ANC Visits <span className="text-destructive">*</span>
                  </FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select ANC visits" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {ancVisitOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
