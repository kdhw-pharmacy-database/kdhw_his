'use client';

import * as React from 'react';

import { useForm, type UseFormReturn } from 'react-hook-form';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';

// import { CreatePatientSchema, updatePatientSchema } from '@/app/_lib/_patients/validations';

import { Input } from '@/components/ui/input';
import { Combobox } from '@/components/ui/combobox';
import { createPatientSchema, CreatePatientSchema } from '../_lib/validations';
import useSWR from 'swr';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { cn, getProjectNameFromLocal, toYYYYMMDDFormat } from '@/lib/utils';
import { CalendarIcon, Check, ChevronsUpDown } from 'lucide-react';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command';
import { Skeleton } from '@/components/ui/skeleton';
import { Patient } from '@/types';

import {
  ageUnitOptions,
  ethnicGroupOptions,
  regMaritalOptions,
  regPlaceOptions,
  sexOptions,
  typeOfVisit,
} from '@/lib/constants';
import { PopoverClose } from '@radix-ui/react-popover';

const fetcher = (...args: [RequestInfo, RequestInit?]): Promise<any> =>
  fetch(...args).then((res) => res.json());

interface CreatePatientFormProps
  extends Omit<React.ComponentPropsWithRef<'form'>, 'onSubmit'> {
  children: React.ReactNode;
  form: UseFormReturn<CreatePatientSchema>;
  onSubmit: (data: CreatePatientSchema) => void;
  editData?: Patient;
  role?: any;
}

