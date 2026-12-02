'use client';
import { useState } from 'react';

import useSWR from 'swr';
import axios from 'axios';
import { Input } from '@/components/ui/input';
import { Shell } from '@/components/shell';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import FilterProjectClinic from '@/components/filter-project-clinic';
import { useSearchParams } from 'next/navigation';
import { exportExcel } from '@/lib/utils';

const fetcher = (url: string) => axios.get(url).then((res) => res.data);
export function SimplePatientExportPage({ projects, clinics }: any) {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchFrom, setSearchFrom] = useState('');
  const [searchTo, setSearchTo] = useState('');
  const isExportDisabled = !searchTerm.trim() && (!searchFrom || !searchTo);
  const [searchUrl, setSearchUrl] = useState('');
  const searchParams = useSearchParams();
  // Build the API URL dynamically based on the search term
  let { data, error, isLoading } = useSWR(
    searchUrl ? `/api/exportPatientOnly?${searchUrl}&count=true` : null,
    fetcher
  );

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };
  const handleInputFrom = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchFrom(e.target.value);
  };
  const handleInputTo = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTo(e.target.value);
  };
  const handleSearch = () => {
    //create search url
    const params = [];
    const projects = searchParams.get('projects') ?? '';
    const clinics = searchParams.get('clinics') ?? '';
    if (searchTerm) params.push(`search=${searchTerm}`);
    if (searchFrom) params.push(`from=${searchFrom}`);
    if (searchTo) params.push(`to=${searchTo}`);
    if (projects) params.push(`projects=${projects}`);
    if (clinics) params.push(`clinics=${clinics}`);
    setSearchUrl(params.join('&'));
    //console.log(`Generated URL: ${params.join('&')}`);
    exportExcel(`/api/exportPatientOnly?${params.join('&')}`, 'register');
  };
  return (
    <>
      <Shell className="gap-3">
        <h1 className="text-xl text-center font-bold">Export Register Only</h1>
        <div className="flex gap-2 items-center justify-center">
          {/* <Label>
            Reg ID
            <Input
              type="text"
              placeholder="Reg ID ..."
              value={searchTerm}
              onChange={handleInputChange}
              className="search-input "
            />
          </Label> */}
          <Label>
            From
            <Input
              type="date"
              max={new Date().toISOString().split('T')[0]}
              placeholder="From ..."
              value={searchFrom}
              onChange={handleInputFrom}
              className="search-input"
            />
          </Label>
          <Label>
            To
            <Input
              type="date"
              max={new Date().toISOString().split('T')[0]}
              placeholder="To ..."
              value={searchTo}
              onChange={handleInputTo}
              className="search-input"
            />
          </Label>
          <Label>
            Types
            <FilterProjectClinic
              projects={projects}
              clinics={clinics}
            ></FilterProjectClinic>
          </Label>
          <Button
            variant={'default'}
            onClick={handleSearch}
            className="mt-3"
            type="submit"
            disabled={isExportDisabled}
          >
            Export
          </Button>
        </div>
        {isLoading && <p>Loading...</p>}
        {error && <p>Error fetching data.</p>}

        {data && <p>{data.length} Records</p>}
      </Shell>
    </>
  );
}
