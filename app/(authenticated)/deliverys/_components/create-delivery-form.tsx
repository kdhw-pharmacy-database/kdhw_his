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

import { Input } from '@/components/ui/input';
import { Combobox } from '@/components/ui/combobox';
import { CreateDeliverySchema } from '../_lib/validations';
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
  isAgeTenYearsOrMore,
  toYYYYMMDDFormat,
} from '@/lib/utils';
import {
  CalendarIcon,
  Check,
  CheckCheckIcon,
  ChevronsUpDown,
  Loader,
  PlusCircleIcon,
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
import { Delivery, Patient } from '@/types';
import { format } from 'date-fns';
import { Calendar } from '@/components/ui/calendar';
import {
  ageUnitOptions,
  ancProviderPositionOptions,
  ancReferPlaceOptions,
  anTempUnitOptions,
  b1UnitOptions,
  deliOutcomeOptions,
  dewormOptions,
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
  regMaritalOptions,
  regPlaceOptions,
  resuscitationOptions,
  sexOptions,
  ttOptions,
  typeOfDeliveryOptions,
  typeOfVisit,
  yesNoOptions,
  yesNoUnknowOptions,
} from '@/lib/constants';
import { Separator } from '@/components/ui/separator';
import { MultiSelect } from '@/components/multi-select';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { toast } from 'sonner';
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Checkbox } from '@/components/ui/checkbox';
import { PopoverClose } from '@radix-ui/react-popover';

const fetcher = (...args: [RequestInfo, RequestInit?]): Promise<any> =>
  fetch(...args).then((res) => res.json());

interface CreateDeliveryFormProps
  extends Omit<React.ComponentPropsWithRef<'form'>, 'onSubmit'> {
  children: React.ReactNode;
  form: UseFormReturn<CreateDeliverySchema>;
  onSubmit: (data: CreateDeliverySchema) => void;
  patientProp: Patient;
  resuProp: any;
}

