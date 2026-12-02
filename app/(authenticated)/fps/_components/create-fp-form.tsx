'use client';

import * as React from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { type UseFormReturn } from 'react-hook-form';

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

import { Input } from '@/components/ui/input';
import { Combobox } from '@/components/ui/combobox';
import { CreateFpSchema } from '../_lib/validations';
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
import { Fp, Patient } from '@/types';
import { format } from 'date-fns';
import { Calendar } from '@/components/ui/calendar';
import {
  ageUnitOptions,
  ancProviderPositionOptions,
  ancReferPlaceOptions,
  anTempUnitOptions,
  b1UnitOptions,
  dewormOptions,
  disableOptions,
  fpServiceOptions,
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
  referralImplantOptions,
  regMaritalOptions,
  regPlaceOptions,
  removalOptions,
  sexOptions,
  ttOptions,
  typeOfVisit,
  yesNoOptions,
  yesNoUnknowOptions,
} from '@/lib/constants';
import { Separator } from '@/components/ui/separator';
import { MultiSelect } from '@/components/multi-select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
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

interface CreateFpFormProps
  extends Omit<React.ComponentPropsWithRef<'form'>, 'onSubmit'> {
  children: React.ReactNode;
  form: UseFormReturn<CreateFpSchema>;
  onSubmit: (data: CreateFpSchema) => void;
  patientProp: Patient;
  fpServiceProp: any;
}

