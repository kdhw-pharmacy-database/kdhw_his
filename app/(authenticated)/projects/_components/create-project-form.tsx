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

// import { CreateProjectSchema, updateProjectSchema } from '@/app/_lib/_projects/validations';

import { Input } from '@/components/ui/input';
import { createProjectSchema, CreateProjectSchema } from '../_lib/validations';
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
import { Project } from '@/types';

const fetcher = (...args: [RequestInfo, RequestInit?]): Promise<any> =>
  fetch(...args).then((res) => res.json());

interface CreateProjectFormProps
  extends Omit<React.ComponentPropsWithRef<'form'>, 'onSubmit'> {
  children: React.ReactNode;
  form: UseFormReturn<CreateProjectSchema>;
  onSubmit: (data: CreateProjectSchema) => void;
  editData?: Project;
}

export function CreateProjectForm({
  form,
  onSubmit,
  children,
  editData,
}: CreateProjectFormProps) {
  form = useForm<CreateProjectSchema>({
    resolver: zodResolver(createProjectSchema),
    defaultValues: {
      projectId: editData?.projectId ?? '', // String @id
      projectName: editData?.projectName ?? '', // String
      donorId: editData?.donorId ?? '', // String?
      projectStartDate: editData?.projectStartDate ?? undefined, // DateTime?
      projectEndDate: editData?.projectEndDate ?? undefined, // DateTime?
      projectDescription: editData?.projectDescription ?? '', // String?
      projectStatus: editData?.projectStatus ?? undefined, // Int?
    },
  });

  //fech donors
  const { data: donors, error, isLoading } = useSWR('/api/donors', fetcher);

  if (error) return <div>Failed to load</div>;

  // If the data is still being loaded, display a loading state
  if (isLoading) {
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
          name="projectId"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-md font-bold">Project ID</FormLabel>
              <FormControl>
                <Input className="resize-none" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="projectName"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-md font-bold">Project Name</FormLabel>
              <FormControl>
                <Input className="resize-none" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="donorId"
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
                        ? donors.find((row: any) => row.value === field.value)
                            ?.label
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
                        {donors.map((row: any) => (
                          <CommandItem
                            value={row.label}
                            key={row.value}
                            onSelect={() => {
                              form.setValue('donorId', row.value);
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
