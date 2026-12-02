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

// import { CreateClinicSchema, updateClinicSchema } from '@/app/_lib/_clinics/validations';

import { Input } from '@/components/ui/input';
import { createClinicSchema, CreateClinicSchema } from '../_lib/validations';
import useSWR from 'swr';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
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
import { Clinic } from '@/types';

const fetcher = (...args: [RequestInfo, RequestInit?]): Promise<any> =>
  fetch(...args).then((res) => res.json());

interface CreateClinicFormProps
  extends Omit<React.ComponentPropsWithRef<'form'>, 'onSubmit'> {
  children: React.ReactNode;
  form: UseFormReturn<CreateClinicSchema>;
  onSubmit: (data: CreateClinicSchema) => void;
  editData?: Clinic;
}

export function CreateClinicForm({
  form,
  onSubmit,
  children,
  editData,
}: CreateClinicFormProps) {
  form = useForm<CreateClinicSchema>({
    resolver: zodResolver(createClinicSchema),
    defaultValues: {
      clnId: editData?.clnId ?? '',
      clnName: editData?.clnName ?? '',
      clnTsp: editData?.clnTsp ?? '',
      ehoTsp: editData?.ehoTsp ?? '',
      clnPop: editData?.clnPop ?? undefined,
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
          name="clnId"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-md font-bold">Clinic ID</FormLabel>
              <FormControl>
                <Input className="resize-none" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="clnName"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-md font-bold">Clinic Name</FormLabel>
              <FormControl>
                <Input className="resize-none" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="clnTsp"
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel className="text-md font-bold">Township</FormLabel>
              <Popover>
                <PopoverTrigger asChild>
                  <FormControl>
                    <Button
                      variant="outline"
                      role="combobox"
                      className={cn(
                        'w-full justify-between',
                        !field.value && 'text-muted-foreground'
                      )}
                    >
                      {field.value
                        ? townships.find(
                            (row: any) => row.value === field.value
                          )?.label
                        : 'Select '}
                      <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                    </Button>
                  </FormControl>
                </PopoverTrigger>
                <PopoverContent className="w-[200px] p-0">
                  <Command>
                    <CommandInput placeholder="Search ..." />
                    <CommandList>
                      <CommandEmpty>No found.</CommandEmpty>
                      <CommandGroup>
                        {townships.map((row: any) => (
                          <CommandItem
                            value={row.label}
                            key={row.value}
                            onSelect={() => {
                              form.setValue('clnTsp', row.value);
                            }}
                          >
                            <Check
                              className={cn(
                                'mr-2 h-4 w-4',
                                row.value === field.value
                                  ? 'opacity-100'
                                  : 'opacity-0'
                              )}
                            />
                            {row.label}
                          </CommandItem>
                        ))}
                      </CommandGroup>
                    </CommandList>
                  </Command>
                </PopoverContent>
              </Popover>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="ehoTsp"
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel className="text-md font-bold">EHO Township</FormLabel>
              <Popover>
                <PopoverTrigger asChild>
                  <FormControl>
                    <Button
                      variant="outline"
                      role="combobox"
                      className={cn(
                        'w-full justify-between',
                        !field.value && 'text-muted-foreground'
                      )}
                    >
                      {field.value
                        ? eho_townships.find(
                            (row: any) => row.value === field.value
                          )?.label
                        : 'Select '}
                      <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                    </Button>
                  </FormControl>
                </PopoverTrigger>
                <PopoverContent className="w-[200px] p-0">
                  <Command>
                    <CommandInput placeholder="Search ..." />
                    <CommandList>
                      <CommandEmpty>No found.</CommandEmpty>
                      <CommandGroup>
                        {eho_townships.map((row: any) => (
                          <CommandItem
                            value={row.label}
                            key={row.value}
                            onSelect={() => {
                              form.setValue('ehoTsp', row.value);
                            }}
                          >
                            <Check
                              className={cn(
                                'mr-2 h-4 w-4',
                                row.value === field.value
                                  ? 'opacity-100'
                                  : 'opacity-0'
                              )}
                            />
                            {row.label}
                          </CommandItem>
                        ))}
                      </CommandGroup>
                    </CommandList>
                  </Command>
                </PopoverContent>
              </Popover>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="clnPop"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-md font-bold">Population</FormLabel>
              <FormControl>
                <Input
                  className="resize-none"
                  type="number"
                  {...field}
                  value={field.value ?? ''}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {children}
      </form>
    </Form>
  );
}
