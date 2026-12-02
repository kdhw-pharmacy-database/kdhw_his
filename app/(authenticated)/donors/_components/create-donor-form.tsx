'use client';

import * as React from 'react';

import { useForm, type UseFormReturn } from 'react-hook-form';

import { zodResolver } from '@hookform/resolvers/zod';

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';

// import { CreateDonorSchema, updateDonorSchema } from '@/app/_lib/_donors/validations';

import { Input } from '@/components/ui/input';
import { createDonorSchema, CreateDonorSchema } from '../_lib/validations';
import useSWR from 'swr';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { cn, toYYYYMMDDFormat } from '@/lib/utils';
import { Check, ChevronsUpDown } from 'lucide-react';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command';
import { Skeleton } from '@/components/ui/skeleton';
import { Donor } from '@/types';

const fetcher = (...args: [RequestInfo, RequestInit?]): Promise<any> =>
  fetch(...args).then((res) => res.json());

interface CreateDonorFormProps
  extends Omit<React.ComponentPropsWithRef<'form'>, 'onSubmit'> {
  children: React.ReactNode;
  form: UseFormReturn<CreateDonorSchema>;
  onSubmit: (data: CreateDonorSchema) => void;
  editData?: Donor;
}

export function CreateDonorForm({
  form,
  onSubmit,
  children,
  editData,
}: CreateDonorFormProps) {
  form = useForm<CreateDonorSchema>({
    resolver: zodResolver(createDonorSchema),
    defaultValues: {
      donorId: editData?.donorId ?? '', // String @id
      donorName: editData?.donorName ?? '', // String?
      donorShortName: editData?.donorShortName ?? '', // String?
      grantName: editData?.grantName ?? '', // String?
      // startDate: editData?.startDate
      //   ? toYYYYMMDDFormat(editData.startDate + '')
      //   : undefined,
      // endDate: editData?.endDate
      //   ? toYYYYMMDDFormat(editData.endDate + '')
      //   : undefined,
    },
  });

  //fech townships
  const {
    data: townships,
    error,
    isLoading,
  } = useSWR('/api/townships', fetcher);
  //fech townships
  const {
    data: eho_townships,
    error: eho_error,
    isLoading: eho_isLoading,
  } = useSWR('/api/eho_townships', fetcher);
  // If there was an error fetching the data, display a message
  if (error || eho_error) return <div>Failed to load</div>;

  // If the data is still being loaded, display a loading state
  if (isLoading || eho_isLoading) {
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
        <FormField
          control={form.control}
          name="donorId"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-md font-bold">Donor ID</FormLabel>
              <FormControl>
                <Input className="resize-none" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="donorName"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-md font-bold">Donor Name</FormLabel>
              <FormControl>
                <Input className="resize-none" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="donorShortName"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-md font-bold">Short Name</FormLabel>
              <FormControl>
                <Input className="resize-none" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* <FormField
          control={form.control}
          name="startDate"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-md font-bold">Start Date</FormLabel>
              <FormControl>
                <Input
                  className="block"
                  {...field}
                  type="date"
                  max={new Date().toISOString().split('T')[0]}
                  value={form.getValues('startDate')}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="endDate"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-md font-bold">Start Date</FormLabel>
              <FormControl>
                <Input
                  className="block"
                  {...field}
                  type="date"
                  max={new Date().toISOString().split('T')[0]}
                  value={form.getValues('endDate')}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        /> */}

        {children}
      </form>
    </Form>
  );
}
