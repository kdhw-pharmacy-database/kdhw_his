'use client';

import * as React from 'react';

import { type UseFormReturn } from 'react-hook-form';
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
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

// import { CreateRhSchema, updateRhSchema } from '@/app/_lib/_rhs/validations';

import { Input } from '@/components/ui/input';
import { Combobox } from '@/components/ui/combobox';
import { CreateRhSchema } from '../_lib/validations';
import useSWR from 'swr';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import {
  calculateAge,
  cn,
  getDonorNameFromLocal,
  getLocalstoreValue,
  getProjectNameFromLocal,
  toYYYYMMDDFormat,
} from '@/lib/utils';
import {
  CalendarIcon,
  Check,
  CheckCheckIcon,
  ChevronsUpDown,
  Loader,
} from 'lucide-react';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command';
import { Skeleton } from '@/components/ui/skeleton';
import { Rh, Patient } from '@/types';
import { format } from 'date-fns';
import { Calendar } from '@/components/ui/calendar';
import {
  ancProviderPositionOptions,
  ancReferPlaceOptions,
  anTempUnitOptions,
  disableOptions,
  heOptions,
  laaPostiveOptions,
  labBGOptions,
  labMicroscopicOptions,
  labRDTOptions,
  labReactiveOptions,
  labRhOptions,
  labSeenOrNotOptions,
  labUrineOptions,
  patientOutcomeOptions,
  regPlaceOptions,
  rhPacOptions,
  typeOfVisit,
  yesNoOptions,
  yesNoUnknowOptions,
} from '@/lib/constants';
import { Separator } from '@/components/ui/separator';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { PopoverClose } from '@radix-ui/react-popover';

const fetcher = (...args: [RequestInfo, RequestInit?]): Promise<any> =>
  fetch(...args).then((res) => res.json());

interface CreateRhFormProps
  extends Omit<React.ComponentPropsWithRef<'form'>, 'onSubmit'> {
  children: React.ReactNode;
  form: UseFormReturn<CreateRhSchema>;
  onSubmit: (data: CreateRhSchema) => void;
  patientProp: Patient;
}

