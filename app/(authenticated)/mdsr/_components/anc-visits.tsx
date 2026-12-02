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

const bk_providerOptions = [
  { value: '1', label: 'Doctor' },
  { value: '2', label: 'Nurse/Midwife' },
  { value: '3', label: 'Health Assistant' },
  { value: '4', label: 'Community Health Worker' },
  { value: '5', label: 'Traditional Birth Attendant' },
  { value: '9', label: 'Other' },
];

// const bk_placeOptions = [
//   { value: '1', label: 'Hospital' },
//   { value: '2', label: 'Health Center' },
//   { value: '3', label: 'Clinic' },
//   { value: '4', label: 'Home' },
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
];

interface ANCVisitsProps {
  form: UseFormReturn<MDSRFormValues>;
}

export function ANCVisits({ form }: ANCVisitsProps) {
  const ancVisitCount = form.watch('ancVisitCount');
  const visitCount = Number.parseInt(ancVisitCount || '0');

  const ancVisit1Place = form.watch('ancVisit1Place');
  const ancVisit2Place = form.watch('ancVisit2Place');
  const ancVisit3Place = form.watch('ancVisit3Place');
  const ancVisit4Place = form.watch('ancVisit4Place');
  const ancVisit5Place = form.watch('ancVisit5Place');

  if (visitCount === 99 || visitCount === 0) {
    return null;
  }

  return (
    <Accordion type="single" collapsible>
      <AccordionItem value="anc-visits" className="rounded-lg border bg-card px-4 text-card-foreground shadow-[0_1px_2px_0_rgb(30_41_59/0.06),0_1px_3px_0_rgb(30_41_59/0.08)]">
        <AccordionTrigger className="text-lg font-semibold">
          ANC Visit Details
        </AccordionTrigger>
        <AccordionContent>
          <div className="space-y-6 p-4">
            {visitCount >= 1 && (
              <div className="space-y-4 border-b pb-4">
                <h3 className="font-semibold">ANC Visit 1</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <FormField
                    control={form.control}
                    name="ancVisit1Provider"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          ဝန်ဆောင်မှုပေးခဲ့သူ၏ရာထူး{' '}
                          <span className="text-destructive">*</span>
                        </FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          value={field.value}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select provider" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {ancProviderPositionOptions.map((row: any) => (
                              <SelectItem key={row.value} value={row.value}>
                                {row.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="ancVisit1Place"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          ဝန်ဆောင်မှုရယူခဲ့သောနေရာ{' '}
                          <span className="text-destructive">*</span>
                        </FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          value={field.value}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select place" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {placeOptions.map((option) => (
                              <SelectItem
                                key={option.value}
                                value={option.value}
                              >
                                {option.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {ancVisit1Place === '9' && (
                    <FormField
                      control={form.control}
                      name="ancVisit1PlaceOther"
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
            )}

            {visitCount >= 2 && (
              <div className="space-y-4 border-b pb-4">
                <h3 className="font-semibold">ANC Visit 2</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <FormField
                    control={form.control}
                    name="ancVisit2Provider"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>ဝန်ဆောင်မှုပေးခဲ့သူ၏ရာထူး</FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          value={field.value}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select provider" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {ancProviderPositionOptions.map((row: any) => (
                              <SelectItem key={row.value} value={row.value}>
                                {row.label}
                              </SelectItem>
                            ))}
                            {/* {providerOptions.map((option) => (
                              <SelectItem key={option.value} value={option.value}>
                                {option.label}
                              </SelectItem>
                            ))} */}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="ancVisit2Place"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>ဝန်ဆောင်မှုရယူခဲ့သောနေရာ</FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          value={field.value}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select place" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {placeOptions.map((option) => (
                              <SelectItem
                                key={option.value}
                                value={option.value}
                              >
                                {option.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {ancVisit2Place === '9' && (
                    <FormField
                      control={form.control}
                      name="ancVisit2PlaceOther"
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
            )}

            {visitCount >= 3 && (
              <div className="space-y-4 border-b pb-4">
                <h3 className="font-semibold">ANC Visit 3</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <FormField
                    control={form.control}
                    name="ancVisit3Provider"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>ဝန်ဆောင်မှုပေးခဲ့သူ၏ရာထူး</FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          value={field.value}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select provider" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {ancProviderPositionOptions.map((row: any) => (
                              <SelectItem key={row.value} value={row.value}>
                                {row.label}
                              </SelectItem>
                            ))}
                            {/* {providerOptions.map((option) => (
                              <SelectItem key={option.value} value={option.value}>
                                {option.label}
                              </SelectItem>
                            ))} */}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="ancVisit3Place"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>ဝန်ဆောင်မှုရယူခဲ့သောနေရာ</FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          value={field.value}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select place" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {placeOptions.map((option) => (
                              <SelectItem
                                key={option.value}
                                value={option.value}
                              >
                                {option.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {ancVisit3Place === '9' && (
                    <FormField
                      control={form.control}
                      name="ancVisit3PlaceOther"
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
            )}

            {visitCount >= 4 && (
              <div className="space-y-4 border-b pb-4">
                <h3 className="font-semibold">ANC Visit 4</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <FormField
                    control={form.control}
                    name="ancVisit4Provider"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>ဝန်ဆောင်မှုပေးခဲ့သူ၏ရာထူး</FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          value={field.value}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select provider" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {ancProviderPositionOptions.map((row: any) => (
                              <SelectItem key={row.value} value={row.value}>
                                {row.label}
                              </SelectItem>
                            ))}
                            {/* {providerOptions.map((option) => (
                              <SelectItem key={option.value} value={option.value}>
                                {option.label}
                              </SelectItem>
                            ))} */}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="ancVisit4Place"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>ဝန်ဆောင်မှုရယူခဲ့သောနေရာ</FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          value={field.value}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select place" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {placeOptions.map((option) => (
                              <SelectItem
                                key={option.value}
                                value={option.value}
                              >
                                {option.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {ancVisit4Place === '9' && (
                    <FormField
                      control={form.control}
                      name="ancVisit4PlaceOther"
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
            )}

            {visitCount >= 5 && (
              <div className="space-y-4">
                <h3 className="font-semibold">ANC Visit 5</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <FormField
                    control={form.control}
                    name="ancVisit5Provider"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>ဝန်ဆောင်မှုပေးခဲ့သူ၏ရာထူး</FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          value={field.value}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select provider" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {ancProviderPositionOptions.map((row: any) => (
                              <SelectItem key={row.value} value={row.value}>
                                {row.label}
                              </SelectItem>
                            ))}
                            {/* {providerOptions.map((option) => (
                              <SelectItem key={option.value} value={option.value}>
                                {option.label}
                              </SelectItem>
                            ))} */}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="ancVisit5Place"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>ဝန်ဆောင်မှုရယူခဲ့သောနေရာ</FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          value={field.value}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select place" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {placeOptions.map((option) => (
                              <SelectItem
                                key={option.value}
                                value={option.value}
                              >
                                {option.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {ancVisit5Place === '9' && (
                    <FormField
                      control={form.control}
                      name="ancVisit5PlaceOther"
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
            )}
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
