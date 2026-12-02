'use client';

import { getSession, signIn, useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { CheckCircle } from 'lucide-react';
import { toast } from 'sonner';
import { z } from 'zod';
import { getLabelFromOptionByValue, getLocalstoreValue } from '@/lib/utils';
import { storeCookie } from '@/lib/serverUtils';
import Image from 'next/image';
const imageStyle = {
  borderRadius: '50%',
  border: '1px solid #fff',
  display: 'block',
  margin: '0 auto',
};
const FormSchema = z.object({
  username: z.string({
    message: 'Enter User Name',
  }),
  password: z.string().min(6, {
    message: 'Password must be at least 6 characters.',
  }),
});

type FormData = z.infer<typeof FormSchema>;
export default function LoginMultiStepComponent({ projects }: any) {
  const router = useRouter();
  const form = useForm({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      username: '',
      password: '',
    },
  });

  const onSubmit = async (data: FormData) => {
    const { username, password } = data;

    try {
      const response: any = await signIn('credentials', {
        username,
        password,
        redirect: false,
      });

      if (!response?.error) {
        // router.push('/');
        handleNext();
        // router.refresh();
      }

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      // Process response here
      if (response.error) {
        const inactive = String(response.error)
          .toLowerCase()
          .includes('inactive');
        toast.error(
          inactive ? 'This account is inactive' : 'Login failed'
        );
      } else {
        localStorage.setItem('username', username);
        toast.success('welcome back!');
      }
    } catch (error: any) {
      toast.error('Login failed!');
      console.error('Login Failed:', error);
    }
  };
  const [step, setStep] = useState(1);
  const [selectedProject, setSelectedProject] = useState('');
  // const [selectedDonor, setSelectedDonor] = useState('');

  const handleNext = async () => {
    if (step === 2) {
      await storeCookie('projectId', selectedProject);
      await storeCookie(
        'projectName',
        getLabelFromOptionByValue(projects, selectedProject)
      );
      // await storeCookie('donorId', selectedDonor);

      // // Make an API call to set project and donor
      if (typeof window !== 'undefined') {
        await localStorage.setItem('project', selectedProject);
        // await localStorage.setItem('donor', selectedDonor);

        await localStorage.setItem(
          'projectName',
          getLabelFromOptionByValue(projects, selectedProject)
        );
        // await localStorage.setItem(
        //   'donorName'
        // getLabelFromOptionByValue(donors, selectedDonor)
        // );
      }
    }
    if (step == 3) {
      router.push('/dashboard');
      // router.refresh();
    }
    setStep(step + 1);
  };

  const handleBack = () => {
    setStep(step - 1);
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <Form {...form}>
            <form
              method="post"
              onSubmit={(event) => {
                event.preventDefault();
                void form.handleSubmit(onSubmit)(event);
              }}
            >
              <Image
                style={imageStyle}
                className="relative dark:drop-shadow-[0_0_0.3rem_#ffffff70] dark:invert"
                src="/kdhw_logo.png"
                alt="KDHW Logo"
                width={150}
                height={30}
              />

              <Card className="w-[300px] max-w-sm mt-4">
                <CardHeader>
                  <CardTitle className="text-2xl text-center">Login</CardTitle>
                </CardHeader>
                <CardContent className="grid gap-4">
                  <div className="grid gap-2">
                    <FormField
                      control={form.control}
                      name="username"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-md font-bold">
                            User Name
                          </FormLabel>
                          <FormControl>
                            <Input
                              // className="text-black"

                              {...field}
                              type="text"
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                  </div>
                  <div className="grid gap-2">
                    <FormField
                      control={form.control}
                      name="password"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-md font-bold">
                            Password
                          </FormLabel>
                          <FormControl>
                            <Input
                              // className="text-black"

                              {...field}
                              type="password"
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                  </div>
                </CardContent>
                <CardFooter>
                  <Button
                    type="submit"
                    className="w-full"
                    disabled={form.formState.isSubmitting}
                  >
                    {form.formState.isSubmitting ? 'loading....' : 'Sign In'}
                  </Button>
                </CardFooter>
              </Card>
            </form>
          </Form>
        );
      case 2:
        return (
          <Card className="w-[350px]">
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
              {/* <Select onValueChange={setSelectedDonor}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a donor" />
                </SelectTrigger>
                <SelectContent className="max-h-[--radix-select-content-available-height]">
                  {donors.map((donor: any) => (
                    <SelectItem key={donor.value} value={donor.value}>
                      {donor.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select> */}
            </CardContent>
            <CardFooter className="flex justify-end gap-3 pt-2">
              <Button variant="outline" onClick={handleBack}>
                Back
              </Button>
              <Button onClick={handleNext} disabled={!selectedProject}>
                Next
              </Button>
            </CardFooter>
          </Card>
        );
      case 3:
        return (
          <Card className="w-[350px]">
            <CardHeader>
              <CardTitle>Setup Complete</CardTitle>
              <CardDescription>You are all set to use the app!</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center">
              <CheckCircle className="w-16 h-16 text-green-500 mb-4" />
              <p className="text-center">
                {/* Logged in as: <strong>{username}</strong> */}
                <br />
                Project: <strong>{getLocalstoreValue('projectName')}</strong>
                {/* <br /> */}
                {/* Donor: <strong>{getLocalstoreValue('donorName')}</strong> */}
              </p>
            </CardContent>
            <CardFooter>
              <Button className="w-full" onClick={handleNext}>
                Enter App
              </Button>
            </CardFooter>
          </Card>
        );
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      {renderStep()}
    </div>
  );
}
