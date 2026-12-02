"use client"

import type { UseFormReturn } from "react-hook-form"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import type { MDSRFormValues } from "@/lib/validations/mdsr"

interface DeathInformationProps {
  form: UseFormReturn<MDSRFormValues>
}

export function DeathInformation({ form }: DeathInformationProps) {
  const deathPeriod = form.watch("deathPeriod")

  return (
    <Accordion type="single" collapsible>
      <AccordionItem value="death-info" className="rounded-lg border bg-card px-4 text-card-foreground shadow-[0_1px_2px_0_rgb(30_41_59/0.06),0_1px_3px_0_rgb(30_41_59/0.08)]">
        <AccordionTrigger className="text-lg font-semibold">
          ၃။ သေဆုံးခြင်းဆိုင်ရာ အချက်အလက်များ <span className="text-destructive">*</span>
        </AccordionTrigger>
        <AccordionContent>
          <div className="space-y-6 p-4">
            <FormField
              control={form.control}
              name="deathPeriod"
              render={({ field }) => (
                <FormItem className="space-y-3">
                  <FormControl>
                    <RadioGroup onValueChange={field.onChange} value={field.value} className="flex flex-col space-y-2">
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="1" id="death-period-1" />
                        <Label htmlFor="death-period-1">၁။ ကလေး မမွေးခင် မိခင်သေဆုံးခြင်း</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="2" id="death-period-2" />
                        <Label htmlFor="death-period-2">၂။ မွေးဖွားနေစဉ်ကာလအတွင်း သေဆုံးခြင်း</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="3" id="death-period-3" />
                        <Label htmlFor="death-period-3">၃။ မွေးဖွားပြီး/ ကိုယ်ဝန်ပျက်ကျပြီး သေဆုံးခြင်း</Label>
                      </div>
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {deathPeriod === "1" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pl-6">
                <FormField
                  control={form.control}
                  name="weeksBeforeBirth"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        ကလေး မမွေးခင် မိခင်သေဆုံးခြင်း <span className="text-destructive">*</span>
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          min="0"
                          max="40"
                          placeholder="Enter weeks"
                          value={field.value ?? ""}
                          onChange={(e) =>
                            field.onChange(e.target.value === "" ? undefined : Number.parseInt(e.target.value))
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
                  name="monthsBeforeBirth"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <RadioGroup onValueChange={field.onChange} value={field.value} className="flex gap-4">
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="3" id="weeks" />
                            <Label htmlFor="weeks">
                              ပတ် <span className="text-destructive">*</span>
                            </Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="4" id="months" />
                            <Label htmlFor="months">
                              လ <span className="text-destructive">*</span>
                            </Label>
                          </div>
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            )}

            {deathPeriod === "3" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pl-6">
                <FormField
                  control={form.control}
                  name="hoursAfterBirth"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        မွေးဖွားပြီး/ကိုယ်ဝန်ပျက်ကျပြီးသေဆုံးခြင်း <span className="text-destructive">*</span>
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          min="0"
                          placeholder="Enter hours/days"
                          value={field.value ?? ""}
                          onChange={(e) =>
                            field.onChange(e.target.value === "" ? undefined : Number.parseInt(e.target.value))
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
                  name="daysAfterBirth"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <RadioGroup onValueChange={field.onChange} value={field.value} className="flex gap-4">
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="1" id="hours" />
                            <Label htmlFor="hours">
                              နာရီ <span className="text-destructive">*</span>
                            </Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="2" id="days" />
                            <Label htmlFor="days">
                              ရက် <span className="text-destructive">*</span>
                            </Label>
                          </div>
                        </RadioGroup>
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
  )
}
