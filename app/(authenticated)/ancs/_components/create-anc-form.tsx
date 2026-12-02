'use client';

import * as React from 'react';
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Combobox } from '@/components/ui/combobox';
import { CreateAncSchema } from '../_lib/validations';
import useSWR from 'swr';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import {
  calculateAge,
  calculateBMI,
  cn,
  formatedLocalDate,
  getDateOnyYMDFormat,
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
import { Anc, Patient } from '@/types';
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
  sexOptions,
  ttOptions,
  typeOfVisit,
  yesNoOptions,
  yesNoUnknowOptions,
} from '@/lib/constants';
import { Separator } from '@/components/ui/separator';
import { ComboboxMulti } from '@/components/ui/combobox-multi';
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

interface CreateAncFormProps
  extends Omit<React.ComponentPropsWithRef<'form'>, 'onSubmit'> {
  children: React.ReactNode;
  form: UseFormReturn<CreateAncSchema>;
  onSubmit: (data: CreateAncSchema) => void;
  patientProp: Patient;
  eduProp: any;
}

export function CreateAncForm({
  form,
  onSubmit,
  children,
  patientProp,
  eduProp,
  // editData,
}: CreateAncFormProps) {
  const [openDisableFrom, setOpenDisableForm] = React.useState(false);
  const [openOutcomeForm, setOpenOutcomeForm] = React.useState('');
  const [openOtherReferForm, setOpenOtherReferForm] = React.useState(false);
  const [openLabCard, setOpenLabCard] = React.useState(false);
  const [patient, setPatient] = React.useState<any>(null);
  const [isFindPending, startFindTransition] = React.useTransition();
  const [selectedEducations, setSelectedEducations] = React.useState<string[]>(
    []
  );
  let project = '';
  // const [project, setPorject] = React.useState('');
  // const [donor, setDonor] = React.useState('');
  React.useEffect(() => {
    //for startup
    project = getProjectNameFromLocal();
    // donor = getDonorNameFromLocal();
    form.setValue('anProject', project);
    if (eduProp.length) {
      setSelectedEducations(eduProp);
    }
    if (patientProp) {
      setPatient(patientProp);
    }
    if (form.getValues('anDisability') === 1) {
      setOpenDisableForm(true);
    }
    if (form.getValues('anLab') === 1) {
      setOpenLabCard(true);
    }

    //anRefTo
  }, [eduProp, patientProp]);

  React.useEffect(() => {
    //set health education for default 999 to null
    form.setValue('anHe1', null);
    form.setValue('anHe2', null);
    form.setValue('anHe3', null);
    form.setValue('anHe4', null);
    form.setValue('anHe5', null);
    form.setValue('anHe6', null);
    form.setValue('anHe7', null);
    form.setValue('anHe8', null);

    if (selectedEducations.includes('1')) {
      form.setValue('anHe1', 1);
    }
    if (selectedEducations.includes('2')) {
      form.setValue('anHe2', 1);
    }
    if (selectedEducations.includes('3')) {
      form.setValue('anHe3', 1);
    }
    if (selectedEducations.includes('4')) {
      form.setValue('anHe4', 1);
    }
    if (selectedEducations.includes('5')) {
      form.setValue('anHe5', 1);
    }
    if (selectedEducations.includes('6')) {
      form.setValue('anHe6', 1);
    }
    if (selectedEducations.includes('7')) {
      form.setValue('anHe7', 1);
    }
    if (selectedEducations.includes('8')) {
      form.setValue('anHe8', 1);
    }
  }, [selectedEducations]);

  React.useEffect(() => {
    if (patient) {
      form.setValue('anAge', patient?.regAge);
      form.setValue('anAgeUnit', patient?.regAgeUnit);
    }
    if (form.getValues('anOutcome') === 3) {
      setOpenOutcomeForm('Referral');
    }
    if (form.getValues('anOutcome') === 4) {
      setOpenOutcomeForm('Death');
    }
    if (form.getValues('anRefTo') === 6) {
      setOpenOtherReferForm(true);
    }
  }, [patient]);

  React.useEffect(() => {
    // //console.log('state', 'success submit');
    if (form.formState.isSubmitSuccessful) {
      setSelectedEducations([]);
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
  const selectedClinic = form.watch('anClnId');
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
    if (form.getValues('anRegId').length != 9) {
      toast.error('invalide Patiend Code.');
      return null;
    }
    //patient find
    startFindTransition(async () => {
      let data = await fetch('/api/patients/' + form.getValues('anRegId'));

      let patientData = await data.json();
      if (!patientData.patient) {
        toast.error(patientData.error);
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
  // //console.log(form.getValues('anProvidedDate'));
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
              name="anRegId"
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
              name="anLate"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center space-x-2 space-y-0">
                  <FormControl>
                    <input
                      type="checkbox"
                      checked={field.value === 1}
                      onChange={(e) =>
                        form.setValue('anLate', e.target.checked ? 1 : 0)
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
              name="anProvidedDate"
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
                        form.getValues('anProvidedDate')
                          ? toYYYYMMDDFormat(form.getValues('anProvidedDate'))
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
              name="anClnId"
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
                      form.setValue('anClnId', val);
                      form.setValue('anVillage', '');
                      form.setValue('anTsp', '');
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
              name="anVillage"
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
                      form.setValue('anVillage', val);
                      if (val === 'OTH-001-VIL-001') {
                        const clinic = (clinics || []).find(
                          (c: any) => c.value === selectedClinic
                        );
                        form.setValue('anTsp', clinic?.townshipCode || '');
                      } else {
                        const selected = (villages || []).find(
                          (v: any) => v.value === val
                        );
                        form.setValue('anTsp', selected?.townshipCode || '');
                        form.setValue('anOtherVillage', '');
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
                  {form.watch('anVillage') === 'OTH-001-VIL-001' && (
                    <FormField
                      control={form.control}
                      name="anOtherVillage"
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
                    name="anG"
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
                    name="anP"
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
                    name="anA"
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
          <Card className="w-full">
            <CardHeader>
              <CardTitle>Examination</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-4 gap-x-2 gap-y-3">
                <div>
                  <FormField
                    control={form.control}
                    name="anWt"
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
                <div>
                  <FormField
                    control={form.control}
                    name="anHt"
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
                <div>
                  <div className="grid w-full gap-2">
                    <FormLabel htmlFor="bmi" className="text-md font-bold">
                      BMI
                    </FormLabel>
                    <Input
                      id="bmi"
                      type="text"
                      disabled={true}
                      value={
                        form.watch('anWt') && form.watch('anHt')
                          ? calculateBMI({
                              weight: form.getValues('anWt'),
                              height: form.getValues('anHt'),
                            })
                          : '-'
                      }
                    />
                  </div>
                </div>
                <div>
                  <FormField
                    control={form.control}
                    name="anMuac"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-md font-bold">
                          Muac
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
                    name="anTemp"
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
                    name="anTempUnit"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-md font-bold">
                          Temp Unit{' '}
                          <span className="text-destructive"> *</span>
                        </FormLabel>
                        <FormControl>
                          <select
                            className="flex h-10 w-full min-w-0 items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                            value={form.getValues('anTempUnit') ?? ''}
                            onChange={(e) => {
                              const v = e.target.value;
                              form.setValue(
                                'anTempUnit',
                                v === '' ? ('' as any) : +v
                              );
                            }}
                          >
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
                <div>
                  <FormField
                    control={form.control}
                    name="anBp"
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
                <div>
                  <FormField
                    control={form.control}
                    name="anEdema"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-md font-bold">
                          Oedema
                        </FormLabel>
                        <Select
                          onValueChange={(value) => {
                            form.setValue('anEdema', +value);
                          }}
                          value={form.getValues('anEdema') + ''}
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
                <div>
                  <FormField
                    control={form.control}
                    name="anGp"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-md font-bold">
                          Gestational Week
                          <span className="text-destructive"> *</span>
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
          <FormField
            control={form.control}
            name="anLab"
            render={({ field }) => (
              <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md p-2">
                <FormControl>
                  <Checkbox
                    checked={field.value === 1 ? true : false}
                    onCheckedChange={(checked) => {
                      checked ? setOpenLabCard(true) : setOpenLabCard(false);

                      return checked
                        ? form.setValue('anLab', 1)
                        : form.setValue('anLab', 0);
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
              <div className="flex flex-wrap gap-y-3">
                <div className="w-1/6 px-1">
                  <FormField
                    control={form.control}
                    name="anFa"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-md font-bold">FA</FormLabel>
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
                    name="anFeSo4"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-md font-bold">
                          FeSo4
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
                    name="anB1"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-md font-bold">B1</FormLabel>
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
                    name="anB1Unit"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-md font-bold">
                          B1 Unit
                        </FormLabel>
                        <Select
                          onValueChange={(value) => {
                            form.setValue('anB1Unit', +value);
                          }}
                          value={form.getValues('anB1Unit') + ''}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="-" />
                          </SelectTrigger>
                          <SelectContent>
                            {b1UnitOptions.map((row: any) => (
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
                    name="anFaFeSo4"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-md font-bold">
                          FA + FeSo4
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
                    name="anFc"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-md font-bold">
                          Folic C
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
                <div className="w-1/4 px-1">
                  <FormLabel className="text-md font-bold">
                    De-worming{' '}
                  </FormLabel>
                  <FormField
                    control={form.control}
                    name="anDeworm1"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md p-2">
                        <FormControl>
                          <Checkbox
                            checked={field.value === 1 ? true : false}
                            onCheckedChange={(checked) => {
                              return checked
                                ? form.setValue('anDeworm1', 1)
                                : form.setValue('anDeworm1', 0);
                            }}
                          />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                          <FormLabel className="text-md font-bold">
                            1st Dose
                          </FormLabel>
                        </div>
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="anDeworm2"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-start space-x-3 space-y-0 p-2">
                        <FormControl>
                          <Checkbox
                            checked={field.value === 1 ? true : false}
                            onCheckedChange={(checked) => {
                              return checked
                                ? form.setValue('anDeworm2', 1)
                                : form.setValue('anDeworm2', 0);
                            }}
                          />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                          <FormLabel className="text-md font-bold">
                            2nd Dose
                          </FormLabel>
                        </div>
                      </FormItem>
                    )}
                  />
                </div>
                <div className="w-1/4 px-1">
                  <FormLabel className="text-md font-bold">
                    Tetanus Toxiod (TT)
                  </FormLabel>
                  <FormField
                    control={form.control}
                    name="anTt1"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md p-2">
                        <FormControl>
                          <Checkbox
                            checked={field.value === 1 ? true : false}
                            onCheckedChange={(checked) => {
                              return checked
                                ? form.setValue('anTt1', 1)
                                : form.setValue('anTt1', 0);
                            }}
                          />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                          <FormLabel className="text-md font-bold">
                            {' '}
                            1st Dose
                          </FormLabel>
                        </div>
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="anTt2"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md p-2">
                        <FormControl>
                          <Checkbox
                            checked={field.value === 1 ? true : false}
                            onCheckedChange={(checked) => {
                              return checked
                                ? form.setValue('anTt2', 1)
                                : form.setValue('anTt2', 0);
                            }}
                          />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                          <FormLabel className="text-md font-bold">
                            {' '}
                            2nd Dose
                          </FormLabel>
                        </div>
                      </FormItem>
                    )}
                  />
                </div>
                <div className="w-1/4 px-1">
                  <FormField
                    control={form.control}
                    name="anCdk" // anDeworm1, anDeworm2 int value set
                    render={({ field }) => (
                      <FormItem className="flex flex-col">
                        <FormLabel className="text-md font-bold">
                          Clean Delivery Kit
                          <span className="text-destructive"> *</span>
                        </FormLabel>
                        <Select
                          onValueChange={(value) => {
                            form.setValue('anCdk', +value);
                          }}
                          value={form.getValues('anCdk') + ''}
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
                <div className="w-1/4 px-1">
                  <FormField
                    control={form.control}
                    name="anNbk" // anDeworm1, anDeworm2 int value set
                    render={({ field }) => (
                      <FormItem className="flex flex-col">
                        <FormLabel className="text-md font-bold">
                          New Born Kit
                        </FormLabel>
                        <Select
                          onValueChange={(value) => {
                            form.setValue('anNbk', +value);
                          }}
                          value={form.getValues('anNbk') + ''}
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
              <CardTitle>Diagnosis-Treatment-Health Education</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-y-3">
                <div className="w-1/3 px-2">
                  <FormField
                    control={form.control}
                    name="anIndirectDx"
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
                <div className="w-1/3 px-2">
                  <FormField
                    control={form.control}
                    name="anIndirectTx"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-md font-bold">
                          Treatment for Complication
                        </FormLabel>
                        <FormControl>
                          <Input className="resize-none" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="w-1/3 space-y-2">
                  <FormLabel className="text-md font-bold">
                    Health Education
                  </FormLabel>
                  <ComboboxMulti
                    options={heOptions}
                    onValueChange={setSelectedEducations}
                    value={selectedEducations}
                    maxCount={3}
                    placeholder="Select Health Education..."
                    searchPlaceholder="Search..."
                    emptyText="No option found."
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
                    name="anOutcome" // anDeworm1, anDeworm2 int value set
                    render={({ field }) => (
                      <FormItem className="flex flex-col">
                        <FormLabel className="text-md font-bold">
                          Patient Outcome{' '}
                          <span className="text-destructive"> *</span>
                        </FormLabel>
                        <Select
                          onValueChange={(value) => {
                            form.setValue('anOutcome', +value);
                            const selected = patientOutcomeOptions.find(
                              (o) => o.value === value
                            );
                            setOpenOutcomeForm(selected ? selected.label : '');
                          }}
                          value={form.getValues('anOutcome') + ''}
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
                        name="anRefTo"
                        render={({ field }) => (
                          <FormItem className="flex flex-col">
                            <FormLabel className="text-md font-bold">
                              Provided Refer Place
                            </FormLabel>
                            <Select
                              onValueChange={(value) => {
                                form.setValue('anRefTo', +value);
                                const selected = ancReferPlaceOptions.find(
                                  (o) => o.value === value
                                );
                                // //console.log(selected?.label);
                                if (selected?.label === 'Others') {
                                  setOpenOtherReferForm(true);
                                } else {
                                  setOpenOtherReferForm(false);
                                }
                              }}
                              value={form.getValues('anRefTo') + ''}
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
                        name="anRefReason"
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
                          name="anRefToOther"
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
                      name="anDeathReason"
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
                    name="anProviderName"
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
                    name="anProviderPosition" // anDeworm1, anDeworm2 int value set
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-md font-bold">
                          Provider Position{' '}
                          <span className="text-destructive"> *</span>
                        </FormLabel>
                        <Select
                          onValueChange={(value) => {
                            form.setValue('anProviderPosition', +value);
                          }}
                          value={form.getValues('anProviderPosition') + ''}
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
                    name="anPlace"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-md font-bold">
                          Provider Place
                          <span className="text-destructive"> *</span>
                        </FormLabel>
                        <Select
                          onValueChange={(value) => {
                            form.setValue('anPlace', +value);
                          }}
                          value={form.getValues('anPlace') + ''}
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
                    name="anDisability"
                    render={({ field }) => (
                      <FormItem className="flex flex-col">
                        <FormLabel className="text-md font-bold">
                          Disablility/Difficulty
                        </FormLabel>
                        <Select
                          onValueChange={(value) => {
                            form.setValue('anDisability', +value);
                            if (+value != 1) {
                              setOpenDisableForm(false);
                            } else {
                              setOpenDisableForm(true);
                            }
                          }}
                          value={form.getValues('anDisability') + ''}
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
                    name="anIdp"
                    render={({ field }) => (
                      <FormItem className="flex flex-col">
                        <FormLabel className="text-md font-bold">
                          IDP
                        </FormLabel>

                        <Select
                          onValueChange={(value) => {
                            form.setValue('anIdp', +value);
                          }}
                          value={form.getValues('anIdp') + ''}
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
                        name="anDsee"
                        render={({ field }) => (
                          <FormItem className="flex flex-col">
                            <FormLabel className="text-md font-bold">
                              See
                            </FormLabel>

                            <Select
                              onValueChange={(value) => {
                                form.setValue('anDsee', +value);
                              }}
                              value={form.getValues('anDsee') + ''}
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
                        name="anDhear"
                        render={({ field }) => (
                          <FormItem className="flex flex-col">
                            <FormLabel className="text-md font-bold">
                              hear
                            </FormLabel>
                            <Select
                              onValueChange={(value) => {
                                form.setValue('anDhear', +value);
                              }}
                              value={form.getValues('anDhear') + ''}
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
                        name="anDwalk"
                        render={({ field }) => (
                          <FormItem className="flex flex-col">
                            <FormLabel className="text-md font-bold">
                              Walk
                            </FormLabel>
                            <Select
                              onValueChange={(value) => {
                                form.setValue('anDwalk', +value);
                              }}
                              value={form.getValues('anDwalk') + ''}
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
                        name="anDrembr"
                        render={({ field }) => (
                          <FormItem className="flex flex-col">
                            <FormLabel className="text-md font-bold">
                              Remembering
                            </FormLabel>
                            <Select
                              onValueChange={(value) => {
                                form.setValue('anDrembr', +value);
                              }}
                              value={form.getValues('anDrembr') + ''}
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
                        name="anDwash"
                        render={({ field }) => (
                          <FormItem className="flex flex-col">
                            <FormLabel className="text-md font-bold">
                              Washing
                            </FormLabel>
                            <Select
                              onValueChange={(value) => {
                                form.setValue('anDwash', +value);
                              }}
                              value={form.getValues('anDwash') + ''}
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
                        name="anDcommu"
                        render={({ field }) => (
                          <FormItem className="flex flex-col">
                            <FormLabel className="text-md font-bold">
                              Communication
                            </FormLabel>
                            <Select
                              onValueChange={(value) => {
                                form.setValue('anDcommu', +value);
                              }}
                              value={form.getValues('anDcommu') + ''}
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
              name="anOther"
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
