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
import useSWR from 'swr';
import { getProjectNameFromLocal } from '@/lib/utils';
import { Combobox } from '@/components/ui/combobox';

interface DeceasedLocationProps {
  form: UseFormReturn<MDSRFormValues>;
}

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export function DeceasedLocation({ form }: DeceasedLocationProps) {
  const townshipValue = form.watch('township');
  const villageValue = form.watch('village');
  const clinicValue = form.watch('nearestClinic');
  const transportMethod = form.watch('transportMethod');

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

  const selectedTownshipId = townships?.find(
    (t: any) => t.value === townshipValue
  )?.value;
  const {
    data: villages,
    error: villagesError,
    isLoading: villagesIsLoading,
  } = useSWR(selectedTownshipId ? `/api/villages/lightweight` : null, fetcher);

  // const {
  //   data: villages,
  //   error: villagesError,
  //   isLoading: villagesIsLoading,
  // } = useSWR('/api/villages?proj=' + getProjectNameFromLocal(), fetcher);

  const {
    data: clinics,
    error: clinicsError,
    isLoading: clinicsIsLoading,
  } = useSWR(`/api/clinics`, fetcher);

  return (
    <Accordion type="single" collapsible>
      <AccordionItem value="deceased-location" className="rounded-lg border bg-card px-4 text-card-foreground shadow-[0_1px_2px_0_rgb(30_41_59/0.06),0_1px_3px_0_rgb(30_41_59/0.08)]">
        <AccordionTrigger className="text-lg font-semibold">
          ၂။ အကြောင်းအရာ အကျဉ်းချုပ် (သေဆုံးသူ၏ နေရာလိပ်စာ)
        </AccordionTrigger>
        <AccordionContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-4">
            {/* <FormField
              control={form.control}
              name="state"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>ပြည်နယ်/တိုင်းဒေသကြီး</FormLabel>
                  <FormControl>
                    <Input {...field} disabled value="Karen" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            /> */}

            <FormField
              control={form.control}
              name="state"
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
              name="township"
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
                          : [
                              ...(townships?.map((township: any) => ({
                                value: township.value,
                                label: township.label,
                              })) || []),
                              { value: 'OTH-TSP-001', label: 'Other' },
                            ]
                      }
                      value={field.value}
                      onValueChange={(value) => {
                        field.onChange(value);
                        form.setValue('village', '');
                        form.setValue('nearestClinic', '');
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
              name="township"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    မြို့နယ် <span className="text-destructive">*</span>
                  </FormLabel>
                  <Select
                    onValueChange={(value) => {
                      field.onChange(value);
                      form.setValue('village', '');
                      form.setValue('nearestClinic', '');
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
                        <SelectItem key={township.value} value={township.value}>
                          {township.label}
                        </SelectItem>
                      ))}
                     
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            /> */}

            {townshipValue === 'OTH-TSP-001' && (
              <FormField
                control={form.control}
                name="townshipOther"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>အခြားမြို့နယ်</FormLabel>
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
              name="village"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    ကျေးရွာ <span className="text-destructive">*</span>
                  </FormLabel>
                  <FormControl>
                    <Combobox
                      options={
                        villagesError
                          ? [
                              {
                                value: 'error',
                                label: 'Error loading villages',
                              },
                            ]
                          : [
                              ...(villages?.map((village: any) => ({
                                value: village.villageCode,
                                label: village.villageName,
                              })) || []),
                              { value: 'OTH-001-VIL-001', label: 'Other' },
                            ]
                      }
                      value={field.value}
                      onValueChange={field.onChange}
                      placeholder={
                        !selectedTownshipId
                          ? 'Select township first'
                          : villagesIsLoading
                            ? 'Loading...'
                            : 'Select village'
                      }
                      searchPlaceholder="Search village..."
                      emptyText="No village found."
                      disabled={
                        !selectedTownshipId ||
                        villagesIsLoading ||
                        villagesError
                      }
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            {/* <FormField
              control={form.control}
              name="village"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    ကျေးရွာ <span className="text-destructive">*</span>
                  </FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    value={field.value}
                    disabled={!selectedTownshipId || villagesIsLoading}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue
                          placeholder={
                            !selectedTownshipId
                              ? 'Select township first'
                              : villagesIsLoading
                                ? 'Loading...'
                                : 'Select village'
                          }
                        />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {villagesError && (
                        <SelectItem value="error" disabled>
                          Error loading villages
                        </SelectItem>
                      )}
                      {villages?.map((village: any) => (
                        <SelectItem
                          key={village.id}
                          value={village.villageCode}
                        >
                          {village.villageName}
                        </SelectItem>
                      ))}
                      <SelectItem key="Other-Vlg-001" value="OTH-001-VIL-001">
                        Other
                      </SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            /> */}

            {villageValue === 'OTH-001-VIL-001' && (
              <FormField
                control={form.control}
                name="villageOther"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>အခြားကျေးရွာ</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}

            {/* <FormField
              control={form.control}
              name="nearestClinic"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    အနီးဆုံးဆေးခန်းအမည်{' '}
                    <span className="text-destructive">*</span>
                  </FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    value={field.value}
                    disabled={clinicsIsLoading}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue
                          placeholder={
                            clinicsIsLoading ? 'Loading...' : 'Select clinic'
                          }
                        />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {clinicsError && (
                        <SelectItem value="error" disabled>
                          Error loading clinics
                        </SelectItem>
                      )}
                      {clinics?.map((clinic: any) => (
                        <SelectItem key={clinic.value} value={clinic.label}>
                          {clinic.label}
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
              name="nearestClinic"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    အနီးဆုံးဆေးခန်းအမည်{' '}
                    <span className="text-destructive">*</span>
                  </FormLabel>
                  <FormControl>
                    <Combobox
                      options={
                        clinicsError
                          ? [{ value: 'error', label: 'Error loading clinics' }]
                          : clinics?.map((clinic: any) => ({
                              value: clinic.value,
                              label: clinic.label,
                            })) || []
                      }
                      value={field.value}
                      onValueChange={field.onChange}
                      placeholder={
                        !selectedTownshipId
                          ? 'Select township first'
                          : clinicsIsLoading
                            ? 'Loading...'
                            : 'Select clinic'
                      }
                      searchPlaceholder="Search clinic..."
                      emptyText="No clinic found."
                      disabled={
                        !selectedTownshipId || clinicsIsLoading || clinicsError
                      }
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            {clinicValue === 'OTH-888' && (
              <FormField
                control={form.control}
                name="nearestClinicOther"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>အခြား အနီးဆုံးဆေးခန်းအမည်</FormLabel>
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
              name="distanceMiles"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    အိမ်နှင့်ဆေးခန်း အကွာအဝေး(မိုင်){' '}
                    <span className="text-destructive">*</span>
                  </FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      min="0"
                      step="0.1"
                      value={field.value ?? ''}
                      onChange={(e) =>
                        field.onChange(
                          e.target.value === ''
                            ? 0
                            : Number.parseFloat(e.target.value)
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
              name="distanceHours"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    အိမ်နှင့်ဆေးခန်း အကွာအဝေး(နာရီ){' '}
                    <span className="text-destructive">*</span>
                  </FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      min="0"
                      max="72"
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
              name="distanceMinutes"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    အိမ်နှင့်ဆေးခန်း အကွာအဝေး(မိနစ်){' '}
                    <span className="text-destructive">*</span>
                  </FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      min="0"
                      max="59"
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
              name="transportMethod"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    လူနာကိုသယ်ယူပို့ဆောင်သောနည်းလမ်း{' '}
                    <span className="text-destructive">*</span>
                  </FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select transport method" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="1">လမ်းလျှောက်</SelectItem>
                      <SelectItem value="2">ဆိုင်ကယ်</SelectItem>
                      <SelectItem value="3">ထော်လာဂျီ</SelectItem>
                      <SelectItem value="4">ကားဖြင့်</SelectItem>
                      <SelectItem value="5">အခြား</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            {transportMethod === '5' && (
              <FormField
                control={form.control}
                name="transportOther"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>အခြားနည်းလမ်း</FormLabel>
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
              name="deceasedName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    သေဆုံးသူအမည် <span className="text-destructive">*</span>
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
              name="ethnicity"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    လူမျိုး <span className="text-destructive">*</span>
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
              name="age"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    အသက် <span className="text-destructive">*</span>
                  </FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      min="0"
                      max="99"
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
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
