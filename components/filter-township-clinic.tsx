'use client';
import * as React from 'react';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { MultiSelect } from '@/components/multi-select';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { getDonorNameFromLocal, getProjectNameFromLocal } from '@/lib/utils';

export default function FilterTownshipClinic({ townships, clinics }: any) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [selectedTownships, setSelectedTownships] = React.useState<string[]>(
    []
  );
  const [selectedClinics, setSelectedClinics] = React.useState<string[]>([]);
  const [filterBy, setFilterBy] = React.useState('');
  // Update query string
  React.useEffect(() => {
    const newSearchParams = new URLSearchParams(searchParams);
    if (filterBy === 'all') {
      newSearchParams.delete('townships');
      newSearchParams.delete('clinics');
    }

    if (filterBy === 'township' && selectedTownships.length) {
      newSearchParams.set('townships', selectedTownships.join(','));
    } else {
      newSearchParams.delete('townships');
    }
    if (filterBy === 'clinic' && selectedClinics.length) {
      newSearchParams.set('clinics', selectedClinics.join(','));
    } else {
      newSearchParams.delete('clinics');
    }

    router.replace(`${pathname}?${newSearchParams.toString()}`, {
      scroll: false,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedTownships, selectedClinics, filterBy]);

  return (
    <>
      <div className="flex gap-x-1">
        <Select onValueChange={setFilterBy}>
          <SelectTrigger className="w-[180px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>Select Type</SelectLabel>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="township">Township</SelectItem>
              <SelectItem value="clinic">Clinic</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>

        {filterBy === 'township' && (
          <MultiSelect
            options={townships}
            onValueChange={setSelectedTownships}
            defaultValue={selectedTownships}
            variant="inverted"
            // animation={1}
            maxCount={3}
          />
        )}

        {filterBy === 'clinic' && (
          <MultiSelect
            options={clinics}
            onValueChange={setSelectedClinics}
            defaultValue={selectedClinics}
            placeholder="Select Clinic"
            variant="inverted"
            // animation={1}
            maxCount={3}
          />
        )}
      </div>
    </>
  );
}
