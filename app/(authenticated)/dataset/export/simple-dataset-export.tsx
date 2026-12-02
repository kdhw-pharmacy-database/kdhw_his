'use client';
import { useState } from 'react';

import { Input } from '@/components/ui/input';
import { Shell } from '@/components/shell';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useSearchParams } from 'next/navigation';
import { exportExcelMultiSheet } from '@/lib/utils';
import FilterProjectTownshipClinic from '@/components/filter-township-clinic-project';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export function SimpleDataSetExportPage({
  projects,
  townships,
  clinics,
  currentProjectId,
}: any) {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchFrom, setSearchFrom] = useState('');
  const [searchTo, setSearchTo] = useState('');
  const [option, setOption] = useState<'providedDate' | 'insertedDate'>(
    'providedDate'
  );
  const [isExporting, setIsExporting] = useState(false);
  const isExportDisabled = !searchTerm.trim() && (!searchFrom || !searchTo);
  const [searchUrl, setSearchUrl] = useState('');
  const searchParams = useSearchParams();

  const handleInputFrom = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchFrom(e.target.value);
  };
  const handleInputTo = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTo(e.target.value);
  };
  const getExportFilename = () => {
    if (searchParams.has('townships')) return 'AllExports_by_township';
    if (searchParams.has('projects')) return 'AllExports_by_project';
    if (searchParams.has('clinics')) return 'AllExports_by_clinic';
    return 'AllExports';
  };
  const handleSearch = async () => {
    //create search url
    const params = [];
    const projects = searchParams.get('projects') ?? '';
    const townships = searchParams.get('townships') ?? '';
    const clinics = searchParams.get('clinics') ?? '';
    if (searchFrom) params.push(`from=${searchFrom}`);
    if (searchTo) params.push(`to=${searchTo}`);
    if (projects) params.push(`projects=${projects}`);
    if (townships) params.push(`townships=${townships}`);
    if (clinics) params.push(`clinics=${clinics}`);
    params.push(`option=${option}`);
    setSearchUrl(params.join('&'));
    // ////console.log(`Generated URL: ${params.join('&')}`);

    const shouldIncludeExtraSheets =
      // projects.includes('P-990') ||
      currentProjectId === 'P-990' ||
      ['KDHW-160', 'TNTH-001', 'KDHW-159'].some((code) =>
        clinics.includes(code)
      );
    ////console.log('Include Extra Sheets:', shouldIncludeExtraSheets);
    const exports = [
      { url: `/api/exportPatient?${params.join('&')}`, sheetName: 'REG' },
      { url: `/api/exportANC?${params.join('&')}`, sheetName: 'ANC' },
      { url: `/api/exportPNC?${params.join('&')}`, sheetName: 'PNC' },
      { url: `/api/exportDeli?${params.join('&')}`, sheetName: 'Delivery' },
      { url: `/api/exportFP?${params.join('&')}`, sheetName: 'FP' },
      { url: `/api/exportGM?${params.join('&')}`, sheetName: 'GM' },
      { url: `/api/exportRH?${params.join('&')}`, sheetName: 'RH' },
      ...(shouldIncludeExtraSheets
        ? [
          { url: `/api/exportIPD?${params.join('&')}`, sheetName: 'IPD' },
          {
            url: `/api/exportMEDOPD?${params.join('&')}`,
            sheetName: 'MEDOPD',
          },
          {
            url: `/api/exportSURGOPD?${params.join('&')}`,
            sheetName: 'SURGOPD',
          },
          // { url: `/api/exportCFRM?${params.join('&')}`, sheetName: 'CFRM' },
        ]
        : []),
      { url: `/api/exportLab?${params.join('&')}`, sheetName: 'LAB' },
    ];
    setIsExporting(true); // Disable button while exporting
    try {
      ///dataset/export?townships=Tachileik%2CMaehongsong - AllExports_by_township
      ///dataset/export?projects=P-001 - AllExports_by_project
      ///dataset/export?clinics=KDHW-003 - AllExports_by_clinic
      // dataset/export - AllExports
      // Now call the export function with the dynamic filename

      const filename = getExportFilename();
      await exportExcelMultiSheet(exports, filename);
      // await exportExcelMultiSheet(exports, 'AllExports'); // Call your export function // to modify filename as needed
    } catch (error) {
      //console.error('Export failed:', error);
    } finally {
      setIsExporting(false); // Re-enable button after export
    }
    // exportExcelMultiSheet(exports, 'AllExports');
  };
  return (
    <>
      <Shell className="gap-6">
        <h1 className="text-xl text-center font-bold">Dataset Export</h1>
        <div className="flex gap-6  items-center justify-center">
          <Label>
            Date Type
            <Select
              value={option}
              onValueChange={(val) => setOption(val as any)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select filter" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="providedDate">Provided Date</SelectItem>
                <SelectItem value="insertedDate">Inserted Date</SelectItem>
              </SelectContent>
            </Select>
          </Label>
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
            <FilterProjectTownshipClinic
              projects={projects}
              townships={townships}
              clinics={clinics}
            />
          </Label>
          <Button
            variant={'default'}
            onClick={handleSearch}
            className="mt-3"
            type="submit"
            disabled={isExportDisabled || isExporting}
          >
            {isExporting ? 'Exporting...' : 'Export'}
          </Button>
        </div>
      </Shell>
    </>
  );
}