export function CreateDeliveryForm({
  form,
  onSubmit,
  children,
  patientProp,
  resuProp,
  // editData,
}: CreateDeliveryFormProps) {
  const [openLabCard, setOpenLabCard] = React.useState(false);
  const [openDisableFrom, setOpenDisableForm] = React.useState(false);
  const [openOutcomeForm, setOpenOutcomeForm] = React.useState('');
  const [openBabyOutcomeForm, setOpenBabyOutcomeForm] = React.useState('');
  const [openOtherReferForm, setOpenOtherReferForm] = React.useState(false);
  const [open2ndBaby, setOpen2ndBaby] = React.useState(false);
  const [open3rdBaby, setOpen3rdBaby] = React.useState(false);
  const [patient, setPatient] = React.useState<any>(null);
  const [isFindPending, startFindTransition] = React.useTransition();
  const [selectedResuscitation, setSelectedResuscitation] = React.useState<
    string[]
  >([]);
  // const [project, setPorject] = React.useState('');
  // const [donor, setDonor] = React.useState('');
  React.useEffect(() => {
    //for startup
    let project = getProjectNameFromLocal();

    form.setValue('deliProject', project);
    if (resuProp.length) {
      setSelectedResuscitation(resuProp);
    }
    if (patientProp) {
      setPatient(patientProp);
    }
    if (form.getValues('deliDisability') === 1) {
      setOpenDisableForm(true);
    }
    if (form.getValues('deliLab') === 1) {
      setOpenLabCard(true);
    }
    if (form.getValues('deliBOutcome') === 3) {
      setOpenBabyOutcomeForm('Referral');
    }
    if (form.getValues('deliBOutcome') === 4) {
      setOpenBabyOutcomeForm('Death');
    }

    if (form.getValues('deliMOutcome') === 3) {
      setOpenOutcomeForm('Referral');
    }
    if (form.getValues('deliMOutcome') === 4) {
      setOpenOutcomeForm('Death');
    }
    if (form.getValues('deliMRefTo') === 6) {
      setOpenOtherReferForm(true);
    }
  }, []);
  React.useEffect(() => {
    //patient information
    if (patient) {
      form.setValue('deliAge', patient?.regAge);
      form.setValue('deliAgeUnit', patient?.regAgeUnit);
    }

    form.setValue('deliResTowel', 999);
    form.setValue('deliResMask', 999);
    form.setValue('deliResSuction', 999);
    form.setValue('deliResCompression', 999);
    form.setValue('deliResStimulation', 999);
    if (selectedResuscitation.includes('Drying with towel')) {
      form.setValue('deliResTowel', 1);
    }
    if (selectedResuscitation.includes('Suction')) {
      form.setValue('deliResSuction', 1);
    }
    if (selectedResuscitation.includes('Stimulation')) {
      form.setValue('deliResStimulation', 1);
    }
    if (selectedResuscitation.includes('Bag and Mask')) {
      form.setValue('deliResMask', 1);
    }
    if (selectedResuscitation.includes('Chest Compression')) {
      form.setValue('deliResCompression', 1);
    }
  }, [selectedResuscitation, patient]);
  React.useEffect(() => {
    if (form.formState.isSubmitSuccessful) {
      setSelectedResuscitation([]);
      setPatient(null);
    }
  }, [form.formState.isSubmitSuccessful]);
  //fetch clinics
  const {
    data: clinics,
    error: clinicsError,
    isLoading: clinicsIsLoading,
  } = useSWR('/api/clinics', fetcher);
  //fetch villages
  const selectedClinic = form.watch('deliClnId');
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
    if (form.getValues('deliRegId').length != 9) {
      toast.error('invalide Patiend Code.');
      return null;
    }
    //patient find
    startFindTransition(async () => {
      let data = await fetch('/api/patients/' + form.getValues('deliRegId'));

      let patientData = await data.json();
      if (!patientData.patient) {
        toast.error('There is no Patient.');
        setPatient(null);
      } else {
        const age = calculateAge({
          regDate: patientData?.patient.regDate,
          regAge: patientData?.patient.regAge,
          regAgeUnit: patientData?.patient.regAgeUnit,
          withUnit: true,
        });

        if (isAgeTenYearsOrMore(age)) {
          setPatient(patientData.patient);
        } else {
          toast.error('Patient is younger than 12 years.');
          setPatient(null);
        }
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
              name="deliRegId"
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
            name="deliLate"
            render={({ field }) => (
              <FormItem className="flex flex-row items-center space-x-2 space-y-0">
                <FormControl>
                  <input
                    type="checkbox"
                    checked={field.value === 1}
                    onChange={(e) =>
                      form.setValue('deliLate', e.target.checked ? 1 : 0)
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
              name="deliProvidedDate"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel className="text-md font-bold">
                    Provided Date
                    <span className="text-destructive"> *</span>
                  </FormLabel>
                  <FormControl>
                    <Input
                      className="block"
                      {...field}
                      type="date"
                      max={new Date().toISOString().split('T')[0]}
                      value={
                        form.getValues('deliProvidedDate')
                          ? toYYYYMMDDFormat(form.getValues('deliProvidedDate'))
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
              name="deliClnId"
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
                      form.setValue('deliClnId', val);
                      form.setValue('deliVillage', '');
                      form.setValue('deliTsp', '');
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
              name="deliVillage"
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
                      form.setValue('deliVillage', val);
                      if (val === 'OTH-001-VIL-001') {
                        const clinic = (clinics || []).find(
                          (c: any) => c.value === selectedClinic
                        );
                        form.setValue('deliTsp', clinic?.townshipCode || '');
                      } else {
                        const selected = (villages || []).find(
                          (v: any) => v.value === val
                        );
                        form.setValue('deliTsp', selected?.townshipCode || '');
                        form.setValue('deliOtherVillage', '');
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
                  {form.watch('deliVillage') === 'OTH-001-VIL-001' && (
                    <FormField
                      control={form.control}
                      name="deliOtherVillage"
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
          <div className="w-1/3 px-1">
            <FormField
              control={form.control}
              name="deliAnSelfRep"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-md font-bold">
                    AN Visit(self report){' '}
                  </FormLabel>
                  <FormControl>
                    <Input
                      className="resize-none"
                      type="number"
                      onWheel={(e) => (e.target as HTMLInputElement).blur()}
                      {...field}
                      value={field.value ?? ''}
                    />
                  </FormControl>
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
                    name="deliG"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-md font-bold">
                          Gravida <span className="text-destructive"> *</span>
                        </FormLabel>
                        <FormControl>
                          <Input
                            className="resize-none"
                            type="number"
                            onWheel={(e) =>
                              (e.target as HTMLInputElement).blur()
                            }
                            {...field}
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
                    name="deliP"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-md font-bold">
                          Parity <span className="text-destructive"> *</span>
                        </FormLabel>
                        <FormControl>
                          <Input
                            className="resize-none"
                            type="number"
                            onWheel={(e) =>
                              (e.target as HTMLInputElement).blur()
                            }
                            {...field}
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
                    name="deliA"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-md font-bold">
                          Abortion <span className="text-destructive"> *</span>
                        </FormLabel>
                        <FormControl>
                          <Input
                            className="resize-none"
                            type="number"
                            onWheel={(e) =>
                              (e.target as HTMLInputElement).blur()
                            }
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

          <Card className="w-full">
            <CardHeader>
              <CardTitle>Delivery Record</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-y-3">
                <div className="w-1/3 px-1">
                  <FormField
                    control={form.control}
                    name="deliPlace"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-md font-bold">
                          Provider Place
                          <span className="text-destructive"> *</span>
                        </FormLabel>
                        <Select
                          onValueChange={(value) => {
                            form.setValue('deliPlace', +value);
                          }}
                          value={form.getValues('deliPlace') + ''}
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
                    name="deliDeliType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-md font-bold">
                          Type of Delivery
                          <span className="text-destructive"> *</span>
                        </FormLabel>

                        <Select
                          onValueChange={(value) => {
                            form.setValue('deliDeliType', +value);
                          }}
                          value={form.getValues('deliDeliType') + ''}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="-" />
                          </SelectTrigger>
                          <SelectContent>
                            {typeOfDeliveryOptions.map((row: any) => (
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
          <FormField
            control={form.control}
            name="deliLab"
            render={({ field }) => (
              <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md p-2">
                <FormControl>
                  <Checkbox
                    checked={field.value === 1 ? true : false}
                    onCheckedChange={(checked) => {
                      checked ? setOpenLabCard(true) : setOpenLabCard(false);

                      return checked
                        ? form.setValue('deliLab', 1)
                        : form.setValue('deliLab', 0);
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
          <Card className="w-full">
            <CardHeader>
              <CardTitle>Baby Outcome and Procedure</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-y-3">
                <div className="w-1/3 px-1">
                  <FormField
                    control={form.control}
                    name="deliBDeliOutcome"
                    render={({ field }) => (
                      <FormItem className="flex flex-col">
                        <FormLabel className="text-md font-bold">
                          Type of Baby Outcome
                        </FormLabel>

                        <Select
                          onValueChange={(value) => {
                            form.setValue('deliBDeliOutcome', +value);
                          }}
                          value={form.getValues('deliBDeliOutcome') + ''}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="-" />
                          </SelectTrigger>
                          <SelectContent>
                            {deliOutcomeOptions.map((row: any) => (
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
                <div className="w-2/3  space-y-2">
                  <FormLabel className="text-md font-bold">
                    Resuscitation
                  </FormLabel>
                  <MultiSelect
                    options={resuscitationOptions}
                    onValueChange={setSelectedResuscitation}
                    defaultValue={selectedResuscitation}
                    variant="inverted"
                    // animation={1}
                    maxCount={3}
                  />
                </div>
                <div className="flex flex-wrap gap-y-3 w-full">
                  <div className="w-1/3 px-2">
                    <FormField
                      control={form.control}
                      name="deliBOutcome" // anDeworm1, anDeworm2 int value set
                      render={({ field }) => (
                        <FormItem className="flex flex-col">
                          <FormLabel className="text-md font-bold">
                            Patient Outcome{' '}
                            <span className="text-destructive"> *</span>
                          </FormLabel>
                          <Select
                            onValueChange={(value) => {
                              form.setValue('deliBOutcome', +value);
                              const selected = patientOutcomeOptions.find(
                                (o) => o.value === value
                              );
                              setOpenBabyOutcomeForm(
                                selected ? selected.label : ''
                              );
                            }}
                            value={form.getValues('deliBOutcome') + ''}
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

                  {openBabyOutcomeForm === 'Referral' && (
                    <>
                      <div className="w-1/3 px-2">
                        <FormField
                          control={form.control}
                          name="deliMRefTo"
                          render={({ field }) => (
                            <FormItem className="flex flex-col">
                              <FormLabel className="text-md font-bold">
                                Provided Refer Place
                              </FormLabel>
                              <Select
                                onValueChange={(value) => {
                                  form.setValue('deliMRefTo', +value);
                                  const selected = ancReferPlaceOptions.find(
                                    (o) => o.value === value
                                  );
                                  if (selected?.label === 'Others') {
                                    setOpenOtherReferForm(true);
                                  } else {
                                    setOpenOtherReferForm(false);
                                  }
                                }}
                                value={form.getValues('deliMRefTo') + ''}
                              >
                                <SelectTrigger>
                                  <SelectValue placeholder="-" />
                                </SelectTrigger>
                                <SelectContent>
                                  {ancReferPlaceOptions.map((row: any) => (
                                    <SelectItem
                                      key={row.value}
                                      value={row.value}
                                    >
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
                          name="deliBRefReason"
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
                    </>
                  )}

                  {openOutcomeForm === 'Death' && (
                    <div className="w-1/3 px-1">
                      <FormField
                        control={form.control}
                        name="deliBDeathReason"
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
              </div>
            </CardContent>
          </Card>

          <Card className="w-full">
            <CardHeader>
              <CardTitle>Baby-1 Record</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-y-3">
                <div className="w-1/3 px-2">
                  <FormField
                    control={form.control}
                    name="deliBWT1"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-md font-bold">
                          Birth Weight-1(kg)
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
                    name="deliBSex1"
                    render={({ field }) => (
                      <FormItem className="flex flex-col">
                        <FormLabel className="text-md font-bold">
                          Baby Sex-1
                        </FormLabel>

                        <Select
                          onValueChange={(value) => {
                            form.setValue('deliBSex1', +value);
                          }}
                          value={form.getValues('deliBSex1') + ''}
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
                <div className="w-1/3 px-2">
                  <FormField
                    control={form.control}
                    name="deliBBF1"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-md font-bold">
                          Breast Feeding(in 30min)
                        </FormLabel>

                        <Select
                          onValueChange={(value) => {
                            form.setValue('deliBBF1', +value);
                          }}
                          value={form.getValues('deliBBF1') + ''}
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
            <CardFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setOpen2ndBaby(true)}
                className="flex items-center"
              >
                <PlusCircleIcon className="mr-2 h-4 w-4" />
                Add Twin
              </Button>
            </CardFooter>
          </Card>

          {open2ndBaby && (
            <Card className="w-full">
              <CardHeader>
                <CardTitle>Baby-2 Record</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-y-3">
                  <div className="w-1/3 px-2">
                    <FormField
                      control={form.control}
                      name="deliBWT2"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-md font-bold">
                            Birth Weight-2(kg)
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
                      name="deliBSex2"
                      render={({ field }) => (
                        <FormItem className="flex flex-col">
                          <FormLabel className="text-md font-bold">
                            Baby Sex-2
                          </FormLabel>

                          <Select
                            onValueChange={(value) => {
                              form.setValue('deliBSex2', +value);
                            }}
                            value={form.getValues('deliBSex2') + ''}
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
                  <div className="w-1/3 px-2">
                    <FormField
                      control={form.control}
                      name="deliBBF2"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-md font-bold">
                            Breast Feeding(in 30min)
                          </FormLabel>
                          <Select
                            onValueChange={(value) => {
                              form.setValue('deliBBF2', +value);
                            }}
                            value={form.getValues('deliBBF2') + ''}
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
              <CardFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setOpen3rdBaby(true)}
                  className="flex items-center"
                >
                  <PlusCircleIcon className="mr-2 h-4 w-4" />
                  Add Twin
                </Button>
              </CardFooter>
            </Card>
          )}
          {open3rdBaby && (
            <Card className="w-full">
              <CardHeader>
                <CardTitle>Baby-3 Record</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-y-3">
                  <div className="w-1/3 px-2">
                    <FormField
                      control={form.control}
                      name="deliBWT3"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-md font-bold">
                            Birth Weight-3(kg)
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
                      name="deliBSex3"
                      render={({ field }) => (
                        <FormItem className="flex flex-col">
                          <FormLabel className="text-md font-bold">
                            Baby Sex-3
                          </FormLabel>

                          <Select
                            onValueChange={(value) => {
                              form.setValue('deliBSex3', +value);
                            }}
                            value={form.getValues('deliBSex3') + ''}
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
                  <div className="w-1/3 px-2">
                    <FormField
                      control={form.control}
                      name="deliBBF3"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-md font-bold">
                            Breast Feeding(in 30min)
                          </FormLabel>
                          <Select
                            onValueChange={(value) => {
                              form.setValue('deliBBF3', +value);
                            }}
                            value={form.getValues('deliBBF3') + ''}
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
          )}
          <Card className="w-full">
            <CardHeader>
              <CardTitle>Maternal Complication-Procedure-Treatment</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-y-3">
                <div className="w-1/3 px-2">
                  <FormField
                    control={form.control}
                    name="deliMComplication"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-md font-bold">
                          Maternal Complication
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
                    name="deliMProcedure"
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
                <div className="w-1/3 px-2">
                  <FormField
                    control={form.control}
                    name="deliMTx"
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
              </div>
            </CardContent>
          </Card>
          <Card className="w-full">
            <CardHeader>
              <CardTitle>Maternal Outcome</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-y-3">
                <div className="w-1/3 px-2">
                  <FormField
                    control={form.control}
                    name="deliMOutcome" // anDeworm1, anDeworm2 int value set
                    render={({ field }) => (
                      <FormItem className="flex flex-col">
                        <FormLabel className="text-md font-bold">
                          Patient Outcome{' '}
                          <span className="text-destructive"> *</span>
                        </FormLabel>

                        <Select
                          onValueChange={(value) => {
                            form.setValue('deliMOutcome', +value);
                            const selected = patientOutcomeOptions.find(
                              (o) => o.value === value
                            );
                            setOpenOutcomeForm(selected ? selected.label : '');
                          }}
                          value={form.getValues('deliMOutcome') + ''}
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
                        name="deliBRefTo"
                        render={({ field }) => (
                          <FormItem className="flex flex-col">
                            <FormLabel className="text-md font-bold">
                              Provided Refer Place
                            </FormLabel>
                            <Select
                              onValueChange={(value) => {
                                form.setValue('deliBRefTo', +value);
                                const selected = ancReferPlaceOptions.find(
                                  (o) => o.value === value
                                );
                                if (selected?.label === 'Others') {
                                  setOpenOtherReferForm(true);
                                } else {
                                  setOpenOtherReferForm(false);
                                }
                              }}
                              value={form.getValues('deliBRefTo') + ''}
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
                        name="deliMRefReason"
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
                  </>
                )}

                {openOutcomeForm === 'Death' && (
                  <div className="w-1/3 px-1">
                    <FormField
                      control={form.control}
                      name="deliMDeathReason"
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
              <CardTitle>Provider Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-y-3">
                <div className="w-1/2 px-2">
                  <FormField
                    control={form.control}
                    name="deliProviderPosition" // anDeworm1, anDeworm2 int value set
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-md font-bold">
                          Provider Position{' '}
                          <span className="text-destructive"> *</span>
                        </FormLabel>
                        <Select
                          onValueChange={(value) => {
                            form.setValue('deliProviderPosition', +value);
                          }}
                          value={form.getValues('deliProviderPosition') + ''}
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
                <div className="w-1/2 px-2">
                  <FormField
                    control={form.control}
                    name="deliProviderName"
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
                    name="deliDisability"
                    render={({ field }) => (
                      <FormItem className="flex flex-col">
                        <FormLabel className="text-md font-bold">
                          Disablility/Difficulty
                        </FormLabel>
                        <Select
                          onValueChange={(value) => {
                            form.setValue('deliDisability', +value);
                            if (+value != 1) {
                              setOpenDisableForm(false);
                            } else {
                              setOpenDisableForm(true);
                            }
                          }}
                          value={form.getValues('deliDisability') + ''}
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
                    name="deliIDP"
                    render={({ field }) => (
                      <FormItem className="flex flex-col">
                        <FormLabel className="text-md font-bold">
                          IDP
                        </FormLabel>

                        <Select
                          onValueChange={(value) => {
                            form.setValue('deliIDP', +value);
                          }}
                          value={form.getValues('deliIDP') + ''}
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
                        name="deliDSee"
                        render={({ field }) => (
                          <FormItem className="flex flex-col">
                            <FormLabel className="text-md font-bold">
                              See
                            </FormLabel>

                            <Select
                              onValueChange={(value) => {
                                form.setValue('deliDSee', +value);
                              }}
                              value={form.getValues('deliDSee') + ''}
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
                        name="deliDHear"
                        render={({ field }) => (
                          <FormItem className="flex flex-col">
                            <FormLabel className="text-md font-bold">
                              hear
                            </FormLabel>
                            <Select
                              onValueChange={(value) => {
                                form.setValue('deliDHear', +value);
                              }}
                              value={form.getValues('deliDHear') + ''}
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
                        name="deliDWalk"
                        render={({ field }) => (
                          <FormItem className="flex flex-col">
                            <FormLabel className="text-md font-bold">
                              Walk
                            </FormLabel>
                            <Select
                              onValueChange={(value) => {
                                form.setValue('deliDWalk', +value);
                              }}
                              value={form.getValues('deliDWalk') + ''}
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
                        name="deliDRembr"
                        render={({ field }) => (
                          <FormItem className="flex flex-col">
                            <FormLabel className="text-md font-bold">
                              Remembering
                            </FormLabel>
                            <Select
                              onValueChange={(value) => {
                                form.setValue('deliDRembr', +value);
                              }}
                              value={form.getValues('deliDRembr') + ''}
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
                        name="deliDWash"
                        render={({ field }) => (
                          <FormItem className="flex flex-col">
                            <FormLabel className="text-md font-bold">
                              Washing
                            </FormLabel>
                            <Select
                              onValueChange={(value) => {
                                form.setValue('deliDWash', +value);
                              }}
                              value={form.getValues('deliDWash') + ''}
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
                        name="deliDCommu"
                        render={({ field }) => (
                          <FormItem className="flex flex-col">
                            <FormLabel className="text-md font-bold">
                              Communication
                            </FormLabel>
                            <Select
                              onValueChange={(value) => {
                                form.setValue('deliDCommu', +value);
                              }}
                              value={form.getValues('deliDCommu') + ''}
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
              name="deliRemark"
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
