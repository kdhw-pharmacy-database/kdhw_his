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

// import { CreateVillageSchema, updateVillageSchema } from '@/app/_lib/_villages/validations';

import { Input } from '@/components/ui/input';
import { createVillageSchema, CreateVillageSchema } from '../_lib/validations';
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
import { Village } from '@/types';
import { ScrollArea } from '@/components/ui/scroll-area';

const fetcher = (...args: [RequestInfo, RequestInit?]): Promise<any> =>
  fetch(...args).then((res) => res.json());

interface CreateVillageFormProps
  extends Omit<React.ComponentPropsWithRef<'form'>, 'onSubmit'> {
  children: React.ReactNode;
  form: UseFormReturn<CreateVillageSchema>;
  onSubmit: (data: CreateVillageSchema) => void;
  editData?: Village;
}

export function CreateVillageForm({
  form,
  onSubmit,
  children,
  editData,
}: CreateVillageFormProps) {
  form = useForm<CreateVillageSchema>({
    resolver: zodResolver(createVillageSchema),
    defaultValues: {
      id: editData?.id ?? undefined, // Auto-incremented, typically not edited
      villageCode: editData?.villageCode ?? '',
      villageName: editData?.villageName ?? '',
      villageNameMM: editData?.villageNameMM ?? '',
      villageMalePop: editData?.villageMalePop ?? 0,
      villageFemalePop: editData?.villageFemalePop ?? 0,
      villageLatitude: editData?.villageLatitude ?? 0.0,
      villageLongitude: editData?.villageLongitude ?? 0.0,
      villageHousehold: editData?.villageHousehold ?? 0,
      tspId: editData?.tspId ?? '',
      tspIdeho: editData?.tspIdeho ?? '',
      villageStatus: editData?.villageStatus ?? 0,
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
      <ScrollArea className="h-[500px]">
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col gap-4"
        >
          <FormField
            control={form.control}
            name="villageCode"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-md font-bold">Village ID</FormLabel>
                <FormControl>
                  <Input className="resize-none" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="villageName"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-md font-bold">
                  Village Name
                </FormLabel>
                <FormControl>
                  <Input className="resize-none" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="villageNameMM"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-md font-bold">
                  Village Name MM
                </FormLabel>
                <FormControl>
                  <Input className="resize-none" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="tspId"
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
                                form.setValue('tspId', row.value);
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
            name="tspIdeho"
            render={({ field }) => (
              <FormItem className="flex flex-col">
                <FormLabel className="text-md font-bold">
                  EHO Township
                </FormLabel>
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
                                form.setValue('tspIdeho', row.value);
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
            name="villageMalePop"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-md font-bold">
                  Male Population
                </FormLabel>
                <FormControl>
                  <Input className="resize-none" type="number" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="villageFemalePop"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-md font-bold">
                  Female Population
                </FormLabel>
                <FormControl>
                  <Input className="resize-none" type="number" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="villageHousehold"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-md font-bold">House Hold</FormLabel>
                <FormControl>
                  <Input className="resize-none" type="number" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="villageLongitude"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-md font-bold">Longitude</FormLabel>
                <FormControl>
                  <Input className="resize-none" type="number" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="villageLatitude"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-md font-bold">Latitude</FormLabel>
                <FormControl>
                  <Input className="resize-none" type="number" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          {children}
        </form>
      </ScrollArea>
    </Form>
  );
}
