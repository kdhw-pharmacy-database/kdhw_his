'use client';

// import { useRouter, useSearchParams } from 'next/navigation';

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import React, { useState } from 'react';

import useSWR, { mutate } from 'swr';
import axios from 'axios';
import { calculateAge, toYYYYMMDDFormat } from '@/lib/utils';
import { Edit, Trash2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Shell } from '@/components/shell';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { deleteAnc } from '../_lib/actions';
import { toast } from 'sonner';

const fetcher = (url: string) => axios.get(url).then((res) => res.data);

export function SimpleAncPage() {
  // const router = useRouter();
  // const searchParams = useSearchParams();
  const [searchTerm, setSearchTerm] = useState('');
  const [searchFrom, setSearchFrom] = useState('');
  const [searchTo, setSearchTo] = useState('');
  const isExportDisabled = !searchTerm.trim() && (!searchFrom || !searchTo);
  const [searchUrl, setSearchUrl] = useState('');
  const [showConfirm, setShowConfirm] = React.useState(false);

  // Build the API URL dynamically based on the search term
  let { data, error, isLoading } = useSWR(
    searchUrl ? `/api/ancs?${searchUrl}` : null,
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

  // ✅ Sync initial state from URL query params
  // useEffect(() => {
  //   const term = searchParams.get('search') || '';
  //   const from = searchParams.get('from') || '';
  //   const to = searchParams.get('to') || '';

  //   setSearchTerm(term);
  //   setSearchFrom(from);
  //   setSearchTo(to);
  // }, [searchParams]);

  const handleSearch = () => {
    // const params = new URLSearchParams();

    // if (searchTerm) params.set('search', searchTerm);
    // if (searchFrom) params.set('from', searchFrom);
    // if (searchTo) params.set('to', searchTo);

    // // router.push(`?${params.toString()}`);
    const paramsSearch = [];
    if (searchTerm) paramsSearch.push(`search=${searchTerm}`);
    if (searchFrom) paramsSearch.push(`from=${searchFrom}`);
    if (searchTo) paramsSearch.push(`to=${searchTo}`);
    setSearchUrl(paramsSearch.join('&'));

    //console.log(`Generated URL: ${searchUrl}`);
    // //console.log('🔍 URL updated:', params.toString());
  };

  const [isDeleting, setIsDeleting] = React.useState(false);

  const handleDelete = async (id: string) => {
    try {
      setIsDeleting(true);
      //console.log(`Deleting ANC with ID: ${id}`);

      const { error } = await deleteAnc({ id });

      if (error) {
        toast.error('Failed to delete record');
        console.error('❌ Delete error:', error);
      } else {
        toast.success('Deleted successfully');

        // Optimistically remove the record from local cache
        mutate(
          searchUrl ? `/api/ancs?${searchUrl}` : null,
          (currentData: any) => {
            if (!currentData) return currentData;
            return currentData.filter((item: any) => item.id !== id);
          },
          false // false = do not revalidate yet (optional)
        );

        handleSearch(); // Optionally refetch from API
      }
    } catch (err) {
      toast.error('Something went wrong');
      console.error('❗ Unexpected error:', err);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <>
      <Shell className="gap-3">
        <h1 className="text-xl text-center font-bold">ANCS Infomation</h1>
        <div className="flex gap-2 items-center justify-center">
          <Label>
            Reg ID
            <Input
              type="text"
              placeholder="Reg ID ..."
              value={searchTerm}
              onChange={handleInputChange}
              className="search-input "
            />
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

          <Button
            variant={'default'}
            onClick={handleSearch}
            className="mt-3"
            type="submit"
            disabled={isExportDisabled}
          >
            Search
          </Button>
        </div>
        {isLoading && <p>Loading...</p>}
        {error && <p>Error fetching data.</p>}

        {data && (
          <Table>
            {/* <TableCaption>A list of your recent invoices.</TableCaption> */}
            <TableHeader>
              <TableRow className="bg-primary">
                <TableHead className="font-bold text-black-500">
                  RegID
                </TableHead>

                <TableHead className="font-bold text-black-500">G</TableHead>
                <TableHead className="font-bold text-black-500">p</TableHead>
                <TableHead className="font-bold text-black-500">A</TableHead>
                <TableHead className="font-bold text-black-500">GP</TableHead>

                <TableHead className="font-bold text-black-500">
                  Provided Date
                </TableHead>
                <TableHead className="font-bold text-black-500">
                  Patient Name
                </TableHead>
                <TableHead className="font-bold text-black-500">Age</TableHead>
                <TableHead className="font-bold text-black-500">
                  Village
                </TableHead>
                <TableHead className="font-bold text-black-500">
                  Clinic
                </TableHead>
                <TableHead className="font-bold text-black-500">
                  Organization
                </TableHead>
                <TableHead className="font-bold text-black-500">Edit</TableHead>
                <TableHead>Delete</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((item: any) => (
                <TableRow key={item.id}>
                  <TableCell className="font-medium">{item.anRegId}</TableCell>

                  <TableCell className="font-medium">{item.anG}</TableCell>
                  <TableCell className="font-medium">{item.anP}</TableCell>
                  <TableCell className="font-medium">{item.anA}</TableCell>
                  <TableCell className="font-medium">{item.anGp}</TableCell>

                  <TableCell className="font-medium">
                    {toYYYYMMDDFormat(item?.anProvidedDate)}
                  </TableCell>
                  <TableCell>{item?.patient?.regName}</TableCell>
                  <TableCell>
                    {calculateAge({
                      regDate: item?.patient.regDate,
                      regAge: item?.patient.regAge,
                      regAgeUnit: item?.patient.regAgeUnit,
                      providedDate: item?.anProvidedDate,
                      // useServiceAge: true,
                    }) +
                      calculateAge({
                        regDate: item?.patient.regDate,
                        regAge: item?.patient.regAge,
                        regAgeUnit: item?.patient.regAgeUnit,
                        isGetUnit: true,
                      })}
                  </TableCell>

                  <TableCell>{item.village?.villageName}</TableCell>
                  <TableCell>{item.clinic?.clnName}</TableCell>
                  <TableCell>{item.organization?.orgShortName}</TableCell>
                  <TableCell>
                    <Link
                      className="w-full"
                      href={'/ancs/' + item.id + '/edit'}
                    >
                      <Button variant="outline" size="icon">
                        <Edit className="w-4 h-4"></Edit>
                      </Button>
                    </Link>
                  </TableCell>
                  <TableCell>
                    <Button
                      key={item.id}
                      onClick={() => {
                        if (
                          window.confirm(
                            'Are you sure you want to delete this item?'
                          )
                        ) {
                          handleDelete(item.id);
                        }
                      }}
                      variant="outline"
                      size="icon"
                      disabled={isDeleting}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                    {/* <Button
                      key={item.id}
                      onClick={() => {
                        if (
                          window.confirm(
                            'Are you sure you want to delete this item?'
                          )
                        ) {
                          handleDelete(item.id);
                        }
                      }}
                      variant="outline"
                      size="icon"
                      disabled={isDeleting}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button> */}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </Shell>
    </>
  );
}