export function CreatePatientForm({
  form,
  onSubmit,
  children,
  editData,
  role,
}: CreatePatientFormProps) {
  // role = 'user';
  //fetch orgs
  const {
    data: orgs,
    error: orgsError,
    isLoading: orgsIsLoading,
  } = useSWR('/api/orgs', fetcher);
  //fetch villages
  const {
    data: villages,
    error: villagesError,
    isLoading: villagesIsLoading,
  } = useSWR('/api/villages/lightweight', fetcher);
  // If there was an error fetching the data, display a message

  if (orgsError || villagesError)
    return <div>Failed to load initial data!</div>;

  // If the data is still being loaded, display a loading state
  if (orgsIsLoading || villagesIsLoading) {
    return (
      <div>
        <div className="space-y-4">
          <Skeleton className="h-4 w-[150px]" />
          <Skeleton className="h-4 w-[300px]" />
        </div>
      </div>
    );
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex flex-col gap-4"
      >
        <div className="flex flex-wrap gap-y-3">
          <div className="w-1/3 px-1">
            <FormField
              control={form.control}
              name="regDate"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-md font-bold">
                    Register Date
                  </FormLabel>
                  <FormControl>
                    <Input
                      className="block"
                      {...field}
                      type="date"
                      max={new Date().toISOString().split('T')[0]}
                      value={
                        form.getValues('regDate')
                          ? toYYYYMMDDFormat(form.getValues('regDate'))
                          : ''
                      }
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <div className="w-1/3 px-1">
            <FormField
              control={form.control}
              name="regId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-md font-bold">
                    Register Code
                  </FormLabel>
                  <FormControl>
                    <Input
                      className="resize-none"
                      {...field}
                      maxLength={9}
                      disabled={
                        !!editData?.regId
                          ? role == 'admin'
                            ? false
                            : true
                          : false
                      } // Disable if editing but allow if role !== 'user'
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <div className="w-1/3 px-1">
            <FormField
              control={form.control}
              name="regName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-md font-bold">
                    Patient Name
                  </FormLabel>
                  <FormControl>
                    <Input className="resize-none" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <div className="w-1/3 px-1">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <FormField
                  control={form.control}
                  name="regAge"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-md font-bold">Age</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          onWheel={(e) => (e.target as HTMLInputElement).blur()}
                          className="resize-none"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="">
                <FormField
                  control={form.control}
                  name="regAgeUnit"
                  render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel className="text-md font-bold">
                        Age Unit
                      </FormLabel>
                      <Select
                        onValueChange={(value) => {
                          form.setValue('regAgeUnit', +value);
                        }}
                        value={form.getValues('regAgeUnit') + ''}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="-" />
                        </SelectTrigger>
                        <SelectContent>
                          {ageUnitOptions.map((row: any) => (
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
              </div>
            </div>
          </div>
          <div className="w-1/3 px-1">
            <FormField
              control={form.control}
              name="regSex"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel className="text-md font-bold">
                    Gender
                  </FormLabel>
                  <Select
                    onValueChange={(value) => {
                      form.setValue('regSex', +value);
                    }}
                    value={form.getValues('regSex') + ''}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="-" />
                    </SelectTrigger>
                    <SelectContent>
                      {sexOptions.map((row: any) => (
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
          </div>
          <div className="w-1/3 px-1">
            <FormField
              control={form.control}
              name="regType"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel className="text-md font-bold">
                    Patient Type
                  </FormLabel>
                  <Select
                    onValueChange={(value) => {
                      form.setValue('regType', +value);
                    }}
                    value={form.getValues('regType') + ''}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="-" />
                    </SelectTrigger>
                    <SelectContent>
                      {typeOfVisit.map((row: any) => (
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
          </div>
          <div className="w-1/3 px-1">
            <FormField
              control={form.control}
              name="regVillage"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel className="text-md font-bold">
                    Village
                  </FormLabel>
                  <Combobox
                    options={villages.map((v: any) => ({
                      value: v.villageCode,
                      label: v.villageName,
                    }))}
                    value={field.value}
                    onValueChange={(val) => form.setValue('regVillage', val)}
                    placeholder="Select Village"
                    searchPlaceholder="Search Village..."
                    emptyText="No Village found."
                  />
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <div className="w-1/3 px-1">
            <FormField
              control={form.control}
              name="regMarital"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel className="text-md font-bold">
                    Marital
                  </FormLabel>
                  <Select
                    onValueChange={(value) => {
                      form.setValue('regMarital', +value);
                    }}
                    value={form.getValues('regMarital') + ''}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="-" />
                    </SelectTrigger>
                    <SelectContent>
                      {regMaritalOptions.map((row: any) => (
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
          </div>

          <div className="w-1/3 px-1">
            <FormField
              control={form.control}
              name="regPlace"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel className="text-md font-bold">
                    Register Place
                  </FormLabel>
                  <Select
                    onValueChange={(value) => {
                      form.setValue('regPlace', +value);
                    }}
                    value={form.getValues('regPlace') + ''}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="-" />
                    </SelectTrigger>
                    <SelectContent>
                      {regPlaceOptions.map((row: any) => (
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
          </div>

          <div className="w-1/3 px-1">
            <FormField
              control={form.control}
              name="regFather"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-md font-bold">
                    Father Name
                  </FormLabel>
                  <FormControl>
                    <Input className="resize-none" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <div className="w-1/3 px-1">
            <FormField
              control={form.control}
              name="regMother"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-md font-bold">
                    Mother Name
                  </FormLabel>
                  <FormControl>
                    <Input className="resize-none" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <div className="w-1/3 px-1">
            <FormField
              control={form.control}
              name="regEthnic"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel className="text-md font-bold">
                    Ethnic Group
                  </FormLabel>
                  <Select
                    onValueChange={(value) => {
                      form.setValue('regEthnic', value);
                    }}
                    value={form.getValues('regEthnic') + ''}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="-" />
                    </SelectTrigger>
                    <SelectContent>
                      {ethnicGroupOptions.map((row: any) => (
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
          </div>

          <div className="w-1/3 px-1">
            <FormField
              control={form.control}
              name="regAddress"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-md font-bold">Address</FormLabel>
                  <FormControl>
                    <Input className="resize-none" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="w-1/3 px-1">
            <FormField
              control={form.control}
              name="regRefFrom"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-md font-bold">
                    Refer From
                  </FormLabel>
                  <FormControl>
                    <Input className="resize-none" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="w-1/3 px-1">
            <FormField
              control={form.control}
              name="regRemark"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-md font-bold">Remark</FormLabel>
                  <FormControl>
                    <Input className="resize-none" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </div>
        {children}
      </form>
    </Form>
  );
}
