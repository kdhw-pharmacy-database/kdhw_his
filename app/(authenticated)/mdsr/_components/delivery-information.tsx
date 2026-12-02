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
import { ancProviderPositionOptions } from '@/lib/constants';
import { MultiSelect } from '@/components/ui/multi-select';

// const providerOptions = [
//   { value: '1', label: 'Doctor' },
//   { value: '2', label: 'Nurse/Midwife' },
//   { value: '3', label: 'Health Assistant' },
//   { value: '4', label: 'Community Health Worker' },
//   { value: '5', label: 'Traditional Birth Attendant' },
//   { value: '9', label: 'Other' },
// ];

const placeOptions = [
  { value: '1', label: 'အိမ်' },
  { value: '2', label: 'တိုင်းရင်းသားကျန်းမာရေးအဖွဲ့အစည်းဆေးခန်း' },
  { value: '3', label: 'ကျေးလက်ကျန်းမာရေးဌာန' },
  { value: '4', label: 'ပုဂ္ဂလိကဆေးခန်း' },
  { value: '5', label: 'တိုက်နယ်ဆေးရုံ' },
  { value: '6', label: 'မြို့နယ်ဆေးရုံ' },
  { value: '7', label: 'တိုင်းရင်းသားကျန်းမာရေးအဖွဲ့အစည်းများဆေးရုံ' },
  { value: '8', label: 'ပုဂ္ဂလိကဆေးရုံ' },
  { value: '9', label: 'အခြား' },
  // { value: '10', label: 'မသိ/ မမှတ်မိပါ' },
];

/*
 { value: '1', label: 'Secondary Care' },
  { value: '2', label: 'Clinic' },
  { value: '3', label: 'Outreach' },
  { value: '4', label: 'Home' },
  { value: '5', label: 'တိုက်နယ်ဆေးရုံ' },
 { value: '8', label: 'ပုဂ္ဂလိကဆေးရုံ' },
  { value: '9', label: 'Other' },    
    */
interface DeliveryInformationProps {
  form: UseFormReturn<MDSRFormValues>;
}

export function DeliveryInformation({ form }: DeliveryInformationProps) {
  const deathPeriod = form.watch('deathPeriod');
  const deliveryProvider = form.watch('deliveryProvider');
  const deliveryPlace = form.watch('deliveryPlace');

  if (deathPeriod !== '2' && deathPeriod !== '3') {
    return null;
  }

  return (
    <Accordion type="single" collapsible>
      <AccordionItem value="delivery-info" className="rounded-lg border bg-card px-4 text-card-foreground shadow-[0_1px_2px_0_rgb(30_41_59/0.06),0_1px_3px_0_rgb(30_41_59/0.08)]">
        <AccordionTrigger className="text-lg font-semibold">
          ၆။ မွေးဖွားနေစဉ်ကာလ အချက်အလက်များ
        </AccordionTrigger>
        <AccordionContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-4">
            <FormField
              control={form.control}
              name="deliveryProvider"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    ဝန်ဆောင်မှုပေးခဲ့သူ၏ ရာထူး{' '}
                    <span className="text-destructive">*</span>
                  </FormLabel>
                  {/* <Select onValueChange={field.onChange} value={field.value}> */}
                  <FormControl>
                    <MultiSelect
                      options={ancProviderPositionOptions}
                      selected={field.value || []}
                      onChange={field.onChange}
                      placeholder="Select providers"
                    />
                    {/* <SelectTrigger>
                        <SelectValue placeholder="Select provider" />
                      </SelectTrigger> */}
                  </FormControl>
                  {/* <SelectContent>
                      {ancProviderPositionOptions.map((row: any) => (
                        <SelectItem key={row.value} value={row.value}>
                          {row.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select> */}
                  <FormMessage />
                </FormItem>
              )}
            />

            {deliveryProvider?.includes('10') && (
              <FormField
                control={form.control}
                name="deliveryProviderOther"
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

            <FormField
              control={form.control}
              name="deliveryPlace"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    ဝန်ဆောင်မှုရယူခဲ့သော နေရာ{' '}
                    <span className="text-destructive">*</span>
                  </FormLabel>
                  {/* <Select onValueChange={field.onChange} value={field.value}> */}
                  <FormControl>
                    <MultiSelect
                      options={placeOptions}
                      selected={field.value || []}
                      onChange={field.onChange}
                      placeholder="Select places"
                    />
                    {/* <SelectTrigger>
                        <SelectValue placeholder="Select place" />
                      </SelectTrigger> */}
                  </FormControl>
                  {/* <SelectContent>
                      {placeOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select> */}
                  <FormMessage />
                </FormItem>
              )}
            />

            {deliveryPlace?.includes('9') && (
              <FormField
                control={form.control}
                name="deliveryPlaceOther"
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
