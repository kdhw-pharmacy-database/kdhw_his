'use client';

import type { UseFormReturn } from 'react-hook-form';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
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
import type { MDSRFormValues } from '@/lib/validations/mdsr';
import { useEffect } from 'react';
import useSWR from 'swr';

const months = [
  { value: 1, label: 'January(Q1)' },
  { value: 2, label: 'February(Q1)' },
  { value: 3, label: 'March(Q1)' },
  { value: 4, label: 'April(Q2)' },
  { value: 5, label: 'May(Q2)' },
  { value: 6, label: 'June(Q2)' },
  { value: 7, label: 'July(Q3)' },
  { value: 8, label: 'August(Q3)' },
  { value: 9, label: 'September(Q3)' },
  { value: 10, label: 'October(Q4)' },
  { value: 11, label: 'November(Q4)' },
  { value: 12, label: 'December(Q4)' },
];

interface ReportInformationProps {
  form: UseFormReturn<MDSRFormValues>;
}
const fetcher = (url: string) => fetch(url).then((res) => res.json());
export function ReportInformation({ form }: ReportInformationProps) {
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 5 }, (_, i) => currentYear - 2 + i);

  const {
    data: projects,
    error: projectsError,
    isLoading: projectsIsLoading,
  } = useSWR(`/api/projects`, fetcher);

  // let projectName = 'NONE';
  // useEffect(() => {
  //   let storedProjectName = localStorage.getItem('projectName');
  //   if (storedProjectName) {
  //     projectName = storedProjectName;
  //   }
  // }, []);

  return (
    <Accordion type="single" collapsible defaultValue="report-info">
      <AccordionItem value="report-info" className="rounded-lg border bg-card px-4 text-card-foreground shadow-[0_1px_2px_0_rgb(30_41_59/0.06),0_1px_3px_0_rgb(30_41_59/0.08)]">
        <AccordionTrigger className="text-lg font-semibold">
          ၁။ Report Informations
        </AccordionTrigger>
        <AccordionContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-4">
            <FormField
              control={form.control}
              name="year"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    Reported for (Year){' '}
                    <span className="text-destructive">*</span>
                  </FormLabel>
                  <Select
                    onValueChange={(value) =>
                      field.onChange(Number.parseInt(value))
                    }
                    value={field.value?.toString()}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select year" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {years.map((year) => (
                        <SelectItem key={year} value={year.toString()}>
                          {year}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="month"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    Reported for (Month, Quarter){' '}
                    <span className="text-destructive">*</span>
                  </FormLabel>
                  <Select
                    onValueChange={(value) =>
                      field.onChange(Number.parseInt(value))
                    }
                    value={field.value?.toString()}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select month" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {months.map((month) => (
                        <SelectItem
                          key={month.value}
                          value={month.value.toString()}
                        >
                          {month.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* <FormField
              control={form.control}
              name="projectId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Project</FormLabel>
                  <FormControl>
                    <Input {...field} disabled value={projectName} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            /> */}
            <FormField
              control={form.control}
              name="projectId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    Project <span className="text-destructive">*</span>
                  </FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    value={field.value}
                    disabled={projectsIsLoading}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue
                          placeholder={
                            projectsIsLoading ? 'Loading...' : 'Select project'
                          }
                        />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {projectsError && (
                        <SelectItem value="error" disabled>
                          Error loading projects
                        </SelectItem>
                      )}
                      {projects?.map((project: any) => (
                        <SelectItem key={project.value} value={project.value}>
                          {project.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