export function CreateFpForm({
  form,
  onSubmit,
  children,
  patientProp,
  fpServiceProp,
  // editData,
}: CreateFpFormProps) {
  const [openDisableFrom, setOpenDisableForm] = React.useState(false);
  const [openOutcomeForm, setOpenOutcomeForm] = React.useState('');
  const [openLabCard, setOpenLabCard] = React.useState(false);
  const [openOtherReferForm, setOpenOtherReferForm] = React.useState(false);
  const [patient, setPatient] = React.useState<any>(null);
  const [isFindPending, startFindTransition] = React.useTransition();
  const [selectedFpServices, setSelectedFpServices] = React.useState<string[]>(
    []
  );
  const getServiceValue = () => {
    if (form.getValues('fpCslFer') == 1) {
      return 'Fertility';
    } else if (form.getValues('fpCslFp') == 1) {
      return 'FP';
    }

    return '';
  };
  // Watch all the fields to detect if any field is filled
  const fpDepoValue = form.watch('fpDepo');
  const fpCocValue = form.watch('fpCoc');
  const fpPopValue = form.watch('fpPop');
  const fpEcValue = form.watch('fpEc');
  const fpCondomMValue = form.watch('fpCondomM');
  const fpCondomFValue = form.watch('fpCondomF');
  const fpImp3Value = form.watch('fpImp3');
  const fpImp4Value = form.watch('fpImp4');
  const fpImp5Value = form.watch('fpImp5');
  const fpIudCuValue = form.watch('fpIudCu');
  const fpIudMultiValue = form.watch('fpIudMulti');
  // Check if any of the fields are filled
  const isAnyFieldFilled =
    fpDepoValue ||
    fpCocValue ||
    fpPopValue ||
    fpEcValue ||
    fpCondomMValue ||
    fpCondomFValue ||
    fpImp3Value ||
    fpImp4Value ||
    fpImp5Value ||
    fpIudCuValue ||
    fpIudMultiValue;

  // const [project, setPorject] = React.useState('');
  // const [donor, setDonor] = React.useState('');
  React.useEffect(() => {
    //for startup
    if (patientProp) {
      setPatient(patientProp);
    }
    if (fpServiceProp.length) {
      setSelectedFpServices(fpServiceProp);
    }
    let project = getProjectNameFromLocal();
    form.setValue('fpProject', project);
    if (form.getValues('fpLab') === 1) {
      setOpenLabCard(true);
    }
    if (form.getValues('fpDisability') === 1) {
      setOpenDisableForm(true);
    }
    if (form.getValues('fpOutcome') === 3) {
      setOpenOutcomeForm('Referral');
    }
    if (form.getValues('fpOutcome') === 4) {
      setOpenOutcomeForm('Death');
    }
    if (form.getValues('fpRefTo') === 6) {
      setOpenOtherReferForm(true);
    }
  }, []);
  React.useEffect(() => {
    //patient information
    if (patient) {
      form.setValue('fpAge', patient?.regAge);
      form.setValue('fpAgeUnit', patient?.regAgeUnit);
    }
  }, [patient]);
  React.useEffect(() => {
    //set Fp Services set 999 to null
    form.setValue('fpCslFp', null);
    form.setValue('fpCslFer', null);

    if (selectedFpServices.includes('Fertility')) {
      form.setValue('fpCslFer', 1);
    }
    if (selectedFpServices.includes('FP')) {
      form.setValue('fpCslFp', 1);
    }
  }, [selectedFpServices]);

  //fetch clinics
  const {
    data: clinics,
    error: clinicsError,
    isLoading: clinicsIsLoading,
  } = useSWR('/api/clinics', fetcher);
  //fetch villages
  const selectedClinic = form.watch('fpClnId');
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
    if (form.getValues('fpRegId').length != 9) {
      toast.error('invalide Patiend Code.');
      return null;
    }
    //patient find
    startFindTransition(async () => {
      let data = await fetch(`/api/patients/${form.getValues('fpRegId')}/all`);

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
              name="fpRegId"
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
              name="fpLate"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center space-x-2 space-y-0">
                  <FormControl>
                    <input
                      type="checkbox"
                      checked={field.value === 1}
                      onChange={(e) =>
                        form.setValue('fpLate', e.target.checked ? 1 : 0)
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
              name="fpProvidedDate"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel className="text-md font-bold">
                    Provided Date
                  </FormLabel>

                  <FormControl>
                    <Input
                      className="block"
                      {...field}
                      type="date"
                      max={new Date().toISOString().split('T')[0]}
                      value={
                        form.getValues('fpProvidedDate')
                          ? toYYYYMMDDFormat(form.getValues('fpProvidedDate'))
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
              name="fpClnId"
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
                      form.setValue('fpClnId', val);
                      form.setValue('fpVillage', '');
                      form.setValue('fpTsp', '');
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
              name="fpVillage"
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
                      form.setValue('fpVillage', val);
                      if (val === 'OTH-001-VIL-001') {
                        const clinic = (clinics || []).find(
                          (c: any) => c.value === selectedClinic
                        );
                        form.setValue('fpTsp', clinic?.townshipCode || '');
                      } else {
                        const selected = (villages || []).find(
                          (v: any) => v.value === val
                        );
                        form.setValue('fpTsp', selected?.townshipCode || '');
                        form.setValue('fpOtherVillage', '');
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
                  {form.watch('fpVillage') === 'OTH-001-VIL-001' && (
                    <FormField
                      control={form.control}
                      name="fpOtherVillage"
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
                    name="fpP"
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
                    name="fpA"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-md font-bold">
                          Abortion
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
                <div className="w-1/3 px-2">
                  <FormField
                    control={form.control}
                    name="fpNa"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-md font-bold">
                          New Acceptor{' '}
                          <span className="text-destructive"> *</span>
                        </FormLabel>
                        <Select
                          onValueChange={(value) => {
                            form.setValue('fpNa', +value);
                          }}
                          value={form.getValues('fpNa') + ''}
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
              <CardTitle>Examination</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex flex-wrap gap-y-3">
                <div className="w-1/3 px-1">
                  <FormField
                    control={form.control}
                    name="fpWt"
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
                    name="fpHt"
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
                  <div className="grid grid-cols-2 gap-2">
                    <FormField
                      control={form.control}
                      name="fpTemp"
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

                    <FormField
                      control={form.control}
                      name="fpTempUnit"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-md font-bold">
                            Temp Unit
                          </FormLabel>
                          <FormControl>
                            <select
                              className="flex h-10 w-full min-w-0 items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                              value={form.getValues('fpTempUnit') ?? ''}
                              onChange={(e) => {
                                const v = e.target.value;
                                form.setValue(
                                  'fpTempUnit',
                                  v === '' ? ('' as any) : +v
                                );
                              }}
                            >
                              <option value="">-</option>
                              {anTempUnitOptions.map((row: any) => (
                                <option key={row.value} value={row.value}>
                                  {row.label}
                                </option>
                              ))}
                            </select>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>
                <div className="w-1/3 px-1">
                  <FormField
                    control={form.control}
                    name="fpPr"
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
                    name="fpRr"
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
                <div className="w-1/3">
                  <FormField
                    control={form.control}
                    name="fpBp"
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
            name="fpLab"
            render={({ field }) => (
              <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md p-2">
                <FormControl>
                  <Checkbox
                    checked={field.value === 1 ? true : false}
                    onCheckedChange={(checked) => {
                      checked ? setOpenLabCard(true) : setOpenLabCard(false);

                      return checked
                        ? form.setValue('fpLab', 1)
                        : form.setValue('fpLab', 0);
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
              <CardTitle>Supplies</CardTitle>
            </CardHeader>
            <CardContent>
              <h4 className="scroll-m-20 text-xl font-semibold tracking-tight py-2">
                Short Term
              </h4>
              <div className="flex flex-wrap gap-y-3">
                <div className="w-1/6 px-1">
                  <FormField
                    control={form.control}
                    name="fpDepo"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-md font-bold">
                          Depo
                        </FormLabel>
                        <FormControl>
                          <Input
                            className="resize-none"
                            type="number"
                            onWheel={(e) =>
                              (e.target as HTMLInputElement).blur()
                            }
                            // //
                            // disabled={true}
                            disabled={!!(isAnyFieldFilled && !fpDepoValue)} // Coerce to boolean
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
                    name="fpCoc"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-md font-bold">COC</FormLabel>
                        <FormControl>
                          <Input
                            className="resize-none"
                            type="number"
                            onWheel={(e) =>
                              (e.target as HTMLInputElement).blur()
                            }
                            disabled={!!(isAnyFieldFilled && !fpCocValue)} // Coerce to boolean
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
                    name="fpPop"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-md font-bold">POP</FormLabel>
                        <FormControl>
                          <Input
                            className="resize-none"
                            type="number"
                            onWheel={(e) =>
                              (e.target as HTMLInputElement).blur()
                            }
                            disabled={!!(isAnyFieldFilled && !fpPopValue)} // Coerce to boolean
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
                    name="fpEc"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-md font-bold">Ec</FormLabel>
                        <FormControl>
                          <Input
                            className="resize-none"
                            type="number"
                            onWheel={(e) =>
                              (e.target as HTMLInputElement).blur()
                            }
                            disabled={!!(isAnyFieldFilled && !fpEcValue)} // Coerce to boolean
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
                    name="fpCondomM"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-md font-bold">
                          Condom(male)
                        </FormLabel>
                        <FormControl>
                          <Input
                            className="resize-none"
                            type="number"
                            onWheel={(e) =>
                              (e.target as HTMLInputElement).blur()
                            }
                            disabled={!!(isAnyFieldFilled && !fpCondomMValue)} // Coerce to boolean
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
                    name="fpCondomF"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-md font-bold">
                          Condom(female)
                        </FormLabel>
                        <FormControl>
                          <Input
                            className="resize-none"
                            type="number"
                            onWheel={(e) =>
                              (e.target as HTMLInputElement).blur()
                            }
                            disabled={!!(isAnyFieldFilled && !fpCondomFValue)} // Coerce to boolean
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
              <Separator className="my-2" />
              <h4 className="scroll-m-20 text-xl font-semibold tracking-tight py-2">
                Long Term
              </h4>
              <div className="flex flex-wrap gap-y-3">
                <div className="w-1/2">
                  <FormLabel className="text-md font-bold">Implant </FormLabel>
                  <div className="flex">
                    <FormField
                      control={form.control}
                      name="fpImp3"
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md p-2">
                          <FormControl>
                            <Checkbox
                              checked={field.value === 1 ? true : false}
                              disabled={!!isAnyFieldFilled && !fpImp3Value} // Coerce to boolean
                              onCheckedChange={(checked) => {
                                return checked
                                  ? form.setValue('fpImp3', 1)
                                  : form.setValue('fpImp3', 0);
                              }}
                            />
                          </FormControl>
                          <div className="space-y-1 leading-none">
                            <FormLabel className="text-md font-bold">
                              3 Years
                            </FormLabel>
                          </div>
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="fpImp4"
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md p-2">
                          <FormControl>
                            <Checkbox
                              checked={field.value === 1 ? true : false}
                              disabled={!!(isAnyFieldFilled && !fpImp4Value)} // Coerce to boolean
                              onCheckedChange={(checked) => {
                                return checked
                                  ? form.setValue('fpImp4', 1)
                                  : form.setValue('fpImp4', 0);
                              }}
                            />
                          </FormControl>
                          <div className="space-y-1 leading-none">
                            <FormLabel className="text-md font-bold">
                              4 Years
                            </FormLabel>
                          </div>
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="fpImp5"
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md p-2">
                          <FormControl>
                            <Checkbox
                              checked={field.value === 1 ? true : false}
                              disabled={!!(isAnyFieldFilled && !fpImp5Value)} // Coerce to boolean
                              onCheckedChange={(checked) => {
                                return checked
                                  ? form.setValue('fpImp5', 1)
                                  : form.setValue('fpImp5', 0);
                              }}
                            />
                          </FormControl>
                          <div className="space-y-1 leading-none">
                            <FormLabel className="text-md font-bold">
                              5 Years
                            </FormLabel>
                          </div>
                        </FormItem>
                      )}
                    />
                  </div>
                </div>
                <div className="w-1/2">
                  <FormLabel className="text-md font-bold">IUD </FormLabel>
                  <div className="flex">
                    <FormField
                      control={form.control}
                      name="fpIudCu"
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md p-2">
                          <FormControl>
                            <Checkbox
                              checked={field.value === 1 ? true : false}
                              disabled={!!(isAnyFieldFilled && !fpIudCuValue)} // Coerce to boolean
                              onCheckedChange={(checked) => {
                                return checked
                                  ? form.setValue('fpIudCu', 1)
                                  : form.setValue('fpIudCu', 0);
                              }}
                            />
                          </FormControl>
                          <div className="space-y-1 leading-none">
                            <FormLabel className="text-md font-bold">
                              Copper T
                            </FormLabel>
                          </div>
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="fpIudMulti"
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md p-2">
                          <FormControl>
                            <Checkbox
                              checked={field.value === 1 ? true : false}
                              disabled={
                                !!(isAnyFieldFilled && !fpIudMultiValue)
                              } // Coerce to boolean
                              onCheckedChange={(checked) => {
                                return checked
                                  ? form.setValue('fpIudMulti', 1)
                                  : form.setValue('fpIudMulti', 0);
                              }}
                            />
                          </FormControl>
                          <div className="space-y-1 leading-none">
                            <FormLabel className="text-md font-bold">
                              Multi Load
                            </FormLabel>
                          </div>
                        </FormItem>
                      )}
                    />
                  </div>
                </div>
              </div>
              <Separator className="my-2"></Separator>
              <h4 className="scroll-m-20 text-xl font-semibold tracking-tight py-2">
                Backup Supplies
              </h4>
              <div className="flex flex-wrap gap-y-3">
                <div className="w-1/3 px-2">
                  <FormField
                    control={form.control}
                    name="fpCondomMbk"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-md font-bold">
                          Condom (male)
                        </FormLabel>
                        <FormControl>
                          <Input
                            className="resize-none"
                            type="number"
                            onWheel={(e) =>
                              (e.target as HTMLInputElement).blur()
                            }
                            max={999}
                            {...field}
                            value={field.value ?? ''}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <div className="w-1/3 px-2">
                  <FormField
                    control={form.control}
                    name="fpCondomFbk"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-md font-bold">
                          Condom (female)
                        </FormLabel>
                        <FormControl>
                          <Input
                            className="resize-none"
                            type="number"
                            onWheel={(e) =>
                              (e.target as HTMLInputElement).blur()
                            }
                            max={999}
                            {...field}
                            value={field.value ?? ''}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <div className="w-1/3 px-2">
                  <FormField
                    control={form.control}
                    name="fpEcBk"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-md font-bold">
                          EC Pill
                        </FormLabel>
                        <FormControl>
                          <Input
                            className="resize-none"
                            type="number"
                            onWheel={(e) =>
                              (e.target as HTMLInputElement).blur()
                            }
                            max={999}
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
              <Separator className="my-2"></Separator>
              <h4 className="scroll-m-20 text-xl font-semibold tracking-tight py-2">
                Referral For Longterm
              </h4>
              <div className="flex flex-wrap gap-y-3">
                <div className="w-1/2">
                  <FormLabel className="text-md font-bold">
                    Referral Implant
                  </FormLabel>
                  <div className="flex">
                    <FormField
                      control={form.control}
                      name="fpRefImp"
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md p-2">
                          <FormControl>
                            <Checkbox
                              checked={field.value === 1 ? true : false}
                              onCheckedChange={(checked) => {
                                return checked
                                  ? form.setValue('fpRefImp', 1)
                                  : form.setValue('fpRefImp', 0);
                              }}
                            />
                          </FormControl>
                          <div className="space-y-1 leading-none">
                            <FormLabel className="text-md font-bold">
                              IMP
                            </FormLabel>
                          </div>
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="fpRefIud"
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md p-2">
                          <FormControl>
                            <Checkbox
                              checked={field.value === 1 ? true : false}
                              onCheckedChange={(checked) => {
                                return checked
                                  ? form.setValue('fpRefIud', 1)
                                  : form.setValue('fpRefIud', 0);
                              }}
                            />
                          </FormControl>
                          <div className="space-y-1 leading-none">
                            <FormLabel className="text-md font-bold">
                              IUD
                            </FormLabel>
                          </div>
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="fpRefVt"
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md p-2">
                          <FormControl>
                            <Checkbox
                              checked={field.value === 1 ? true : false}
                              onCheckedChange={(checked) => {
                                return checked
                                  ? form.setValue('fpRefVt', 1)
                                  : form.setValue('fpRefVt', 0);
                              }}
                            />
                          </FormControl>
                          <div className="space-y-1 leading-none">
                            <FormLabel className="text-md font-bold">
                              Vasectomy
                            </FormLabel>
                          </div>
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="fpRefTl"
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md p-2">
                          <FormControl>
                            <Checkbox
                              checked={field.value === 1 ? true : false}
                              onCheckedChange={(checked) => {
                                return checked
                                  ? form.setValue('fpRefTl', 1)
                                  : form.setValue('fpRefTl', 0);
                              }}
                            />
                          </FormControl>
                          <div className="space-y-1 leading-none">
                            <FormLabel className="text-md font-bold">
                              Tubal Ligation(TL)
                            </FormLabel>
                          </div>
                        </FormItem>
                      )}
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="w-full">
            <CardHeader>
              <CardTitle>Removal - Counselling</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-y-3">
                <div className="w-1/3 px-1">
                  <FormField
                    control={form.control}
                    name="fpRemoval"
                    render={({ field }) => (
                      <FormItem className="flex flex-col">
                        <FormLabel className="text-md font-bold">
                          Removal
                        </FormLabel>
                        <Select
                          onValueChange={(value) => {
                            form.setValue('fpRemoval', +value);
                          }}
                          value={form.getValues('fpRemoval') + ''}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="-" />
                          </SelectTrigger>
                          <SelectContent>
                            {removalOptions.map((row: any) => (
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
                <div className="w-2/3 space-y-2">
                  <FormLabel className="text-md font-bold">
                    FP Services
                  </FormLabel>
                  <div className="flex">
                    <FormField
                      control={form.control}
                      name="fpCslFp"
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md p-2">
                          <FormControl>
                            <Checkbox
                              checked={field.value === 1 ? true : false}
                              onCheckedChange={(checked) => {
                                return checked
                                  ? form.setValue('fpCslFp', 1)
                                  : form.setValue('fpCslFp', 0);
                              }}
                            />
                          </FormControl>
                          <div className="space-y-1 leading-none">
                            <FormLabel className="text-md font-bold">
                              FP
                            </FormLabel>
                          </div>
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="fpCslFer"
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md p-2">
                          <FormControl>
                            <Checkbox
                              checked={field.value === 1 ? true : false}
                              onCheckedChange={(checked) => {
                                return checked
                                  ? form.setValue('fpCslFer', 1)
                                  : form.setValue('fpCslFer', 0);
                              }}
                            />
                          </FormControl>
                          <div className="space-y-1 leading-none">
                            <FormLabel className="text-md font-bold">
                              Fertility
                            </FormLabel>
                          </div>
                        </FormItem>
                      )}
                    />
                  </div>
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
                    name="fpOutcome" // anDeworm1, anDeworm2 int value set
                    render={({ field }) => (
                      <FormItem className="flex flex-col">
                        <FormLabel className="text-md font-bold">
                          Patient Outcome{' '}
                          <span className="text-destructive"> *</span>
                        </FormLabel>
                        <Select
                          onValueChange={(value) => {
                            form.setValue('fpOutcome', +value);
                            const selected = patientOutcomeOptions.find(
                              (o) => o.value === value
                            );
                            setOpenOutcomeForm(selected ? selected.label : '');
                          }}
                          value={form.getValues('fpOutcome') + ''}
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
                        name="fpRefTo"
                        render={({ field }) => (
                          <FormItem className="flex flex-col">
                            <FormLabel className="text-md font-bold">
                              Provided Refer Place
                            </FormLabel>
                            <Select
                              onValueChange={(value) => {
                                form.setValue('fpRefTo', +value);
                                const selected = ancReferPlaceOptions.find(
                                  (o) => o.value === value
                                );
                                if (selected?.label === 'Others') {
                                  setOpenOtherReferForm(true);
                                } else {
                                  setOpenOtherReferForm(false);
                                }
                              }}
                              value={form.getValues('fpRefTo') + ''}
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
                        name="fpRefReason"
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
                          name="fpRefToOther"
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
                      name="fpDeathReason"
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
                    name="fpProviderName"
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
                    name="fpProviderPosition" // anDeworm1, anDeworm2 int value set
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-md font-bold">
                          Provider Position{' '}
                          <span className="text-destructive"> *</span>
                        </FormLabel>
                        <Select
                          onValueChange={(value) => {
                            form.setValue('fpProviderPosition', +value);
                          }}
                          value={form.getValues('fpProviderPosition') + ''}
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
                    name="fpPlace"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-md font-bold">
                          Provider Place
                          <span className="text-destructive"> *</span>
                        </FormLabel>
                        <Select
                          onValueChange={(value) => {
                            form.setValue('fpPlace', +value);
                          }}
                          value={form.getValues('fpPlace') + ''}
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
                    name="fpDisability"
                    render={({ field }) => (
                      <FormItem className="flex flex-col">
                        <FormLabel className="text-md font-bold">
                          Disablility/Difficulty
                        </FormLabel>
                        <Select
                          onValueChange={(value) => {
                            form.setValue('fpDisability', +value);
                            if (+value != 1) {
                              setOpenDisableForm(false);
                            } else {
                              setOpenDisableForm(true);
                            }
                          }}
                          value={form.getValues('fpDisability') + ''}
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
                    name="fpIdp"
                    render={({ field }) => (
                      <FormItem className="flex flex-col">
                        <FormLabel className="text-md font-bold">
                          IDP
                        </FormLabel>

                        <Select
                          onValueChange={(value) => {
                            form.setValue('fpIdp', +value);
                          }}
                          value={form.getValues('fpIdp') + ''}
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
                        name="fpDSee"
                        render={({ field }) => (
                          <FormItem className="flex flex-col">
                            <FormLabel className="text-md font-bold">
                              See
                            </FormLabel>

                            <Select
                              onValueChange={(value) => {
                                form.setValue('fpDSee', +value);
                              }}
                              value={form.getValues('fpDSee') + ''}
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
                        name="fpDHear"
                        render={({ field }) => (
                          <FormItem className="flex flex-col">
                            <FormLabel className="text-md font-bold">
                              hear
                            </FormLabel>
                            <Select
                              onValueChange={(value) => {
                                form.setValue('fpDHear', +value);
                              }}
                              value={form.getValues('fpDHear') + ''}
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
                        name="fpDWalk"
                        render={({ field }) => (
                          <FormItem className="flex flex-col">
                            <FormLabel className="text-md font-bold">
                              Walk
                            </FormLabel>
                            <Select
                              onValueChange={(value) => {
                                form.setValue('fpDWalk', +value);
                              }}
                              value={form.getValues('fpDWalk') + ''}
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
                        name="fpDRembr"
                        render={({ field }) => (
                          <FormItem className="flex flex-col">
                            <FormLabel className="text-md font-bold">
                              Remembering
                            </FormLabel>
                            <Select
                              onValueChange={(value) => {
                                form.setValue('fpDRembr', +value);
                              }}
                              value={form.getValues('fpDRembr') + ''}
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
                        name="fpDWash"
                        render={({ field }) => (
                          <FormItem className="flex flex-col">
                            <FormLabel className="text-md font-bold">
                              Washing
                            </FormLabel>
                            <Select
                              onValueChange={(value) => {
                                form.setValue('fpDWash', +value);
                              }}
                              value={form.getValues('fpDWash') + ''}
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
                        name="fpDCommu"
                        render={({ field }) => (
                          <FormItem className="flex flex-col">
                            <FormLabel className="text-md font-bold">
                              Communication
                            </FormLabel>
                            <Select
                              onValueChange={(value) => {
                                form.setValue('fpDCommu', +value);
                              }}
                              value={form.getValues('fpDCommu') + ''}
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
              name="fpRemark"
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