export function CreateRhForm({
  form,
  onSubmit,
  children,
  patientProp,
}: CreateRhFormProps) {
  const [openLabCard, setOpenLabCard] = React.useState(false);
  const [openDisableFrom, setOpenDisableForm] = React.useState(false);
  const [openOutcomeForm, setOpenOutcomeForm] = React.useState('');
  const [openOtherReferForm, setOpenOtherReferForm] = React.useState(false);
  const [patient, setPatient] = React.useState<any>(null);
  const [isFindPending, startFindTransition] = React.useTransition();

  React.useEffect(() => {
    //for startup
    let project = getProjectNameFromLocal();

    form.setValue('rhProject', project);

    if (patientProp) {
      setPatient(patientProp);
    }
    if (form.getValues('rhLab') === 1) {
      setOpenLabCard(true);
    }
    if (form.getValues('rhDisability') === 1) {
      setOpenDisableForm(true);
    }
    if (form.getValues('rhOutcome') === 3) {
      setOpenOutcomeForm('Referral');
    }
    if (form.getValues('rhOutcome') === 4) {
      setOpenOutcomeForm('Death');
    }
    if (form.getValues('rhRefTo') === 6) {
      setOpenOtherReferForm(true);
    }
  }, []);

  React.useEffect(() => {
    //patient information
    if (patient) {
      form.setValue('rhAge', patient?.regAge);
      form.setValue('rhAgeUnit', patient?.regAgeUnit);
    }
  }, [patient]);

  //fetch clinics
  const {
    data: clinics,
    error: clinicsError,
    isLoading: clinicsIsLoading,
  } = useSWR('/api/clinics', fetcher);
  //fetch villages
  const selectedClinic = form.watch('rhClnId');
  const {
    data: villages,
    error: villagesError,
    isLoading: villagesIsLoading,
  } = useSWR(
    selectedClinic ? `/api/villages?clnCode=${selectedClinic}` : null,
    fetcher
  );
  // If there was an error fetching the data, display a message

  if (clinicsError || villagesError)
    return <div>Failed to load initial data!</div>;

  // If the data is still being loaded, display a loading state
  if (clinicsIsLoading) {
    return (
      <div>
        <div className="space-y-4">
          <Skeleton className="h-4 w-[150px]" />
          <Skeleton className="h-max w-full" />
        </div>
      </div>
    );
  }

  function checkPatient() {
    if (form.getValues('rhRegId').length != 9) {
      toast.error('invalide Patiend Code.');
      return null;
    }
    //patient find
    startFindTransition(async () => {
      let data = await fetch(`/api/patients/${form.getValues('rhRegId')}/all`);

      let patientData = await data.json();
      if (!patientData.patient) {
        toast.error('There is no Patient.');
        setPatient(null);
      } else {
        setPatient(patientData.patient);
      }
    });
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex flex-col gap-4"
      >
        <div className="w-full">
          {patient && (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[100px]"> Patient ID</TableHead>
                  <TableHead>Patient Name</TableHead>
                  <TableHead>Age</TableHead>
                  <TableHead>Father</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell className="font-medium">
                    {patient?.regId}
                  </TableCell>
                  <TableCell>{patient?.regName}</TableCell>
                  <TableCell>
                    {calculateAge({
                      regDate: patient?.regDate,
                      regAge: patient?.regAge,
                      regAgeUnit: patient?.regAgeUnit,
                      withUnit: true,
                    })}
                  </TableCell>
                  <TableCell>{patient.regFather}</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          )}
        </div>
        <div className="w-1/4 px-1">
          <div className="flex w-full max-w-sm items-top space-x-2">
            <FormField
              control={form.control}
              name="rhRegId"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Input
                      placeholder="Register ID *"
                      maxLength={9}
                      className="resize-none"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button
              type="button"
              onClick={() => checkPatient()}
              disabled={isFindPending}
            >
              {isFindPending && (
                <Loader
                  className="mr-2 size-4 animate-spin"
                  aria-hidden="true"
                />
              )}
              {patient && <CheckCheckIcon className="mr-2 size-4" />}
              Check
            </Button>
          </div>
        </div>

        <div className="mb-2 w-full px-1">
            <FormField
              control={form.control}
              name="rhLate"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center space-x-2 space-y-0">
                  <FormControl>
                    <input
                      type="checkbox"
                      checked={field.value === 1}
                      onChange={(e) =>
                        form.setValue('rhLate', e.target.checked ? 1 : 0)
                      }
                      className="h-4 w-4 rounded border-gray-300 accent-primary cursor-pointer"
                    />
                  </FormControl>
                  <FormLabel className="text-sm font-medium cursor-pointer">
                    Late Report
                  </FormLabel>
                </FormItem>
              )}
            />
          </div>
        <div className="flex flex-wrap gap-y-3">
          <div className="w-1/3 px-1">
            <FormField
              control={form.control}
              name="rhProvidedDate"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel className="text-md font-bold">
                    Provided Date <span className="text-destructive"> *</span>
                  </FormLabel>
                  <FormControl>
                    <Input
                      className="block"
                      {...field}
                      type="date"
                      max={new Date().toISOString().split('T')[0]}
                      value={
                        form.getValues('rhProvidedDate')
                          ? toYYYYMMDDFormat(form.getValues('rhProvidedDate'))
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
              name="rhClnId"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel className="text-md font-bold">
                    Clinic <span className="text-destructive"> *</span>
                  </FormLabel>
                  <Combobox
                    options={clinics.map((c: any) => ({
                      value: c.value,
                      label: c.label,
                    }))}
                    value={field.value}
                    onValueChange={(val) => {
                      form.setValue('rhClnId', val);
                      form.setValue('rhVillage', '');
                      form.setValue('rhTsp', '');
                    }}
                    placeholder="Select Clinic"
                    searchPlaceholder="Search Clinic..."
                    emptyText="No Clinic found."
                  />
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <div className="w-1/3 px-1">
            <FormField
              control={form.control}
              name="rhVillage"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel className="text-md font-bold">
                    Village<span className="text-destructive"> *</span>
                  </FormLabel>
                  <Combobox
                    options={[
                      { value: 'OTH-001-VIL-001', label: 'Other Village' },
                      ...(villages || []).map((v: any) => ({
                        value: v.value,
                        label: v.label,
                      })),
                    ]}
                    value={field.value}
                    onValueChange={(val) => {
                      form.setValue('rhVillage', val);
                      if (val === 'OTH-001-VIL-001') {
                        const clinic = (clinics || []).find(
                          (c: any) => c.value === selectedClinic
                        );
                        form.setValue('rhTsp', clinic?.townshipCode || '');
                      } else {
                        const selected = (villages || []).find(
                          (v: any) => v.value === val
                        );
                        form.setValue('rhTsp', selected?.townshipCode || '');
                        form.setValue('rhOtherVillage', '');
                      }
                    }}
                    placeholder={
                      villagesIsLoading
                        ? 'Loading villages...'
                        : !selectedClinic
                          ? 'Select Clinic first'
                          : 'Select Village'
                    }
                    searchPlaceholder="Search Village..."
                    emptyText="No Village found."
                    disabled={!selectedClinic || villagesIsLoading}
                  />
                  {form.watch('rhVillage') === 'OTH-001-VIL-001' && (
                    <FormField
                      control={form.control}
                      name="rhOtherVillage"
                      render={({ field: otherField }) => (
                        <FormItem>
                          <FormControl>
                            <Input
                              className="mt-2"
                              placeholder="Enter village name..."
                              {...otherField}
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                  )}
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <Card className="w-full">
            <CardHeader>
              <CardTitle>History</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-y-3">
                <div className="w-1/3 px-1">
                  <FormField
                    control={form.control}
                    name="rhP"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-md font-bold">
                          Parity
                        </FormLabel>
                        <FormControl>
                          <Input
                            className="resize-none"
                            type="number"
                            onWheel={(e) =>
                              (e.target as HTMLInputElement).blur()
                            }
                            disabled={patient?.regSex === 1 ? true : false}
                            {...field}
                            value={field.value ?? ''}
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
                    name="rhA"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-md font-bold">
                          Abortion
                        </FormLabel>
                        <FormControl>
                          <Input
                            className="resize-none"
                            disabled={patient?.regSex === 1 ? true : false}
                            type="number"
                            onWheel={(e) =>
                              (e.target as HTMLInputElement).blur()
                            }
                            {...field}
                            value={field.value ?? ''}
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
                    name="rhPreg"
                    render={({ field }) => (
                      <FormItem className="space-y-3">
                        <FormLabel className="text-md font-bold">
                          Pregnancy
                        </FormLabel>
                        <FormControl>
                          <RadioGroup
                            onValueChange={field.onChange}
                            defaultValue={field.value + ''}
                            className="flex space-y-1"
                          >
                            <FormItem className="flex items-center space-x-3 space-y-0">
                              <FormControl>
                                <RadioGroupItem
                                  value="1"
                                  disabled={
                                    patient?.regSex === 1 ? true : false
                                  }
                                />
                              </FormControl>
                              <FormLabel className="font-normal">Yes</FormLabel>
                            </FormItem>
                            <FormItem className="flex items-center space-x-3 space-y-0">
                              <FormControl>
                                <RadioGroupItem
                                  value="2"
                                  disabled={
                                    patient?.regSex === 1 ? true : false
                                  }
                                />
                              </FormControl>
                              <FormLabel className="font-normal">No</FormLabel>
                            </FormItem>
                          </RadioGroup>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="w-full">
            <CardHeader>
              <CardTitle>Examination</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex flex-wrap gap-y-3">
                <div className="w-1/3 px-1">
                  <FormField
                    control={form.control}
                    name="rhWt"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-md font-bold">
                          Weight(kg)
                        </FormLabel>
                        <FormControl>
                          <Input
                            className="resize-none"
                            type="number"
                            step="any"
                            onWheel={(e) =>
                              (e.target as HTMLInputElement).blur()
                            }
                            {...field}
                            value={field.value ?? ''}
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
                    name="rhHt"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-md font-bold">
                          Height(cm)
                        </FormLabel>
                        <FormControl>
                          <Input
                            className="resize-none"
                            type="number"
                            step="any"
                            onWheel={(e) =>
                              (e.target as HTMLInputElement).blur()
                            }
                            {...field}
                            value={field.value ?? ''}
                          />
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
                        name="rhTemp"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-md font-bold">
                              Temp
                            </FormLabel>
                            <FormControl>
                              <Input
                                className="resize-none"
                                type="number"
                                step="any"
                                onWheel={(e) =>
                                  (e.target as HTMLInputElement).blur()
                                }
                                {...field}
                                value={field.value ?? ''}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <div>
                      <FormField
                        control={form.control}
                        name="rhTempUnit"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-md font-bold">
                              Temp Unit
                            </FormLabel>
                            <Select
                              onValueChange={(value) => {
                                form.setValue('rhTempUnit', +value);
                              }}
                              value={form.getValues('rhTempUnit') + ''}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="-" />
                              </SelectTrigger>
                              <SelectContent>
                                {anTempUnitOptions.map((row: any) => (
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
                    name="rhPr"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-md font-bold">
                          Pulse Rate(/min){' '}
                        </FormLabel>
                        <FormControl>
                          <Input
                            className="resize-none"
                            type="number"
                            onWheel={(e) =>
                              (e.target as HTMLInputElement).blur()
                            }
                            {...field}
                            value={field.value ?? ''}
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
                    name="rhRr"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-md font-bold">
                          Respiratory Rate(/min)
                        </FormLabel>
                        <FormControl>
                          <Input
                            className="resize-none"
                            type="number"
                            onWheel={(e) =>
                              (e.target as HTMLInputElement).blur()
                            }
                            {...field}
                            value={field.value ?? ''}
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
                    name="rhBp"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-md font-bold">
                          BP(mmHg)
                        </FormLabel>
                        <FormControl>
                          <Input
                            className="resize-none"
                            maxLength={7}
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
          <FormField
            control={form.control}
            name="rhLab"
            render={({ field }) => (
              <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md p-2">
                <FormControl>
                  <Checkbox
                    checked={field.value === 1 ? true : false}
                    onCheckedChange={(checked) => {
                      checked ? setOpenLabCard(true) : setOpenLabCard(false);

                      return checked
                        ? form.setValue('rhLab', 1)
                        : form.setValue('rhLab', 0);
                    }}
                  />
                </FormControl>
                <div className="space-y-1 leading-none">
                  <FormLabel className="text-md font-bold">Lab Task</FormLabel>
                </div>
              </FormItem>
            )}
          />
          {openLabCard && (
            <Card className="w-full">
              <CardHeader>
                <CardTitle>Investigation</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex flex-wrap gap-y-3">
                  <div className="w-1/6 px-1">
                    <FormField
                      control={form.control}
                      name="labRdt"
                      render={({ field }) => (
                        <FormItem className="flex flex-col">
                          <FormLabel className="text-md font-bold">
                            RTD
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
                                    ? labRDTOptions.find(
                                        (disable: any) =>
                                          disable.value === field.value
                                      )?.label
                                    : '-'}
                                  <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                                </Button>
                              </FormControl>
                            </PopoverTrigger>
                            <PopoverContent className="w-[200px] p-0">
                              <Command>
                                <CommandList>
                                  <CommandEmpty>No found.</CommandEmpty>
                                  <CommandGroup>
                                    {labRDTOptions.map((disable: any) => (
                                      <CommandItem
                                        value={disable.label}
                                        key={disable.value}
                                        onSelect={() => {
                                          form.setValue(
                                            'labRdt',
                                            disable.value
                                          );
                                        }}
                                      >
                                        <Check
                                          className={cn(
                                            'mr-2 h-4 w-4',
                                            disable.value === field.value
                                              ? 'opacity-100'
                                              : 'opacity-0'
                                          )}
                                        />
                                        {disable.label}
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
                  </div>
                  <div className="w-1/6 px-1">
                    <FormField
                      control={form.control}
                      name="labMicroscopic"
                      render={({ field }) => (
                        <FormItem className="flex flex-col">
                          <FormLabel className="text-md font-bold">
                            Microscopic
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
                                    ? labMicroscopicOptions.find(
                                        (disable: any) =>
                                          disable.value === field.value
                                      )?.label
                                    : '-'}
                                  <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                                </Button>
                              </FormControl>
                            </PopoverTrigger>
                            <PopoverContent className="w-[200px] p-0">
                              <Command>
                                <CommandList>
                                  <CommandEmpty>No found.</CommandEmpty>
                                  <CommandGroup>
                                    {labMicroscopicOptions.map(
                                      (disable: any) => (
                                        <CommandItem
                                          value={disable.label}
                                          key={disable.value}
                                          onSelect={() => {
                                            form.setValue(
                                              'labMicroscopic',
                                              disable.value
                                            );
                                          }}
                                        >
                                          <Check
                                            className={cn(
                                              'mr-2 h-4 w-4',
                                              disable.value === field.value
                                                ? 'opacity-100'
                                                : 'opacity-0'
                                            )}
                                          />
                                          {disable.label}
                                        </CommandItem>
                                      )
                                    )}
                                  </CommandGroup>
                                </CommandList>
                              </Command>
                            </PopoverContent>
                          </Popover>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <div className="w-1/6 px-1">
                    <FormField
                      control={form.control}
                      name="labHb"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-md font-bold">
                            HB%
                          </FormLabel>
                          <FormControl>
                            <Input
                              className="resize-none"
                              type="number"
                              onWheel={(e) =>
                                (e.target as HTMLInputElement).blur()
                              }
                              {...field}
                              value={field.value ?? ''}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <div className="w-1/6 px-1">
                    <FormField
                      control={form.control}
                      name="labBg"
                      render={({ field }) => (
                        <FormItem className="flex flex-col">
                          <FormLabel className="text-md font-bold">
                            Blood Group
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
                                    ? labBGOptions.find(
                                        (disable: any) =>
                                          disable.value === field.value
                                      )?.label
                                    : '-'}
                                  <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                                </Button>
                              </FormControl>
                            </PopoverTrigger>
                            <PopoverContent className="w-[200px] p-0">
                              <Command>
                                <CommandList>
                                  <CommandEmpty>No found.</CommandEmpty>
                                  <CommandGroup>
                                    {labBGOptions.map((disable: any) => (
                                      <CommandItem
                                        value={disable.label}
                                        key={disable.value}
                                        onSelect={() => {
                                          form.setValue('labBg', disable.value);
                                        }}
                                      >
                                        <Check
                                          className={cn(
                                            'mr-2 h-4 w-4',
                                            disable.value === field.value
                                              ? 'opacity-100'
                                              : 'opacity-0'
                                          )}
                                        />
                                        {disable.label}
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
                  </div>
                  <div className="w-1/6 px-1">
                    <FormField
                      control={form.control}
                      name="labRh"
                      render={({ field }) => (
                        <FormItem className="flex flex-col">
                          <FormLabel className="text-md font-bold">
                            HR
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
                                    ? labRhOptions.find(
                                        (disable: any) =>
                                          disable.value === field.value
                                      )?.label
                                    : '-'}
                                  <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                                </Button>
                              </FormControl>
                            </PopoverTrigger>
                            <PopoverContent className="w-[200px] p-0">
                              <Command>
                                <CommandList>
                                  <CommandEmpty>No found.</CommandEmpty>
                                  <CommandGroup>
                                    {labRhOptions.map((disable: any) => (
                                      <CommandItem
                                        value={disable.label}
                                        key={disable.value}
                                        onSelect={() => {
                                          form.setValue('labRh', disable.value);
                                        }}
                                      >
                                        <Check
                                          className={cn(
                                            'mr-2 h-4 w-4',
                                            disable.value === field.value
                                              ? 'opacity-100'
                                              : 'opacity-0'
                                          )}
                                        />
                                        {disable.label}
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
                  </div>
                  <div className="w-1/6 px-1">
                    <FormField
                      control={form.control}
                      name="labUProtein"
                      render={({ field }) => (
                        <FormItem className="flex flex-col">
                          <FormLabel className="text-md font-bold">
                            Urine Protein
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
                                    ? labUrineOptions.find(
                                        (disable: any) =>
                                          disable.value === field.value
                                      )?.label
                                    : '-'}
                                  <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                                </Button>
                              </FormControl>
                            </PopoverTrigger>
                            <PopoverContent className="w-[200px] p-0">
                              <Command>
                                <CommandList>
                                  <CommandEmpty>No found.</CommandEmpty>
                                  <CommandGroup>
                                    {labUrineOptions.map((disable: any) => (
                                      <CommandItem
                                        value={disable.label}
                                        key={disable.value}
                                        onSelect={() => {
                                          form.setValue(
                                            'labUProtein',
                                            disable.value
                                          );
                                        }}
                                      >
                                        <Check
                                          className={cn(
                                            'mr-2 h-4 w-4',
                                            disable.value === field.value
                                              ? 'opacity-100'
                                              : 'opacity-0'
                                          )}
                                        />
                                        {disable.label}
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
                  </div>
                  <div className="w-1/6 px-1">
                    <FormField
                      control={form.control}
                      name="labUcg"
                      render={({ field }) => (
                        <FormItem className="flex flex-col">
                          <FormLabel className="text-md font-bold">
                            UCG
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
                                    ? laaPostiveOptions.find(
                                        (disable: any) =>
                                          disable.value === field.value
                                      )?.label
                                    : '-'}
                                  <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                                </Button>
                              </FormControl>
                            </PopoverTrigger>
                            <PopoverContent className="w-[200px] p-0">
                              <Command>
                                <CommandList>
                                  <CommandEmpty>No found.</CommandEmpty>
                                  <CommandGroup>
                                    {laaPostiveOptions.map((disable: any) => (
                                      <CommandItem
                                        value={disable.label}
                                        key={disable.value}
                                        onSelect={() => {
                                          form.setValue(
                                            'labUcg',
                                            disable.value
                                          );
                                        }}
                                      >
                                        <Check
                                          className={cn(
                                            'mr-2 h-4 w-4',
                                            disable.value === field.value
                                              ? 'opacity-100'
                                              : 'opacity-0'
                                          )}
                                        />
                                        {disable.label}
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
                  </div>

                  <div className="w-1/6 px-1">
                    <FormField
                      control={form.control}
                      name="labUSugar"
                      render={({ field }) => (
                        <FormItem className="flex flex-col">
                          <FormLabel className="text-md font-bold">
                            Urine Sugar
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
                                    ? labUrineOptions.find(
                                        (disable: any) =>
                                          disable.value === field.value
                                      )?.label
                                    : '-'}
                                  <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                                </Button>
                              </FormControl>
                            </PopoverTrigger>
                            <PopoverContent className="w-[200px] p-0">
                              <Command>
                                <CommandList>
                                  <CommandEmpty>No found.</CommandEmpty>
                                  <CommandGroup>
                                    {labUrineOptions.map((disable: any) => (
                                      <CommandItem
                                        value={disable.label}
                                        key={disable.value}
                                        onSelect={() => {
                                          form.setValue(
                                            'labUSugar',
                                            disable.value
                                          );
                                        }}
                                      >
                                        <Check
                                          className={cn(
                                            'mr-2 h-4 w-4',
                                            disable.value === field.value
                                              ? 'opacity-100'
                                              : 'opacity-0'
                                          )}
                                        />
                                        {disable.label}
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
                  </div>

                  <div className="w-1/6 px-1">
                    <FormField
                      control={form.control}
                      name="labGono"
                      render={({ field }) => (
                        <FormItem className="flex flex-col">
                          <FormLabel className="text-md font-bold">
                            Gonorrhoea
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
                                    ? labSeenOrNotOptions.find(
                                        (disable: any) =>
                                          disable.value === field.value
                                      )?.label
                                    : '-'}
                                  <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                                </Button>
                              </FormControl>
                            </PopoverTrigger>
                            <PopoverContent className="w-[200px] p-0">
                              <Command>
                                <CommandList>
                                  <CommandEmpty>No found.</CommandEmpty>
                                  <CommandGroup>
                                    {labSeenOrNotOptions.map((disable: any) => (
                                      <CommandItem
                                        value={disable.label}
                                        key={disable.value}
                                        onSelect={() => {
                                          form.setValue(
                                            'labGono',
                                            disable.value
                                          );
                                        }}
                                      >
                                        <Check
                                          className={cn(
                                            'mr-2 h-4 w-4',
                                            disable.value === field.value
                                              ? 'opacity-100'
                                              : 'opacity-0'
                                          )}
                                        />
                                        {disable.label}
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
                  </div>

                  <div className="w-1/6 px-1">
                    <FormField
                      control={form.control}
                      name="labTricho"
                      render={({ field }) => (
                        <FormItem className="flex flex-col">
                          <FormLabel className="text-md font-bold">
                            Trichomous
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
                                    ? labSeenOrNotOptions.find(
                                        (disable: any) =>
                                          disable.value === field.value
                                      )?.label
                                    : '-'}
                                  <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                                </Button>
                              </FormControl>
                            </PopoverTrigger>
                            <PopoverContent className="w-[200px] p-0">
                              <Command>
                                <CommandList>
                                  <CommandEmpty>No found.</CommandEmpty>
                                  <CommandGroup>
                                    {labSeenOrNotOptions.map((disable: any) => (
                                      <CommandItem
                                        value={disable.label}
                                        key={disable.value}
                                        onSelect={() => {
                                          form.setValue(
                                            'labTricho',
                                            disable.value
                                          );
                                        }}
                                      >
                                        <Check
                                          className={cn(
                                            'mr-2 h-4 w-4',
                                            disable.value === field.value
                                              ? 'opacity-100'
                                              : 'opacity-0'
                                          )}
                                        />
                                        {disable.label}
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
                  </div>

                  <div className="w-1/6 px-1">
                    <FormField
                      control={form.control}
                      name="labCandida"
                      render={({ field }) => (
                        <FormItem className="flex flex-col">
                          <FormLabel className="text-md font-bold">
                            Candida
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
                                    ? labSeenOrNotOptions.find(
                                        (disable: any) =>
                                          disable.value === field.value
                                      )?.label
                                    : '-'}
                                  <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                                </Button>
                              </FormControl>
                            </PopoverTrigger>
                            <PopoverContent className="w-[200px] p-0">
                              <Command>
                                <CommandList>
                                  <CommandEmpty>No found.</CommandEmpty>
                                  <CommandGroup>
                                    {labSeenOrNotOptions.map((disable: any) => (
                                      <CommandItem
                                        value={disable.label}
                                        key={disable.value}
                                        onSelect={() => {
                                          form.setValue(
                                            'labCandida',
                                            disable.value
                                          );
                                        }}
                                      >
                                        <Check
                                          className={cn(
                                            'mr-2 h-4 w-4',
                                            disable.value === field.value
                                              ? 'opacity-100'
                                              : 'opacity-0'
                                          )}
                                        />
                                        {disable.label}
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
                  </div>

                  <div className="w-1/6 px-1">
                    <FormField
                      control={form.control}
                      name="labRpr"
                      render={({ field }) => (
                        <FormItem className="flex flex-col">
                          <FormLabel className="text-md font-bold">
                            RPR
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
                                    ? labReactiveOptions.find(
                                        (disable: any) =>
                                          disable.value === field.value
                                      )?.label
                                    : '-'}
                                  <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                                </Button>
                              </FormControl>
                            </PopoverTrigger>
                            <PopoverContent className="w-[200px] p-0">
                              <Command>
                                <CommandList>
                                  <CommandEmpty>No found.</CommandEmpty>
                                  <CommandGroup>
                                    {labReactiveOptions.map((disable: any) => (
                                      <CommandItem
                                        value={disable.label}
                                        key={disable.value}
                                        onSelect={() => {
                                          form.setValue(
                                            'labRpr',
                                            disable.value
                                          );
                                        }}
                                      >
                                        <Check
                                          className={cn(
                                            'mr-2 h-4 w-4',
                                            disable.value === field.value
                                              ? 'opacity-100'
                                              : 'opacity-0'
                                          )}
                                        />
                                        {disable.label}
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
                  </div>

                  <div className="w-1/6 px-1">
                    <FormField
                      control={form.control}
                      name="labTpha"
                      render={({ field }) => (
                        <FormItem className="flex flex-col">
                          <FormLabel className="text-md font-bold">
                            TPHA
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
                                    ? labReactiveOptions.find(
                                        (disable: any) =>
                                          disable.value === field.value
                                      )?.label
                                    : '-'}
                                  <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                                </Button>
                              </FormControl>
                            </PopoverTrigger>
                            <PopoverContent className="w-[200px] p-0">
                              <Command>
                                <CommandList>
                                  <CommandEmpty>No found.</CommandEmpty>
                                  <CommandGroup>
                                    {labReactiveOptions.map((disable: any) => (
                                      <CommandItem
                                        value={disable.label}
                                        key={disable.value}
                                        onSelect={() => {
                                          form.setValue(
                                            'labTpha',
                                            disable.value
                                          );
                                        }}
                                      >
                                        <Check
                                          className={cn(
                                            'mr-2 h-4 w-4',
                                            disable.value === field.value
                                              ? 'opacity-100'
                                              : 'opacity-0'
                                          )}
                                        />
                                        {disable.label}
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
                  </div>

                  <div className="w-1/6 px-1">
                    <FormField
                      control={form.control}
                      name="labVdrl"
                      render={({ field }) => (
                        <FormItem className="flex flex-col">
                          <FormLabel className="text-md font-bold">
                            VDRL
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
                                    ? labReactiveOptions.find(
                                        (disable: any) =>
                                          disable.value === field.value
                                      )?.label
                                    : '-'}
                                  <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                                </Button>
                              </FormControl>
                            </PopoverTrigger>
                            <PopoverContent className="w-[200px] p-0">
                              <Command>
                                <CommandList>
                                  <CommandEmpty>No found.</CommandEmpty>
                                  <CommandGroup>
                                    {labReactiveOptions.map((disable: any) => (
                                      <CommandItem
                                        value={disable.label}
                                        key={disable.value}
                                        onSelect={() => {
                                          form.setValue(
                                            'labVdrl',
                                            disable.value
                                          );
                                        }}
                                      >
                                        <Check
                                          className={cn(
                                            'mr-2 h-4 w-4',
                                            disable.value === field.value
                                              ? 'opacity-100'
                                              : 'opacity-0'
                                          )}
                                        />
                                        {disable.label}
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
                  </div>

                  <div className="w-1/6 px-1">
                    <FormField
                      control={form.control}
                      name="labHiv"
                      render={({ field }) => (
                        <FormItem className="flex flex-col">
                          <FormLabel className="text-md font-bold">
                            HIV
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
                                    ? labReactiveOptions.find(
                                        (disable: any) =>
                                          disable.value === field.value
                                      )?.label
                                    : '-'}
                                  <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                                </Button>
                              </FormControl>
                            </PopoverTrigger>
                            <PopoverContent className="w-[200px] p-0">
                              <Command>
                                <CommandList>
                                  <CommandEmpty>No found.</CommandEmpty>
                                  <CommandGroup>
                                    {labReactiveOptions.map((disable: any) => (
                                      <CommandItem
                                        value={disable.label}
                                        key={disable.value}
                                        onSelect={() => {
                                          form.setValue(
                                            'labHiv',
                                            disable.value
                                          );
                                        }}
                                      >
                                        <Check
                                          className={cn(
                                            'mr-2 h-4 w-4',
                                            disable.value === field.value
                                              ? 'opacity-100'
                                              : 'opacity-0'
                                          )}
                                        />
                                        {disable.label}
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
                  </div>

                  <div className="w-1/6 px-1">
                    <FormField
                      control={form.control}
                      name="labHbv"
                      render={({ field }) => (
                        <FormItem className="flex flex-col">
                          <FormLabel className="text-md font-bold">
                            HBV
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
                                    ? labReactiveOptions.find(
                                        (disable: any) =>
                                          disable.value === field.value
                                      )?.label
                                    : '-'}
                                  <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                                </Button>
                              </FormControl>
                            </PopoverTrigger>
                            <PopoverContent className="w-[200px] p-0">
                              <Command>
                                <CommandList>
                                  <CommandEmpty>No found.</CommandEmpty>
                                  <CommandGroup>
                                    {labReactiveOptions.map((disable: any) => (
                                      <CommandItem
                                        value={disable.label}
                                        key={disable.value}
                                        onSelect={() => {
                                          form.setValue(
                                            'labHbv',
                                            disable.value
                                          );
                                        }}
                                      >
                                        <Check
                                          className={cn(
                                            'mr-2 h-4 w-4',
                                            disable.value === field.value
                                              ? 'opacity-100'
                                              : 'opacity-0'
                                          )}
                                        />
                                        {disable.label}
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
                  </div>

                  <div className="w-1/6 px-1">
                    <FormField
                      control={form.control}
                      name="labHcv"
                      render={({ field }) => (
                        <FormItem className="flex flex-col">
                          <FormLabel className="text-md font-bold">
                            Hep-C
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
                                    ? labReactiveOptions.find(
                                        (disable: any) =>
                                          disable.value === field.value
                                      )?.label
                                    : '-'}
                                  <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                                </Button>
                              </FormControl>
                            </PopoverTrigger>
                            <PopoverContent className="w-[200px] p-0">
                              <Command>
                                <CommandList>
                                  <CommandEmpty>No found.</CommandEmpty>
                                  <CommandGroup>
                                    {labReactiveOptions.map((disable: any) => (
                                      <CommandItem
                                        value={disable.label}
                                        key={disable.value}
                                        onSelect={() => {
                                          form.setValue(
                                            'labHcv',
                                            disable.value
                                          );
                                        }}
                                      >
                                        <Check
                                          className={cn(
                                            'mr-2 h-4 w-4',
                                            disable.value === field.value
                                              ? 'opacity-100'
                                              : 'opacity-0'
                                          )}
                                        />
                                        {disable.label}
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
                  </div>

                  <div className="w-1/3 px-1">
                    <FormField
                      control={form.control}
                      name="labOther"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-md font-bold">
                            Remark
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
                      name="labRbs"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-md font-bold">
                            RBS
                          </FormLabel>
                          <FormControl>
                            <Input
                              className="resize-none"
                              type="number"
                              onWheel={(e) =>
                                (e.target as HTMLInputElement).blur()
                              }
                              {...field}
                              value={field.value ?? ''}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
          <Separator></Separator>
          <div className="w-1/2 px-1">
            <FormField
              control={form.control}
              name="rhChiefComplain"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-md font-bold">
                    Chief Complaint
                  </FormLabel>
                  <FormControl>
                    <Input className="resize-none" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <Card className="w-full">
            <CardHeader>
              <CardTitle>Diagnosis</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-y-3">
                <div className="w-1/3 px-1">
                  <FormField
                    control={form.control}
                    name="rhPac"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-md font-bold">
                          PAC Related{' '}
                        </FormLabel>

                        <Select
                          onValueChange={(value) => {
                            form.setValue('rhPac', +value);
                          }}
                          value={form.getValues('rhPac') + ''}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="-" />
                          </SelectTrigger>
                          <SelectContent>
                            {rhPacOptions.map((row: any) => (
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
                    name="rhDxOther"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-md font-bold">
                          Other Diagnosis
                        </FormLabel>
                        <FormControl>
                          <Input className="resize-none" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="w-full">
            <CardHeader>
              <CardTitle>Procedure-Treatment-HE</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-y-3">
                <div className="w-1/3 px-1">
                  <FormField
                    control={form.control}
                    name="rhProcedure"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-md font-bold">
                          Procedure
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
                    name="rhTx"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-md font-bold">
                          Treatment
                        </FormLabel>
                        <FormControl>
                          <Input className="resize-none" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <div className="w-1/3 px-2">
                  <FormField
                    control={form.control}
                    name="rhHe"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-md font-bold">
                          Health Education
                        </FormLabel>
                        <Select
                          onValueChange={(value) => {
                            form.setValue('rhHe', +value);
                          }}
                          value={form.getValues('rhHe') + ''}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="-" />
                          </SelectTrigger>
                          <SelectContent>
                            {yesNoOptions.map((row: any) => (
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
            </CardContent>
          </Card>
          <Card className="w-full">
            <CardHeader>
              <CardTitle>Patient Outcome</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-y-3">
                <div className="w-1/3 px-2">
                  <FormField
                    control={form.control}
                    name="rhOutcome" // anDeworm1, anDeworm2 int value set
                    render={({ field }) => (
                      <FormItem className="flex flex-col">
                        <FormLabel className="text-md font-bold">
                          Patient Outcome{' '}
                          <span className="text-destructive"> *</span>
                        </FormLabel>
                        <Select
                          onValueChange={(value) => {
                            form.setValue('rhOutcome', +value);
                            const selected = patientOutcomeOptions.find(
                              (o) => o.value === value
                            );
                            setOpenOutcomeForm(selected ? selected.label : '');
                          }}
                          value={form.getValues('rhOutcome') + ''}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="-" />
                          </SelectTrigger>
                          <SelectContent>
                            {patientOutcomeOptions.map((row: any) => (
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

                {openOutcomeForm === 'Referral' && (
                  <>
                    <div className="w-1/3 px-2">
                      <FormField
                        control={form.control}
                        name="rhRefTo"
                        render={({ field }) => (
                          <FormItem className="flex flex-col">
                            <FormLabel className="text-md font-bold">
                              Provided Refer Place
                            </FormLabel>
                            <Select
                              onValueChange={(value) => {
                                form.setValue('rhRefTo', +value);
                                const selected = ancReferPlaceOptions.find(
                                  (o) => o.value === value
                                );
                                if (selected?.label === 'Others') {
                                  setOpenOtherReferForm(true);
                                } else {
                                  setOpenOtherReferForm(false);
                                }
                              }}
                              value={form.getValues('rhRefTo') + ''}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="-" />
                              </SelectTrigger>
                              <SelectContent>
                                {ancReferPlaceOptions.map((row: any) => (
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
                        name="rhRefReason"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-md font-bold">
                              Resons of Referral
                            </FormLabel>
                            <FormControl>
                              <Input className="resize-none" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    {openOtherReferForm && (
                      <div className="w-1/3 px-1">
                        <FormField
                          control={form.control}
                          name="rhRefToOther"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-md font-bold">
                                Other Referral
                              </FormLabel>
                              <FormControl>
                                <Input className="resize-none" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                    )}
                  </>
                )}

                {openOutcomeForm === 'Death' && (
                  <div className="w-1/3 px-1">
                    <FormField
                      control={form.control}
                      name="rhDeathReason"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-md font-bold">
                            Resons of Death
                          </FormLabel>
                          <FormControl>
                            <Input className="resize-none" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          <Card className="w-full">
            <CardHeader>
              <CardTitle>Patient Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-y-3">
                <div className="w-1/3 px-2">
                  <FormField
                    control={form.control}
                    name="rhProviderName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-md font-bold">
                          Provider Name
                        </FormLabel>
                        <FormControl>
                          <Input className="resize-none" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <div className="w-1/3 px-2">
                  <FormField
                    control={form.control}
                    name="rhProviderPosition" // anDeworm1, anDeworm2 int value set
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-md font-bold">
                          Provider Position{' '}
                          <span className="text-destructive"> *</span>
                        </FormLabel>
                        <Select
                          onValueChange={(value) => {
                            form.setValue('rhProviderPosition', +value);
                          }}
                          value={form.getValues('rhProviderPosition') + ''}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="-" />
                          </SelectTrigger>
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
                </div>
                <div className="w-1/3 px-1">
                  <FormField
                    control={form.control}
                    name="rhPlace"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-md font-bold">
                          Provider Place
                          <span className="text-destructive"> *</span>
                        </FormLabel>
                        <Select
                          onValueChange={(value) => {
                            form.setValue('rhPlace', +value);
                          }}
                          value={form.getValues('rhPlace') + ''}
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
              </div>
            </CardContent>
          </Card>

          <Card className="w-full">
            <CardHeader>
              <CardTitle>Disability</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-y-3">
                <div className="w-1/3 px-1">
                  <FormField
                    control={form.control}
                    name="rhDisability"
                    render={({ field }) => (
                      <FormItem className="flex flex-col">
                        <FormLabel className="text-md font-bold">
                          Disablility/Difficulty
                        </FormLabel>
                        <Select
                          onValueChange={(value) => {
                            form.setValue('rhDisability', +value);
                            if (+value != 1) {
                              setOpenDisableForm(false);
                            } else {
                              setOpenDisableForm(true);
                            }
                          }}
                          value={form.getValues('rhDisability') + ''}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="-" />
                          </SelectTrigger>
                          <SelectContent>
                            {yesNoUnknowOptions.map((row: any) => (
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
                    name="rhIdp"
                    render={({ field }) => (
                      <FormItem className="flex flex-col">
                        <FormLabel className="text-md font-bold">
                          IDP
                        </FormLabel>

                        <Select
                          onValueChange={(value) => {
                            form.setValue('rhIdp', +value);
                          }}
                          value={form.getValues('rhIdp') + ''}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="-" />
                          </SelectTrigger>
                          <SelectContent>
                            {yesNoOptions.map((row: any) => (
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
                <Separator></Separator>
                {openDisableFrom && (
                  <div className="w-full flex">
                    <div className="w-1/6 px-1">
                      <FormField
                        control={form.control}
                        name="rhDSee"
                        render={({ field }) => (
                          <FormItem className="flex flex-col">
                            <FormLabel className="text-md font-bold">
                              See
                            </FormLabel>

                            <Select
                              onValueChange={(value) => {
                                form.setValue('rhDSee', +value);
                              }}
                              value={form.getValues('rhDSee') + ''}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="-" />
                              </SelectTrigger>
                              <SelectContent>
                                {disableOptions.map((row: any) => (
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
                    <div className="w-1/6 px-1">
                      <FormField
                        control={form.control}
                        name="rhDHear"
                        render={({ field }) => (
                          <FormItem className="flex flex-col">
                            <FormLabel className="text-md font-bold">
                              hear
                            </FormLabel>
                            <Select
                              onValueChange={(value) => {
                                form.setValue('rhDHear', +value);
                              }}
                              value={form.getValues('rhDHear') + ''}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="-" />
                              </SelectTrigger>
                              <SelectContent>
                                {disableOptions.map((row: any) => (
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
                    <div className="w-1/6 px-1">
                      <FormField
                        control={form.control}
                        name="rhDWalk"
                        render={({ field }) => (
                          <FormItem className="flex flex-col">
                            <FormLabel className="text-md font-bold">
                              Walk
                            </FormLabel>
                            <Select
                              onValueChange={(value) => {
                                form.setValue('rhDWalk', +value);
                              }}
                              value={form.getValues('rhDWalk') + ''}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="-" />
                              </SelectTrigger>
                              <SelectContent>
                                {disableOptions.map((row: any) => (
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
                    <div className="w-1/6 px-1">
                      <FormField
                        control={form.control}
                        name="rhDRembr"
                        render={({ field }) => (
                          <FormItem className="flex flex-col">
                            <FormLabel className="text-md font-bold">
                              Remembering
                            </FormLabel>
                            <Select
                              onValueChange={(value) => {
                                form.setValue('rhDRembr', +value);
                              }}
                              value={form.getValues('rhDRembr') + ''}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="-" />
                              </SelectTrigger>
                              <SelectContent>
                                {disableOptions.map((row: any) => (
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
                    <div className="w-1/6 px-1">
                      <FormField
                        control={form.control}
                        name="rhDWash"
                        render={({ field }) => (
                          <FormItem className="flex flex-col">
                            <FormLabel className="text-md font-bold">
                              Washing
                            </FormLabel>
                            <Select
                              onValueChange={(value) => {
                                form.setValue('rhDWash', +value);
                              }}
                              value={form.getValues('rhDWash') + ''}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="-" />
                              </SelectTrigger>
                              <SelectContent>
                                {disableOptions.map((row: any) => (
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
                    <div className="w-1/6 px-1">
                      <FormField
                        control={form.control}
                        name="rhDCommu"
                        render={({ field }) => (
                          <FormItem className="flex flex-col">
                            <FormLabel className="text-md font-bold">
                              Communication
                            </FormLabel>
                            <Select
                              onValueChange={(value) => {
                                form.setValue('rhDCommu', +value);
                              }}
                              value={form.getValues('rhDCommu') + ''}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="-" />
                              </SelectTrigger>
                              <SelectContent>
                                {disableOptions.map((row: any) => (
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
                )}
              </div>
            </CardContent>
          </Card>

          <div className="w-1/3 px-1">
            <FormField
              control={form.control}
              name="rhRemark"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-md font-bold">Remark</FormLabel>
                  <FormControl>
                    <Input
                      className="resize-none"
                      // type="number"
                      onWheel={(e) => (e.target as HTMLInputElement).blur()}
                      {...field}
                    />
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
