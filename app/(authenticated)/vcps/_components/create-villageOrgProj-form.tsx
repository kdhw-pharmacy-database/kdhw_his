'use client';

import * as React from 'react';
import { reactSelectStyles } from '@/lib/constants';
import { useForm, type UseFormReturn } from 'react-hook-form';
import { fetchPaginatedOptions } from '@/lib/utils';
import { zodResolver } from '@hookform/resolvers/zod';
import { AsyncPaginate } from 'react-select-async-paginate';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';

import {
  createVillageOrgProjSchema,
  CreateVillageOrgProjSchema,
} from '../_lib/validations';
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
import { Option, VillageOrgProj } from '@/types';

const fetcher = (...args: [RequestInfo, RequestInit?]): Promise<any> =>
  fetch(...args).then((res) => res.json());

interface CreateVillageOrgProjFormProps
  extends Omit<React.ComponentPropsWithRef<'form'>, 'onSubmit'> {
  children: React.ReactNode;
  form: UseFormReturn<CreateVillageOrgProjSchema>;
  onSubmit: (data: CreateVillageOrgProjSchema) => void;
  editData?: VillageOrgProj;
}

export function CreateVillageOrgProjForm({
  form,
  onSubmit,
  children,
  editData,
}: CreateVillageOrgProjFormProps) {
  form = useForm<CreateVillageOrgProjSchema>({
    resolver: zodResolver(createVillageOrgProjSchema),
    defaultValues: {
      // id: editData?.id ?? 0,                    // Numeric ID, default to 0 (autoincrement handled by DB)
      villageCode: editData?.villageCode ?? '', // Optional string, default to empty string
      // orgCode: editData?.orgCode ?? '', // Optional string, default to empty string
      projCode: editData?.projCode ?? '', // Optional string, default to empty string
      // tspCode: editData?.tspCode ?? '', // Optional string, default to empty string
      clnCode: editData?.clnCode ?? '', // Optional string, default to empty string
      // vopStatus: editData?.vopStatus ?? 0, // Optional number, default to 0 (matches schema default)
      // vopInsert: editData?.vopInsert ?? null, // Optional Date, default to null
      // vopUpdate: editData?.vopUpdate ?? null, // Optional Date, default to null
      // vopRemark: editData?.vopRemark ?? '', // Optional string, default to empty string
      // vopVlt: editData?.vopVlt ?? 0, // Optional number, default to 0 (matches schema default)
      // vopInfomx: editData?.vopInfomx ?? 0, // Optional number, default to 0 (matches schema default)
      // vopMpop: editData?.vopMpop ?? undefined, // Optional number, default to undefined (like your clnPop)
      // vopFpop: editData?.vopFpop ?? undefined, // Optional number, default to undefined
      // vopHhold: editData?.vopHhold ?? undefined,
    },
  });
  //console.log(editData);
  const [selectedVillageValue, setSelectVillageValue] =
    React.useState<Option | null>(null);

  const {
    data: clinics,
    error: clinics_error,
    isLoading: clinics_isLoading,
  } = useSWR('/api/clinics', fetcher);

  //fech projects
  const {
    data: projects,
    error: project_error,
    isLoading: project_isLoading,
  } = useSWR('/api/projects', fetcher);

  //react select data fatching for options
  const loadOptions = async (
    search: string,
    loadedOptions: any,
    { page }: any
  ) => {
    return await fetchPaginatedOptions({
      endpoint: '/api/villages/all',
      search,
      page,
      pageSize: 10,
      valueKey: 'villageCode',
      labelKey: 'villageName',
    });
  };

  const handleVillageChange = (selectedOption: Option | null) => {
    if (selectedOption) form.setValue('villageCode', selectedOption?.value);
    form.setValue('villageName', selectedOption?.label);
    setSelectVillageValue(selectedOption);
  };

  React.useEffect(() => {
    //console.log('Edit data', editData);
    if (editData) {
      const initEditData: any = editData;
      setSelectVillageValue({
        value: initEditData?.villageCode,
        label: initEditData?.village.villageName,
      });
    }
  }, []);

  // If there was an error fetching the data, display a message
  if (project_error || clinics_error) return <div>Failed to load</div>;

  // If the data is still being loaded, display a loading state
  if (project_isLoading || clinics_isLoading) {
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
          name="villageCode"
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel className="text-md font-bold">Village</FormLabel>
              <AsyncPaginate
                styles={reactSelectStyles}
                debounceTimeout={300}
                value={selectedVillageValue}
                loadOptions={loadOptions}
                onChange={handleVillageChange}
                additional={{
                  page: 1, // Initial page
                }}
              />

              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="projCode"
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel className="text-md font-bold">Project</FormLabel>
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
                        ? projects.find((row: any) => row.value === field.value)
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
                        {projects.map((row: any) => (
                          <CommandItem
                            value={row.label}
                            key={row.value}
                            onSelect={() => {
                              form.setValue('projCode', row.value);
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
          name="clnCode"
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel className="text-md font-bold">Clinic</FormLabel>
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
                        ? clinics.find((row: any) => row.value === field.value)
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
                        {clinics.map((row: any) => (
                          <CommandItem
                            value={row.label}
                            key={row.value}
                            onSelect={() => {
                              form.setValue('clnCode', row.value);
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

        {children}
      </form>
    </Form>
  );
}
