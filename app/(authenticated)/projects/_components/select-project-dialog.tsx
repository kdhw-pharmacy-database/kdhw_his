'use client';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Skeleton } from '@/components/ui/skeleton';
import { storeCookie } from '@/lib/serverUtils';
import { getLabelFromOptionByValue } from '@/lib/utils';
import React, { useState } from 'react';
import useSWR from 'swr';
const fetcher = (...args: [RequestInfo, RequestInit?]): Promise<any> =>
  fetch(...args).then((res) => res.json());

export default function SelectAppProjectDialog() {
  const [selectedProject, setSelectedProject] = useState('');
  const [open, setOpen] = React.useState(true);
  const {
    data: projects,
    error: projectsError,
    isLoading: projectsIsLoading,
  } = useSWR('/api/projects', fetcher);

  if (projectsError) return <div>Failed to load initial data!</div>;

  // If the data is still being loaded, display a loading state
  if (projectsIsLoading) {
    return (
      <div>
        <div className="space-y-4">
          <Skeleton className="h-4 w-[150px]" />
          <Skeleton className="h-max w-full" />
        </div>
      </div>
    );
  }

  const handleNext = async () => {
    await storeCookie('projectId', selectedProject);
    await storeCookie(
      'projectName',
      getLabelFromOptionByValue(projects, selectedProject)
    );
    if (typeof window !== 'undefined') {
      await localStorage.setItem('project', selectedProject);
      await localStorage.setItem(
        'projectName',
        getLabelFromOptionByValue(projects, selectedProject)
      );
    }
  };
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {/* <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          Set
        </Button>
      </DialogTrigger> */}
      <DialogContent>
        <Card className="w-full">
          <CardHeader>
            <CardTitle>Choose Project</CardTitle>
            <CardDescription>
              Select the project you want to work on.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col space-y-3">
            <Select
              onValueChange={(value) => {
                setSelectedProject(value);
              }}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select a project" />
              </SelectTrigger>
              <SelectContent className="max-h-[--radix-select-content-available-height]">
                {projects.map((project: any) => (
                  <SelectItem key={project.value} value={project.value}>
                    {project.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </CardContent>
          <CardFooter className="flex justify-end">
            {/* <Button variant="outline" onClick={handleBack}>
                            Back
                          </Button> */}
            <Button onClick={handleNext} disabled={!selectedProject}>
              Next
            </Button>
          </CardFooter>
        </Card>
      </DialogContent>
    </Dialog>
  );
}
