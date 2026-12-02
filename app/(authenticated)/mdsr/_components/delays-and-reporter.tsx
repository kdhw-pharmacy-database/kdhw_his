'use client';

import type { UseFormReturn } from 'react-hook-form';
import useSWR from 'swr';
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
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import type { MDSRFormValues } from '@/lib/validations/mdsr';
import { Combobox } from '@/components/ui/combobox';

interface DelaysAndReporterProps {
  form: UseFormReturn<MDSRFormValues>;
}

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export function DelaysAndReporter({ form }: DelaysAndReporterProps) {
  const delay1 = form.watch('delay1');
  const delay2 = form.watch('delay2');
  const delay3 = form.watch('delay3');

  const reporterTownshipValue = form.watch('reporterTownship');

  const {
    data: states,
    error: statesError,
    isLoading: statesIsLoading,
  } = useSWR('/api/divisions', fetcher);

  const {
    data: townships,
    error: townshipsError,
    isLoading: townshipsIsLoading,
  } = useSWR('/api/townships', fetcher);

  const selectedReporterTownshipId = townships?.find(
    (t: any) => t.value === reporterTownshipValue
  )?.value;
  const {
    data: reporterVillages,
    error: reporterVillagesError,
    isLoading: reporterVillagesIsLoading,
  } = useSWR(
    selectedReporterTownshipId ? `/api/villages/lightweight` : null,
    fetcher
  );

  const {
    data: reporterClinics,
    error: reporterClinicsError,
    isLoading: reporterClinicsIsLoading,
  } = useSWR(`/api/clinics`, fetcher);

  return (
    <Accordion type="single" collapsible>
      <AccordionItem value="delays-reporter" className="rounded-lg border bg-card px-4 text-card-foreground shadow-[0_1px_2px_0_rgb(30_41_59/0.06),0_1px_3px_0_rgb(30_41_59/0.08)]">
        <AccordionTrigger className="text-lg font-semibold">
          ၁၀။ တွေ့ရှိရသော နှောင့်နှေးခြင်းအကြောင်းအရာများ
        </AccordionTrigger>
        <AccordionContent>
          <div className="space-y-6 p-4">
            {/* Delays Section */}
            <div className="space-y-4">
              <FormField
                control={form.control}
                name="delay1"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                    <FormControl>
                      <Checkbox
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                    <FormLabel className="font-normal">
                      ပထမအဆင့် - ကျန်းမာရေးစောင့်ရှောက်မှုခံယူရန်
                      ဆုံးဖြတ်ချက်ချမှု နှောင့်နှေးခြင်း။
                    </FormLabel>
                  </FormItem>
                )}
              />

              {delay1 && (
                <div className="pl-8 space-y-4">
                  <FormField
                    control={form.control}
                    name="delay1Reason1"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          ပထမအဆင့် - ကျန်းမာရေးစောင့်ရှောက်မှုခံယူရန်
                          ဆုံးဖြတ်ချက်ချမှု နှောင့်နှေးခြင်း အကြောင်းအရာ (၁)
                        </FormLabel>
                        <FormControl>
                          <Textarea {...field} rows={2} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="delay1Reason2"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          ပထမအဆင့် - ကျန်းမာရေးစောင့်ရှောက်မှုခံယူရန်
                          ဆုံးဖြတ်ချက်ချမှု နှောင့်နှေးခြင်း အကြောင်းအရာ (၂)
                        </FormLabel>
                        <FormControl>
                          <Textarea {...field} rows={2} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="delay1Reason3"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          ပထမအဆင့် - ကျန်းမာရေးစောင့်ရှောက်မှုခံယူရန်
                          ဆုံးဖြတ်ချက်ချမှု နှောင့်နှေးခြင်း အကြောင်းအရာ (၃)
                        </FormLabel>
                        <FormControl>
                          <Textarea {...field} rows={2} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              )}

              <FormField
                control={form.control}
                name="delay2"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                    <FormControl>
                      <Checkbox
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                    <FormLabel className="font-normal">
                      ဒုတိယအဆင့် - ကျန်းမာရေးဌာနသို့ ရောက်ရှိရန်
                      နှောင့်နှေးခြင်း။
                    </FormLabel>
                  </FormItem>
                )}
              />

              {delay2 && (
                <div className="pl-8 space-y-4">
                  <FormField
                    control={form.control}
                    name="delay2Reason1"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          ဒုတိယအဆင့် - ကျန်းမာရေးဌာနသို့ ရောက်ရှိရန်
                          နှောင့်နှေးခြင်း အကြောင်းအရာ (၁)
                        </FormLabel>
                        <FormControl>
                          <Textarea {...field} rows={2} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="delay2Reason2"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          ဒုတိယအဆင့် - ကျန်းမာရေးဌာနသို့ ရောက်ရှိရန်
                          နှောင့်နှေးခြင်း အကြောင်းအရာ (၂)
                        </FormLabel>
                        <FormControl>
                          <Textarea {...field} rows={2} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="delay2Reason3"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          ဒုတိယအဆင့် - ကျန်းမာရေးဌာနသို့ ရောက်ရှိရန်
                          နှောင့်နှေးခြင်း အကြောင်းအရာ (၃)
                        </FormLabel>
                        <FormControl>
                          <Textarea {...field} rows={2} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              )}

              <FormField
                control={form.control}
                name="delay3"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                    <FormControl>
                      <Checkbox
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                    <FormLabel className="font-normal">
                      တတိယအဆင့် - ကျန်းမာရေးဌာနတွင် သင့်လျော်သော
                      ကျန်းမာရေးစောင့်ရှောက်မှုရရှိရန် နှောင့်နှေးခြင်း။
                    </FormLabel>
                  </FormItem>
                )}
              />

              {delay3 && (
                <div className="pl-8 space-y-4">
                  <FormField
                    control={form.control}
                    name="delay3Reason1"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          တတိယအဆင့် - ကျန်းမာရေးဌာနတွင် သင့်လျော်သော
                          ကျန်းမာရေးစောင့်ရှောက်မှုရရှိရန် နှောင့်နှေးခြင်း
                          အကြောင်းအရာ (၁)
                        </FormLabel>
                        <FormControl>
                          <Textarea {...field} rows={2} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="delay3Reason2"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          တတိယအဆင့် - ကျန်းမာရေးဌာနတွင် သင့်လျော်သော
                          ကျန်းမာရေးစောင့်ရှောက်မှုရရှိရန် နှောင့်နှေးခြင်း
                          အကြောင်းအရာ (၂)
                        </FormLabel>
                        <FormControl>
                          <Textarea {...field} rows={2} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="delay3Reason3"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          တတိယအဆင့် - ကျန်းမာရေးဌာနတွင် သင့်လျော်သော
                          ကျန်းမာရေးစောင့်ရှောက်မှုရရှိရန် နှောင့်နှေးခြင်း
                          အကြောင်းအရာ (၃)
                        </FormLabel>
                        <FormControl>
                          <Textarea {...field} rows={2} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              )}
            </div>

            {/* Lessons and Solutions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t pt-6">
              <FormField
                control={form.control}
                name="lessonsLearned"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>ရရှိသော သင်ခန်းစာများ</FormLabel>
                    <FormControl>
                      <Textarea {...field} rows={4} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="solutions"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      ယခုကဲ့သို့ သေဆုံးမှု ထပ်မဖြစ်စေရန် လုပ်ဆောင်ရမည့်
                      နည်းလမ်းများ၊ အကြံပြုချက်များ၊ ဖြေရှင်းနည်းများ
                    </FormLabel>
                    <FormControl>
                      <Textarea {...field} rows={4} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Reporter Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 border-t pt-6">
              <FormField
                control={form.control}
                name="investigationDate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      စစ်ဆေးသည့် နေ့စွဲ{' '}
                      <span className="text-destructive">*</span>
                    </FormLabel>
                    <FormControl>
                      <Input type="date" max={new Date().toISOString().split('T')[0]} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="reportDate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      အစီရင်ခံစာတင်သည့်နေ့စွဲ{' '}
                      <span className="text-destructive">*</span>
                    </FormLabel>
                    <FormControl>
                      <Input type="date" max={new Date().toISOString().split('T')[0]} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="reporterName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      အစီရင်ခံစာတင်သူ၏အမည်{' '}
                      <span className="text-destructive">*</span>
                    </FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="reporterPosition"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      အစီရင်ခံစာတင်သူ၏ရာထူး{' '}
                      <span className="text-destructive">*</span>
                    </FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* <FormField
                control={form.control}
                name="reporterState"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      ပြည်နယ်/တိုင်းဒေသကြီး{' '}
                      <span className="text-destructive">*</span>
                    </FormLabel>
                    <FormControl>
                      <Input {...field} disabled value="Karen" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              /> */}
              <FormField
                control={form.control}
                name="reporterState"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      ပြည်နယ် <span className="text-destructive">*</span>
                    </FormLabel>
                    <FormControl>
                      <Combobox
                        options={
                          statesError
                            ? [
                              {
                                value: 'error',
                                label: 'Error loading states',
                              },
                            ]
                            : [
                              ...(states?.map((state: any) => ({
                                value: state.value,
                                label: state.label,
                              })) || []),
                              { value: 'OTH-TSP-001', label: 'Other' },
                            ]
                        }
                        value={field.value}
                        onValueChange={(value) => {
                          field.onChange(value);
                        }}
                        placeholder={
                          statesIsLoading ? 'Loading...' : 'Select state'
                        }
                        searchPlaceholder="Search state..."
                        emptyText="No state found."
                        disabled={statesIsLoading || statesError}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="reporterTownship"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      မြို့နယ် <span className="text-destructive">*</span>
                    </FormLabel>
                    <FormControl>
                      <Combobox
                        options={
                          townshipsError
                            ? [
                              {
                                value: 'error',
                                label: 'Error loading townships',
                              },
                            ]
                            : townships?.map((township: any) => ({
                              value: township.value,
                              label: township.label,
                            })) || []
                        }
                        value={field.value}
                        onValueChange={(value) => {
                          field.onChange(value);
                          form.setValue('reporterVillage', '');
                          form.setValue('reporterClinic', '');
                        }}
                        placeholder={
                          townshipsIsLoading ? 'Loading...' : 'Select township'
                        }
                        searchPlaceholder="Search township..."
                        emptyText="No township found."
                        disabled={townshipsIsLoading || townshipsError}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* <FormField
                control={form.control}
                name="reporterTownship"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      မြို့နယ် <span className="text-destructive">*</span>
                    </FormLabel>
                    <Select
                      onValueChange={(value) => {
                        field.onChange(value);
                        form.setValue('reporterVillage', '');
                        
                      }}
                      value={field.value}
                      disabled={townshipsIsLoading}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue
                            placeholder={
                              townshipsIsLoading
                                ? 'Loading...'
                                : 'Select township'
                            }
                          />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {townshipsError && (
                          <SelectItem value="error" disabled>
                            Error loading townships
                          </SelectItem>
                        )}
                        {townships?.map((township: any) => (
                          <SelectItem
                            key={township.value}
                            value={township.value}
                          >
                            {township.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              /> */}

              <FormField
                control={form.control}
                name="reporterVillage"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      ကျေးရွာ <span className="text-destructive">*</span>
                    </FormLabel>
                    <FormControl>
                      <Combobox
                        options={
                          reporterVillagesError
                            ? [
                              {
                                value: 'error',
                                label: 'Error loading villages',
                              },
                            ]
                            : reporterVillages?.map((village: any) => ({
                              value: village.villageCode,
                              label: village.villageName,
                            })) || []
                        }
                        value={field.value}
                        onValueChange={field.onChange}
                        placeholder={
                          !selectedReporterTownshipId
                            ? 'Select township first'
                            : reporterVillagesIsLoading
                              ? 'Loading...'
                              : 'Select village'
                        }
                        searchPlaceholder="Search village..."
                        emptyText="No village found."
                        disabled={
                          !selectedReporterTownshipId ||
                          reporterVillagesIsLoading ||
                          reporterVillagesError
                        }
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              {/* <FormField
                control={form.control}
                name="reporterVillage"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      ကျေးရွာ <span className="text-destructive">*</span>
                    </FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      value={field.value}
                      disabled={
                        !selectedReporterTownshipId || reporterVillagesIsLoading
                      }
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue
                            placeholder={
                              !selectedReporterTownshipId
                                ? 'Select township first'
                                : reporterVillagesIsLoading
                                  ? 'Loading...'
                                  : 'Select village'
                            }
                          />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {reporterVillagesError && (
                          <SelectItem value="error" disabled>
                            Error loading villages
                          </SelectItem>
                        )}
                        {reporterVillages?.map((village: any) => (
                          <SelectItem
                            key={village.id}
                            value={village.villageCode}
                          >
                            {village.villageName}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              /> */}

              <FormField
                control={form.control}
                name="reporterClinic"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      ဆေးခန်းအမည် <span className="text-destructive">*</span>
                    </FormLabel>
                    <FormControl>
                      <Combobox
                        options={
                          reporterClinicsError
                            ? [
                              {
                                value: 'error',
                                label: 'Error loading clinics',
                              },
                            ]
                            : reporterClinics?.map((clinic: any) => ({
                              value: clinic.value,
                              label: clinic.label,
                            })) || []
                        }
                        value={field.value}
                        onValueChange={field.onChange}
                        placeholder={
                          !selectedReporterTownshipId
                            ? 'Select township first'
                            : reporterClinicsIsLoading
                              ? 'Loading...'
                              : 'Select clinic'
                        }
                        searchPlaceholder="Search clinic..."
                        emptyText="No clinic found."
                        disabled={
                          !selectedReporterTownshipId ||
                          reporterClinicsIsLoading ||
                          reporterClinicsError
                        }
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="remark"
                render={({ field }) => (
                  <FormItem className="md:col-span-2 lg:col-span-1">
                    <FormLabel>Remark</FormLabel>
                    <FormControl>
                      <Textarea {...field} rows={3} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
