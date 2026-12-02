'use client';
import { useState } from 'react';

import useSWR from 'swr';
import axios from 'axios';
import { Input } from '@/components/ui/input';
import { Shell } from '@/components/shell';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import FilterTownshipClinic from '@/components/filter-township-clinic';
import { useSearchParams } from 'next/navigation';
import {
  exportExcel,
  getLocalstoreValue,
  v2ExportExcel,
  v3ExportExcel,
} from '@/lib/utils';

const fetcher = (url: string) => axios.get(url).then((res) => res.data);
export function SimpleGmExportPage({ townships, clinics }: any) {
  const [searchTerm, setSearchTerm] = useState('');
  const projectId = getLocalstoreValue('project') + '';
  const projectName = getLocalstoreValue('projectName') + '';
  const [searchFrom, setSearchFrom] = useState('');
  const [searchTo, setSearchTo] = useState('');
  const isExportDisabled = !searchTerm.trim() && (!searchFrom || !searchTo);
  const [searchUrl, setSearchUrl] = useState('');
  const searchParams = useSearchParams();
  // Build the API URL dynamically based on the search term
  // let { data, error, isLoading } = useSWR(
  //   searchUrl ? `/api/v2/export_excel_gm?${searchUrl}&count=true` : null,
  //   fetcher
  // );

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };
  const handleInputFrom = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchFrom(e.target.value);
  };
  const handleInputTo = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTo(e.target.value);
  };
  const handleSearch = async () => {
    //create search url
    const params = [];
    const townships = searchParams.get('townships') ?? '';
    const clinics = searchParams.get('clinics') ?? '';
    if (searchTerm) params.push(`search=${searchTerm}`);
    if (searchFrom) params.push(`from=${searchFrom}`);
    if (searchTo) params.push(`to=${searchTo}`);
    if (townships) params.push(`townships=${townships}`);
    if (clinics) params.push(`clinics=${clinics}`);
    params.push(`projects=${projectId}`);
    setSearchUrl(params.join('&'));
    ////console.log(`Generated URL: ${params.join('&')}`);
    await exportExcel(`/api/exportGM?${params.join('&')}`, 'gms');
    // await v2ExportExcel(
    //   `/api/v2/exp_gm?${params.join('&')}`,
    //   `GMS_${searchFrom}_${searchTo}`
    // );

    // await v3ExportExcel(
    //   `/api/v2/export_excel_gm?${params.join('&')}`,
    //   `GMS_${searchFrom}_${searchTo}`
    // );
  };
  return (
    <>
      <Shell className="gap-3">
        <h1 className="text-xl text-center font-bold">GM Export</h1>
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
            ProjectName
            <Input
              value={projectName ?? ''}
              className="search-input"
              disabled
            />
          </Label>
          <Label>
            Types
            <FilterTownshipClinic
              townships={townships}
              clinics={clinics}
            ></FilterTownshipClinic>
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
        {/* {isLoading && <p>Loading...</p>}
        {error && <p>Error fetching data.</p>}

        {data && <p className="text-center">{data.count} Records Download</p>} */}
      </Shell>
    </>
  );
}
