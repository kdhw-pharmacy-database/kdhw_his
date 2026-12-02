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
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

// import { CreateCfrmSchema, updateCfrmSchema } from '@/app/_lib/_cfrms/validations';

import { Input } from '@/components/ui/input';
import { CreateCfrmSchema } from '../_lib/validations';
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
  getPojectNameById,
  getProjectNameFromLocal,
  toYYYYMMDDFormat,
} from '@/lib/utils';
import {
  CalendarIcon,
  Check,
  CheckCheckIcon,
  ChevronsUpDown,
  Frown,
  Loader,
  Meh,
  Smile,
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
import { Cfrm, Patient } from '@/types';
import { format } from 'date-fns';
import { Calendar } from '@/components/ui/calendar';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import {
  cfrmFbComplaintOptions,
  cfrmFbPersonCat2Options,
  cfrmFbPersonOptions,
  cfrmFbType1Options,
  cfrmFbType2Options,
  cfrmFbType3Options,
  personCat1Options,
} from '@/lib/constants';
import { Separator } from '@/components/ui/separator';
import { Label } from '@/components/ui/label';
import { PopoverClose } from '@radix-ui/react-popover';

const fetcher = (...args: [RequestInfo, RequestInit?]): Promise<any> =>
  fetch(...args).then((res) => res.json());

interface CreateCfrmFormProps
  extends Omit<React.ComponentPropsWithRef<'form'>, 'onSubmit'> {
  children: React.ReactNode;
  form: UseFormReturn<CreateCfrmSchema>;
  onSubmit: (data: CreateCfrmSchema) => void;
}

export function CreateCfrmForm({
  form,
  onSubmit,
  children,
}: CreateCfrmFormProps) {
  const [openOtherFeedback, setOpenOtherFeedback] = React.useState(false);
  const [opencfrmFbPersonCat2Other, setOpencfrmFbPersonCat2Other] =
    React.useState(false);
  const [complaint, setComplaint] = React.useState(999);
  const [selectedCfrmFbType3, setSelectedCfrmFbType3] = React.useState(999);
  const [respMethO, setRespMethO] = React.useState(999);
  const [townshipName, setTownshipName] = React.useState('ပြည်နယ်/တိုင်းအမည်');
  const [divisionName, setDivisionName] = React.useState('မြို့နယ်/ခရိုင်အမည်');
  React.useEffect(() => {
    let project = getProjectNameFromLocal();
    form.setValue('cfrmFbProject', project);
  }, []);

  //fetch clinics
  const {
    data: clinics,
    error: clinicsError,
    isLoading: clinicsIsLoading,
  } = useSWR('/api/clinics', fetcher);
  //fetch villages
  const {
    data: villages,
    error: villagesError,
    isLoading: villagesIsLoading,
  } = useSWR('/api/villages?proj=' + getProjectNameFromLocal(), fetcher);
  const {
    data: divisions,
    error: divisionsError,
    isLoading: divisionsIsLoading,
  } = useSWR('/api/divisions?lang=mm', fetcher);

  const {
    data: projects,
    error: projectsError,
    isLoading: projectsIsLoading,
  } = useSWR('/api/projects?lang=mm', fetcher);

  // If there was an error fetching the data, display a message

  if (clinicsError || villagesError || divisionsError || projectsError)
    return <div>Failed to load initial data!</div>;

  // If the data is still being loaded, display a loading state
  if (
    clinicsIsLoading ||
    villagesIsLoading ||
    divisionsIsLoading ||
    projectsIsLoading
  ) {
    return (
      <div>
        <div className="space-y-4">
          <Skeleton className="h-4 w-[150px]" />
          <Skeleton className="h-max w-full" />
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
        <Card className="w-full">
          <CardContent className="pt-6">
            <div className="flex flex-wrap w-full">
              <div className="w-1/4 px-1">
                <FormField
                  control={form.control}
                  name="cfrmRegCode"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-md font-bold">
                        အကြံပြုစာအမှတ်စဉ်{' '}
                        <span className="text-destructive"> *</span>
                      </FormLabel>
                      <FormControl>
                        <Input className="resize-none" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="w-1/4 px-1">
                <FormField
                  control={form.control}
                  name="cfrmFbDate"
                  render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel className="text-md font-bold">
                        ရက်စွဲ
                      </FormLabel>

                      <FormControl>
                        <Input
                          className="block"
                          {...field}
                          type="date"
                          max={new Date().toISOString().split('T')[0]}
                          value={
                            form.getValues('cfrmFbDate')
                              ? toYYYYMMDDFormat(form.getValues('cfrmFbDate'))
                              : ''
                          }
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="w-1/4 px-1">
                <FormField
                  control={form.control}
                  name="cfrmFbSex"
                  render={({ field }) => (
                    <FormItem className="space-y-3">
                      <FormLabel className="text-md font-bold">လိင်</FormLabel>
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
                                // disabled={
                                //   patient?.regSex === 1 ? true : false
                                // }
                              />
                            </FormControl>
                            <FormLabel className="font-normal">ကျား</FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="2" />
                            </FormControl>
                            <FormLabel className="font-normal">မ</FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="999" />
                            </FormControl>
                            <FormLabel className="font-normal">အခြား</FormLabel>
                          </FormItem>
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="w-1/4 px-1">
                <FormField
                  control={form.control}
                  name="cfrmFbAge"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-md font-bold">
                        အသက် <span className="text-destructive"> *</span>
                      </FormLabel>
                      <FormControl>
                        <Input
                          className="resize-none"
                          type="number"
                          onWheel={(e) => (e.target as HTMLInputElement).blur()}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="w-1/4 px-1 pt-3">
                <FormField
                  control={form.control}
                  name="cfrmFbVillage"
                  render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel className="text-md font-bold">
                        ကျေးရွာအမည်<span className="text-destructive"> *</span>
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
                                ? villages.find(
                                    (village: any) =>
                                      village.value === field.value
                                  )?.label
                                : 'Select Village'}
                              <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-[200px] p-0">
                          <PopoverClose asChild>
                            <button id="closeVilOptions"> </button>
                          </PopoverClose>
                          <Command>
                            <CommandInput placeholder="Search Village..." />
                            <CommandList>
                              <CommandEmpty>No Village found.</CommandEmpty>
                              <CommandGroup>
                                {villages.map((village: any) => (
                                  <CommandItem
                                    value={village.label}
                                    key={village.value}
                                    onSelect={() => {
                                      form.setValue(
                                        'cfrmFbVillage',
                                        village.value
                                      );
                                      form.setValue(
                                        'cfrmFbTsp',
                                        village.townshipCode
                                      );
                                      form.setValue(
                                        'cfrmFbDiv',
                                        village.divisionId
                                      );

                                      setTownshipName(village.townshipName);
                                      setDivisionName(village.divisionName);

                                      //colse here
                                      const closeButton =
                                        document.getElementById(
                                          'closeVilOptions'
                                        );
                                      if (closeButton) {
                                        closeButton.click(); // Safely trigger click if the element exists
                                      } else {
                                        console.error(
                                          'Element with id "closeVilOptions" not found'
                                        );
                                      }
                                    }}
                                  >
                                    <Check
                                      className={cn(
                                        'mr-2 h-4 w-4',
                                        village.value === field.value
                                          ? 'opacity-100'
                                          : 'opacity-0'
                                      )}
                                    />
                                    {village.label}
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
              <div className="w-1/4 px-1 pt-3">
                <div className="grid w-full max-w-sm items-center gap-3 py-1">
                  <Label htmlFor="email">ပြည်နယ်/တိုင်းအမည်</Label>
                  <Input type="text" value={townshipName} disabled={true} />
                </div>
              </div>
              <div className="w-1/4 px-1 pt-3">
                <div className="grid w-full max-w-sm items-center gap-3 py-1">
                  <Label htmlFor="email">မြို့နယ်/ခရိုင်အမည် </Label>
                  <Input type="text" value={divisionName} disabled={true} />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="w-full">
          <CardHeader>
            <CardTitle>စီမံချက်၏လုပ်ဆောင်ချက်များအပေါ် စိတ်ကျေနပ်မှု</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="flex flex-wrap w-full">
              <div className="w-1/3 px-1">
                <FormField
                  control={form.control}
                  name="cfrmFbSatify1"
                  render={({ field }) => (
                    <FormItem className="space-y-3">
                      <FormLabel className="text-md font-bold">
                        (၁) စီမံချက်၀န်ဆောင်မှုအပေါ် စိတ်ကျေနပ်မှု
                      </FormLabel>
                      <FormControl>
                        <RadioGroup
                          onValueChange={field.onChange}
                          defaultValue={field.value + ''}
                          className="flex space-y-1"
                        >
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="3" />
                            </FormControl>
                            <FormLabel className="font-normal">
                              <Frown className="w-8 h-8" />
                            </FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="2" />
                            </FormControl>
                            <FormLabel className="font-normal">
                              <Meh className="w-8 h-8" />
                            </FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="1" />
                            </FormControl>
                            <FormLabel className="font-normal">
                              <Smile className="w-8 h-8" />
                            </FormLabel>
                          </FormItem>
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="w-1/3 px-1">
                <FormField
                  control={form.control}
                  name="cfrmFbSatify2"
                  render={({ field }) => (
                    <FormItem className="space-y-3">
                      <FormLabel className="text-md font-bold">
                        (၂)စီမံချက်ဝန်ထမ်းများဆက်ဆံရေးအပေါ်စိတ်ကျေနပ်မှု
                      </FormLabel>
                      <FormControl>
                        <RadioGroup
                          onValueChange={field.onChange}
                          defaultValue={field.value + ''}
                          className="flex space-y-1"
                        >
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="3" />
                            </FormControl>
                            <FormLabel className="font-normal">
                              <Frown className="w-8 h-8" />
                            </FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="2" />
                            </FormControl>
                            <FormLabel className="font-normal">
                              <Meh className="w-8 h-8" />
                            </FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="1" />
                            </FormControl>
                            <FormLabel className="font-normal">
                              <Smile className="w-8 h-8" />
                            </FormLabel>
                          </FormItem>
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="w-1/3 px-1">
                <FormField
                  control={form.control}
                  name="cfrmFbSatify3"
                  render={({ field }) => (
                    <FormItem className="space-y-3">
                      <FormLabel className="text-md font-bold">
                        (၃) ကျေးရွာအပေါ် စီမံချက်၏ အကျိုးသက်ရောက်မှု
                      </FormLabel>
                      <FormControl>
                        <RadioGroup
                          onValueChange={field.onChange}
                          defaultValue={field.value + ''}
                          className="flex space-y-1"
                        >
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="3" />
                            </FormControl>
                            <FormLabel className="font-normal">
                              <Frown className="w-8 h-8" />
                            </FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="2" />
                            </FormControl>
                            <FormLabel className="font-normal">
                              <Meh className="w-8 h-8" />
                            </FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="1" />
                            </FormControl>
                            <FormLabel className="font-normal">
                              <Smile className="w-8 h-8" />
                            </FormLabel>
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
            <CardTitle>မသန်စွမ်းမှုအခြေအနေ</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="flex flex-wrap w-full gap-y-6">
              <div className="w-1/3 px-1">
                <FormField
                  control={form.control}
                  name="cfrmFbDsee"
                  render={({ field }) => (
                    <FormItem className="space-y-3">
                      <FormLabel className="text-md font-bold">
                        (၁)ပါ၀ါမျက်မှန်တပ်ထားလျှင်တောင်
                        အမြင်အာရုံအခက်အခဲရှိပါသလား။
                      </FormLabel>
                      <FormControl>
                        <RadioGroup
                          onValueChange={field.onChange}
                          defaultValue={field.value + ''}
                          className="flex space-y-1"
                        >
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="1" />
                            </FormControl>
                            <FormLabel className="font-normal">
                              ရှိပါသည်
                            </FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="2" />
                            </FormControl>
                            <FormLabel className="font-normal">
                              မရှိပါ
                            </FormLabel>
                          </FormItem>
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="w-1/3 px-1">
                <FormField
                  control={form.control}
                  name="cfrmFbDhear"
                  render={({ field }) => (
                    <FormItem className="space-y-3">
                      <FormLabel className="text-md font-bold">
                        (၂)နားကြားကိရိယာတပ်ထားလျှင်တောင်
                        အကြားအာရုံအခက်အခဲရှိပါသလား။
                      </FormLabel>
                      <FormControl>
                        <RadioGroup
                          onValueChange={field.onChange}
                          defaultValue={field.value + ''}
                          className="flex space-y-1"
                        >
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="1" />
                            </FormControl>
                            <FormLabel className="font-normal">
                              ရှိပါသည်
                            </FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="2" />
                            </FormControl>
                            <FormLabel className="font-normal">
                              မရှိပါ
                            </FormLabel>
                          </FormItem>
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="w-1/3 px-1">
                <FormField
                  control={form.control}
                  name="cfrmFbDwalk"
                  render={({ field }) => (
                    <FormItem className="space-y-3">
                      <FormLabel className="text-md font-bold">
                        (၃)လမ်းလျှောက် သို့ လှေကားအတက်အဆင်းပြုလုပ်ရာတွင်
                        အခက်အခဲရှိပါသလား။
                      </FormLabel>
                      <FormControl>
                        <RadioGroup
                          onValueChange={field.onChange}
                          defaultValue={field.value + ''}
                          className="flex space-y-1"
                        >
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="1" />
                            </FormControl>
                            <FormLabel className="font-normal">
                              ရှိပါသည်
                            </FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="2" />
                            </FormControl>
                            <FormLabel className="font-normal">
                              မရှိပါ
                            </FormLabel>
                          </FormItem>
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="w-1/3 px-1">
                <FormField
                  control={form.control}
                  name="cfrmFbDcommu"
                  render={({ field }) => (
                    <FormItem className="space-y-3">
                      <FormLabel className="text-md font-bold">
                        (၄)မိခင်ဘာသာစကားသုံး၍
                        အများနှင့်ဆက်သွယ်ရာတွင်အခက်အခဲရှိပါသလား။
                      </FormLabel>
                      <FormControl>
                        <RadioGroup
                          onValueChange={field.onChange}
                          defaultValue={field.value + ''}
                          className="flex space-y-1"
                        >
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="1" />
                            </FormControl>
                            <FormLabel className="font-normal">
                              ရှိပါသည်
                            </FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="2" />
                            </FormControl>
                            <FormLabel className="font-normal">
                              မရှိပါ
                            </FormLabel>
                          </FormItem>
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="w-1/3 px-1">
                <FormField
                  control={form.control}
                  name="cfrmFbDrembr"
                  render={({ field }) => (
                    <FormItem className="space-y-3">
                      <FormLabel className="text-md font-bold">
                        (၅)မှတ်ဥာဏ် သို့ အာရုံစူးစိုက်ခြင်းပြုလုပ်ရာတွင်
                        အခက်အခဲရှိပါသလား။
                      </FormLabel>
                      <FormControl>
                        <RadioGroup
                          onValueChange={field.onChange}
                          defaultValue={field.value + ''}
                          className="flex space-y-1"
                        >
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="1" />
                            </FormControl>
                            <FormLabel className="font-normal">
                              ရှိပါသည်
                            </FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="2" />
                            </FormControl>
                            <FormLabel className="font-normal">
                              မရှိပါ
                            </FormLabel>
                          </FormItem>
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="w-1/3 px-1">
                <FormField
                  control={form.control}
                  name="cfrmFbDwash"
                  render={({ field }) => (
                    <FormItem className="space-y-3">
                      <FormLabel className="text-md font-bold">
                        (၆)မျက်နှာသစ်ခြင်း၊အဝတ်လဲခြင်းကဲ့သို့သော
                        တကိုယ်ရည်စောင့်ရှောက်မှုပြုလုပ်ရာတွင်အခက်အခဲရှိပါသလား။
                      </FormLabel>
                      <FormControl>
                        <RadioGroup
                          onValueChange={field.onChange}
                          defaultValue={field.value + ''}
                          className="flex space-y-1"
                        >
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="1" />
                            </FormControl>
                            <FormLabel className="font-normal">
                              ရှိပါသည်
                            </FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="2" />
                            </FormControl>
                            <FormLabel className="font-normal">
                              မရှိပါ
                            </FormLabel>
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
            <CardTitle>အကြံပြုချက်အား အသေးစိတ်ဖော်ပြရန်</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="flex flex-wrap w-full gap-y-6">
              <div className="w-1/3 px-1">
                <FormField
                  control={form.control}
                  name="cfrmFbSatifyDetail"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-md font-bold">
                        - - - - - - - - -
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
                  name="cfrmFbPerson"
                  render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel className="text-md font-bold">
                        အကြံပြုစာပေးသူ
                      </FormLabel>
                      <Select
                        onValueChange={(value) => {
                          form.setValue('cfrmFbPerson', +value);
                        }}
                        value={form.getValues('cfrmFbPerson') + ''}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="-" />
                        </SelectTrigger>
                        <SelectContent>
                          {cfrmFbPersonOptions.map((row: any) => (
                            <SelectItem key={row.value} value={row.value}>
                              {row.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {/* <Popover>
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
                                ? cfrmFbPersonOptions.find(
                                    (row: any) => row.value === field.value
                                  )?.label
                                : '-'}
                              <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-[200px] p-0">
                          <Command>
                            <CommandInput />
                            <CommandList>
                              <CommandEmpty>No found.</CommandEmpty>
                              <CommandGroup>
                                {cfrmFbPersonOptions.map((row: any) => (
                                  <CommandItem
                                    value={row.label}
                                    key={row.value}
                                    onSelect={() => {
                                      form.setValue('cfrmFbPerson', row.value);

                                      if (row.value === 4) {
                                        setOpenOtherFeedback(true);
                                      } else {
                                        setOpenOtherFeedback(false);
                                      }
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
                      </Popover> */}
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              {openOtherFeedback && (
                <div className="w-1/3 px-1">
                  <FormField
                    control={form.control}
                    name="cfrmFbPersonOther"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-md font-bold">
                          အခြားအကြံပြုစာပေးသူ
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
              <Separator></Separator>
              <div className="w-1/3 px-1 pt-3">
                <FormField
                  control={form.control}
                  name="cfrmFbPersonCat1"
                  render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel className="text-md font-bold">
                        သင့်အား မည်သူမှတဆင့် အကြောင်းပြန်စေလိုသည်ကို ရွေးပေးရန်
                      </FormLabel>
                      <Select
                        onValueChange={(value) => {
                          form.setValue('cfrmFbPersonCat1', +value);
                        }}
                        value={form.getValues('cfrmFbPersonCat1') + ''}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="-" />
                        </SelectTrigger>
                        <SelectContent>
                          {personCat1Options.map((row: any) => (
                            <SelectItem key={row.value} value={row.value}>
                              {row.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {/* <Popover>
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
                                ? personCat1Options.find(
                                    (row: any) => row.value === field.value
                                  )?.label
                                : '-'}
                              <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-[200px] p-0">
                          <Command>
                            <CommandInput />
                            <CommandList>
                              <CommandEmpty>No found.</CommandEmpty>
                              <CommandGroup>
                                {personCat1Options.map((row: any) => (
                                  <CommandItem
                                    value={row.label}
                                    key={row.value}
                                    onSelect={() => {
                                      form.setValue(
                                        'cfrmFbPersonCat1',
                                        row.value
                                      );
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
                      </Popover> */}
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="w-1/3 px-1 pt-3">
                <FormField
                  control={form.control}
                  name="cfrmFbPersonCat2"
                  render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel className="text-md font-bold">
                        သင့်အား အကြောင်းပြန်စေလိုသည့် နည်းလမ်းများကို ရွေးပေးရန်
                      </FormLabel>
                      <Select
                        onValueChange={(value) => {
                          form.setValue('cfrmFbPersonCat2', +value);
                        }}
                        value={form.getValues('cfrmFbPersonCat2') + ''}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="-" />
                        </SelectTrigger>
                        <SelectContent>
                          {cfrmFbPersonCat2Options.map((row: any) => (
                            <SelectItem key={row.value} value={row.value}>
                              {row.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {/* <Popover>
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
                                ? cfrmFbPersonCat2Options.find(
                                    (row: any) => row.value === field.value
                                  )?.label
                                : 'Select Village'}
                              <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-[200px] p-0">
                          <Command>
                            <CommandInput placeholder="Search Village..." />
                            <CommandList>
                              <CommandEmpty>No Village found.</CommandEmpty>
                              <CommandGroup>
                                {cfrmFbPersonCat2Options.map((row: any) => (
                                  <CommandItem
                                    value={row.label}
                                    key={row.value}
                                    onSelect={() => {
                                      form.setValue(
                                        'cfrmFbPersonCat2',
                                        row.value
                                      );
                                      if (row.value === 4) {
                                        setOpencfrmFbPersonCat2Other(true);
                                      } else {
                                        setOpencfrmFbPersonCat2Other(false);
                                      }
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
                      </Popover> */}
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              {opencfrmFbPersonCat2Other && (
                <div className="w-1/3 px-1 pt-6">
                  <FormField
                    control={form.control}
                    name="cfrmFbPersonCat2Other"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-md font-bold">
                          အခြားနည်းလမ်း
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
              <Separator></Separator>
              <h4>
                ***အကြံပြုတိုင်ကြားသူများ၏ သတင်းအချက်အလက် များကို မည်သည့်အခါမှ
                ထုတ်ဖော်ပြောကြားသွားမည် မဟုတ်ပါ။***
              </h4>
              <Separator></Separator>
              <div className="w-1/3 px-1 ">
                <FormField
                  control={form.control}
                  name="cfrmFbPersonCat2Name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-md font-bold">အမည်</FormLabel>
                      <FormControl>
                        <Input className="resize-none" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="w-1/3 px-1 ">
                <FormField
                  control={form.control}
                  name="cfrmFbPersonCat2Contact"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-md font-bold">
                        ဆက်သွယ်ရမည့်ဖုန်းနံပါတ်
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
            <CardTitle>
              စာအိတ်ဖွင့်သူ တာဝန်ခံသူ/ သတ်မှတ်ထားသော တာဝန်ရှိစီမံချက်ဝန်ထမ်းမှ
              ဖြည့်သွင်းရန်
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="flex flex-wrap w-full gap-y-6">
              <div className="w-1/3 px-1">
                <FormField
                  control={form.control}
                  name="cfrmFbOpenerName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-md font-bold">အမည်</FormLabel>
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
                  name="cfrmFbOpenerPosition"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-md font-bold">ရာထူး</FormLabel>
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
                  name="cfrmFbOpenerTsp"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-md font-bold">
                        မြို့နယ်/ခရိုင်{' '}
                      </FormLabel>
                      <Select
                        onValueChange={(value) => {
                          form.setValue('cfrmFbOpenerTsp', value);
                        }}
                        value={form.getValues('cfrmFbOpenerTsp') + ''}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="-" />
                        </SelectTrigger>
                        <SelectContent>
                          {divisions.map((row: any) => (
                            <SelectItem key={row.value} value={row.value}>
                              {row.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {/* <Popover>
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
                                ? divisions.find(
                                    (row: any) => row.value === field.value
                                  )?.label
                                : '-'}
                              <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-[200px] p-0">
                          <Command>
                            <CommandInput />
                            <CommandList>
                              <CommandEmpty>Not found.</CommandEmpty>
                              <CommandGroup>
                                {divisions.map((row: any) => (
                                  <CommandItem
                                    value={row.label}
                                    key={row.value}
                                    onSelect={() => {
                                      form.setValue(
                                        'cfrmFbOpenerTsp',
                                        row.value
                                      );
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
                      </Popover> */}
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="w-1/3 px-1">
                <FormLabel className="text-md font-bold">
                  စီမံချက်အမည်{' '}
                </FormLabel>
                <p>
                  {getPojectNameById(projects, form.getValues('cfrmFbProject'))}
                </p>
              </div>
              <div className="w-1/3 px-1">
                <FormField
                  control={form.control}
                  name="cfrmFbOpenerDate"
                  render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel className="text-md font-bold">
                        အကြံပြုစာလက်ခံရရှိသောရက်စွဲ
                      </FormLabel>
                      <FormControl>
                        <Input
                          className="block"
                          {...field}
                          type="date"
                          max={new Date().toISOString().split('T')[0]}
                          value={
                            form.getValues('cfrmFbOpenerDate')
                              ? toYYYYMMDDFormat(
                                  form.getValues('cfrmFbOpenerDate')
                                )
                              : ''
                          }
                        />
                      </FormControl>
                      {/* <Popover>
                        <PopoverTrigger asChild>
                          <FormControl>
                            <Button
                              variant={'outline'}
                              className={cn(
                                ' pl-3 text-left font-normal',
                                !field.value && 'text-muted-foreground'
                              )}
                            >
                              {field.value ? (
                                format(field.value, 'PPP')
                              ) : (
                                <span>Pick a date</span>
                              )}
                              <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={new Date(field.value)}
                            onSelect={field.onChange}
                            disabled={(date: any) =>
                              date > new Date() || date < new Date('1900-01-01')
                            }
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover> */}
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="w-1/3 px-1">
                <FormField
                  control={form.control}
                  name="cfrmFbActDate"
                  render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel className="text-md font-bold">
                        အကြံပြုတိုင်ကြားချက်ဖြေရှင်းရက်စွဲ
                      </FormLabel>
                      <FormControl>
                        <Input
                          className="block"
                          {...field}
                          type="date"
                          max={new Date().toISOString().split('T')[0]}
                          value={
                            form.getValues('cfrmFbActDate')
                              ? toYYYYMMDDFormat(
                                  form.getValues('cfrmFbActDate') + ''
                                )
                              : ''
                          }
                        />
                      </FormControl>
                      {/* <Popover>
                        <PopoverTrigger asChild>
                          <FormControl>
                            <Button
                              variant={'outline'}
                              className={cn(
                                ' pl-3 text-left font-normal',
                                !field.value && 'text-muted-foreground'
                              )}
                            >
                              {field.value ? (
                                format(field.value, 'PPP')
                              ) : (
                                <span>Pick a date</span>
                              )}
                              <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={new Date(field.value)}
                            onSelect={field.onChange}
                            disabled={(date: any) =>
                              date > new Date() || date < new Date('1900-01-01')
                            }
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover> */}
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="w-1/3 px-1">
                <FormField
                  control={form.control}
                  name="cfrmFbComplaint"
                  render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel className="text-md font-bold">
                        အကြံပြုတိုင်ကြားချက်၏လက်ရှိအခြေနေ
                      </FormLabel>

                      <Select
                        onValueChange={(value) => {
                          form.setValue('cfrmFbComplaint', +value);
                          setComplaint(+value);
                        }}
                        value={form.getValues('cfrmFbComplaint') + ''}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="-" />
                        </SelectTrigger>
                        <SelectContent>
                          {cfrmFbComplaintOptions.map((row: any) => (
                            <SelectItem key={row.value} value={row.value}>
                              {row.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {/* <Popover>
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
                                ? cfrmFbComplaintOptions.find(
                                    (row: any) => row.value === field.value
                                  )?.label
                                : '-'}
                              <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-[200px] p-0">
                          <Command>
                            <CommandInput />
                            <CommandList>
                              <CommandEmpty>No found.</CommandEmpty>
                              <CommandGroup>
                                {cfrmFbComplaintOptions.map((row: any) => (
                                  <CommandItem
                                    value={row.label}
                                    key={row.value}
                                    onSelect={() => {
                                      form.setValue(
                                        'cfrmFbComplaint',
                                        row.value
                                      );
                                      setComplaint(row.value);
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
                      </Popover> */}
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              {complaint == 2 && (
                <div className="w-1/3 px-1">
                  <FormField
                    control={form.control}
                    name="cfrmFbComplaintPending"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-md font-bold">
                          လုပ်ဆောင်နေဆဲအချက်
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
              {complaint == 4 && (
                <div className="w-1/3 px-1">
                  <FormField
                    control={form.control}
                    name="cfrmFbComplainOther"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-md font-bold">
                          အခြား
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
              <div className="w-1/3 px-1">
                <FormField
                  control={form.control}
                  name="cfrmFbReslDate"
                  render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel className="text-md font-bold">
                        တုံပြန်ဖြေရှင်းရက်စွဲ
                      </FormLabel>
                      <FormControl>
                        <Input
                          className="block"
                          {...field}
                          type="date"
                          max={new Date().toISOString().split('T')[0]}
                          value={
                            form.getValues('cfrmFbReslDate')
                              ? toYYYYMMDDFormat(
                                  form.getValues('cfrmFbReslDate')
                                )
                              : ''
                          }
                        />
                      </FormControl>
                      {/* <Popover>
                        <PopoverTrigger asChild>
                          <FormControl>
                            <Button
                              variant={'outline'}
                              className={cn(
                                ' pl-3 text-left font-normal',
                                !field.value && 'text-muted-foreground'
                              )}
                            >
                              {field.value ? (
                                format(field.value, 'PPP')
                              ) : (
                                <span>Pick a date</span>
                              )}
                              <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={new Date(field.value)}
                            onSelect={field.onChange}
                            disabled={(date: any) =>
                              date > new Date() || date < new Date('1900-01-01')
                            }
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover> */}
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="w-1/3 px-1">
                <FormField
                  control={form.control}
                  name="cfrmFbType1"
                  render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel className="text-md font-bold">
                        အကြံပြုချက် သို့မဟုတ် တိုင်ကြားချက်ပုံစံ
                      </FormLabel>
                      <Select
                        onValueChange={(value) => {
                          form.setValue('cfrmFbType1', +value);
                        }}
                        value={form.getValues('cfrmFbType1') + ''}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="-" />
                        </SelectTrigger>
                        <SelectContent>
                          {cfrmFbType1Options.map((row: any) => (
                            <SelectItem key={row.value} value={row.value}>
                              {row.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {/* <Popover>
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
                                ? cfrmFbType1Options.find(
                                    (row: any) => row.value === field.value
                                  )?.label
                                : '-'}
                              <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-[200px] p-0">
                          <Command>
                            <CommandInput />
                            <CommandList>
                              <CommandEmpty>No found.</CommandEmpty>
                              <CommandGroup>
                                {cfrmFbType1Options.map((row: any) => (
                                  <CommandItem
                                    value={row.label}
                                    key={row.value}
                                    onSelect={() => {
                                      form.setValue('cfrmFbType1', row.value);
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
                      </Popover> */}
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="w-1/3 px-1">
                <FormField
                  control={form.control}
                  name="cfrmFbType2"
                  render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel className="text-md font-bold">
                        အကြံပြုတိုင်ကြားချက် အမျိုးအစား
                      </FormLabel>
                      <Select
                        onValueChange={(value) => {
                          form.setValue('cfrmFbType2', +value);
                        }}
                        value={form.getValues('cfrmFbType2') + ''}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="-" />
                        </SelectTrigger>
                        <SelectContent>
                          {cfrmFbType2Options.map((row: any) => (
                            <SelectItem key={row.value} value={row.value}>
                              {row.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>

                      {/* <Popover>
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
                                ? cfrmFbType2Options.find(
                                    (row: any) => row.value === field.value
                                  )?.label
                                : '-'}
                              <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-[200px] p-0">
                          <Command>
                            <CommandInput />
                            <CommandList>
                              <CommandEmpty>No found.</CommandEmpty>
                              <CommandGroup>
                                {cfrmFbType2Options.map((row: any) => (
                                  <CommandItem
                                    value={row.label}
                                    key={row.value}
                                    onSelect={() => {
                                      form.setValue('cfrmFbType2', row.value);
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
                      </Popover> */}
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="w-1/3 px-1">
                <FormField
                  control={form.control}
                  name="cfrmFbType3"
                  render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel className="text-md font-bold">
                        အကြံပြုတိုင်ကြားချက် အမျိုးအစား
                      </FormLabel>
                      <Select
                        onValueChange={(value) => {
                          form.setValue('cfrmFbType3', +value);
                          setSelectedCfrmFbType3(+value);
                        }}
                        value={form.getValues('cfrmFbType3') + ''}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="-" />
                        </SelectTrigger>
                        <SelectContent>
                          {cfrmFbType3Options.map((row: any) => (
                            <SelectItem key={row.value} value={row.value}>
                              {row.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {/* <Popover>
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
                                ? cfrmFbType3Options.find(
                                    (row: any) => row.value === field.value
                                  )?.label
                                : '-'}
                              <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-[200px] p-0">
                          <Command>
                            <CommandInput />
                            <CommandList>
                              <CommandEmpty>No found.</CommandEmpty>
                              <CommandGroup>
                                {cfrmFbType3Options.map((row: any) => (
                                  <CommandItem
                                    value={row.label}
                                    key={row.value}
                                    onSelect={() => {
                                      form.setValue('cfrmFbType3', row.value);
                                      setSelectedCfrmFbType3(row.value);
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
                      </Popover> */}
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              {selectedCfrmFbType3 == 4 && (
                <div className="w-1/3 px-1">
                  <FormField
                    control={form.control}
                    name="cfrmFbPersonOther"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-md font-bold">
                          အခြားအကြံပြုစာပေးသူ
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

              <div className="w-1/3 px-1">
                <FormField
                  control={form.control}
                  name="cfrmFbReslPerson"
                  render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel className="text-md font-bold">
                        တုံ့ပြန်ဖြေရှင်းချက်ပေးလိုက်သောသူများ
                      </FormLabel>
                      <Select
                        onValueChange={(value) => {
                          form.setValue('cfrmFbReslPerson', +value);
                        }}
                        value={form.getValues('cfrmFbReslPerson') + ''}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="-" />
                        </SelectTrigger>
                        <SelectContent>
                          {personCat1Options.map((row: any) => (
                            <SelectItem key={row.value} value={row.value}>
                              {row.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {/* <Popover>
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
                                ? personCat1Options.find(
                                    (row: any) => row.value === field.value
                                  )?.label
                                : '-'}
                              <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-[200px] p-0">
                          <Command>
                            <CommandInput />
                            <CommandList>
                              <CommandEmpty>No found.</CommandEmpty>
                              <CommandGroup>
                                {personCat1Options.map((row: any) => (
                                  <CommandItem
                                    value={row.label}
                                    key={row.value}
                                    onSelect={() => {
                                      form.setValue(
                                        'cfrmFbReslPerson',
                                        row.value
                                      );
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
                      </Popover> */}
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="w-1/3 px-1">
                <FormField
                  control={form.control}
                  name="cfrmFbRespMeth"
                  render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel className="text-md font-bold">
                        တုံ့ပြန်ဖြေရှင်းချက်ပေးသောနည်းလမ်းများ
                      </FormLabel>
                      <Select
                        onValueChange={(value) => {
                          form.setValue('cfrmFbRespMeth', +value);
                        }}
                        value={form.getValues('cfrmFbRespMeth') + ''}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="-" />
                        </SelectTrigger>
                        <SelectContent>
                          {cfrmFbPersonCat2Options.map((row: any) => (
                            <SelectItem key={row.value} value={row.value}>
                              {row.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {/* <Popover>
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
                                ? cfrmFbPersonCat2Options.find(
                                    (row: any) => row.value === field.value
                                  )?.label
                                : '-'}
                              <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-[200px] p-0">
                          <Command>
                            <CommandInput />
                            <CommandList>
                              <CommandEmpty>No found.</CommandEmpty>
                              <CommandGroup>
                                {cfrmFbPersonCat2Options.map((row: any) => (
                                  <CommandItem
                                    value={row.label}
                                    key={row.value}
                                    onSelect={() => {
                                      form.setValue(
                                        'cfrmFbRespMeth',
                                        row.value
                                      );
                                      setRespMethO(row.value);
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
                      </Popover> */}
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              {respMethO == 4 && (
                <div className="w-1/3 px-1">
                  <FormField
                    control={form.control}
                    name="cfrmFbRespMethO"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-md font-bold">
                          အခြား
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

              <div className="w-1/3 px-1 ">
                <FormField
                  control={form.control}
                  name="cfrmFbReslAct"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-md font-bold">
                        တုံ့ပြန်ဖြေရှင်းပေးလိုက်သောဆောင်ရွက်ပုံအသေးစိတ်
                      </FormLabel>
                      <FormControl>
                        <Input className="resize-none" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="w-1/3 px-1 ">
                <FormField
                  control={form.control}
                  name="cfrmFbRecPerson"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-md font-bold">
                        မှတ်တမ်းတင်/ထိန်းသိမ်းသူများ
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
        {/* end flex container */}
        {children}
      </form>
    </Form>
  );
}
