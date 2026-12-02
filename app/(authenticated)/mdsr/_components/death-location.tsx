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
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import type { MDSRFormValues } from '@/lib/validations/mdsr';
import useSWR from 'swr';

interface DeathLocationProps {
  form: UseFormReturn<MDSRFormValues>;
}
const fetcher = (url: string) => fetch(url).then((res) => res.json());
export function DeathLocation({ form }: DeathLocationProps) {
  const deathLocation = form.watch('deathLocation');

  const {
    data: townships,
    error: townshipsError,
    isLoading: townshipsIsLoading,
  } = useSWR('/api/townships', fetcher);

  return (
    <Accordion type="single" collapsible>
      <AccordionItem value="death-location" className="rounded-lg border bg-card px-4 text-card-foreground shadow-[0_1px_2px_0_rgb(30_41_59/0.06),0_1px_3px_0_rgb(30_41_59/0.08)]">
        <AccordionTrigger className="text-lg font-semibold">
          ၉။ သေဆုံးသော နေရာ
        </AccordionTrigger>
        <AccordionContent>
          <div className="space-y-6 p-4">
            <FormField
              control={form.control}
              name="deathLocation"
              render={({ field }) => (
                <FormItem className="space-y-3">
                  <FormControl>
                    <RadioGroup
                      onValueChange={field.onChange}
                      value={field.value}
                      className="flex flex-col space-y-2"
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="1" id="death-location-1" />
                        <Label htmlFor="death-location-1">
                          ၁။ နေအိမ်တွင်သေဆုံးခြင်း
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="2" id="death-location-2" />
                        <Label htmlFor="death-location-2">
                          ၂။ လမ်းပေါ်တွင်သေဆုံးခြင်း
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="3" id="death-location-3" />
                        <Label htmlFor="death-location-3">
                          ၃။ ကျန်းမာရေးဌာနတွင်သေဆုံးခြင်း
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="4" id="death-location-4" />
                        <Label htmlFor="death-location-4">
                          ၄။ ထပ်မံလွှဲပြောင်းသော ကျန်းမာရေးဌာနတွင်သေဆုံးခြင်း
                        </Label>
                      </div>
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="deathTime"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      သေဆုံးသည့်အချိန်{' '}
                      <span className="text-destructive">*</span>
                    </FormLabel>
                    <FormControl>
                      <Input type="time" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="deathDate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      သေဆုံးသည့်နေ့စွဲ{' '}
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
                name="deathSummary"
                render={({ field }) => (
                  <FormItem className="md:col-span-2">
                    <FormLabel>သေဆုံးမှု ဖြစ်စဉ် အကျဉ်းချုပ်</FormLabel>
                    <FormControl>
                      <Textarea {...field} rows={3} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {(deathLocation === '3' || deathLocation === '4') && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 border-t pt-6">
                <FormField
                  control={form.control}
                  name="facilityName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        ကျန်းမာရေးဌာနအမည်{' '}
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
                  name="facilityTownship"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        မြို့နယ် <span className="text-destructive">*</span>
                      </FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        value={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select township" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="TSP-001">Township 1</SelectItem>
                          <SelectItem value="TSP-002">Township 2</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                /> */}

                <FormField
                  control={form.control}
                  name="facilityTownship"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        မြို့နယ် <span className="text-destructive">*</span>
                      </FormLabel>
                      <Select
                        onValueChange={field.onChange}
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
                />

                <FormField
                  control={form.control}
                  name="facilityType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        Public or Private{' '}
                        <span className="text-destructive">*</span>
                      </FormLabel>
                      <FormControl>
                        <RadioGroup
                          onValueChange={field.onChange}
                          value={field.value}
                          className="flex gap-4"
                        >
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="1" id="public" />
                            <Label htmlFor="public">Public</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="2" id="private" />
                            <Label htmlFor="private">Private</Label>
                          </div>
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="admissionTime"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        ဆေးရုံ၊ဆေးခန်းတင်သည့်အချိန်{' '}
                        <span className="text-destructive">*</span>
                      </FormLabel>
                      <FormControl>
                        <Input type="time" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="admissionDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        ဆေးရုံ၊ဆေးခန်းတင်သည့်နေ့စွဲ{' '}
                        <span className="text-destructive">*</span>
                      </FormLabel>
                      <FormControl>
                        <Input type="date" max={new Date().toISOString().split('T')[0]} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            )}
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
