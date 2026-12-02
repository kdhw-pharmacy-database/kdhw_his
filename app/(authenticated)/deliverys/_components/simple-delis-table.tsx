'use client';
import {
  Table,
  TableBody,
  TableCell,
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
import { toast } from 'sonner';
import { deleteDelivery } from '../_lib/actions';

const fetcher = (url: string) => axios.get(url).then((res) => res.data);
export function SimpleDeliPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchFrom, setSearchFrom] = useState('');
  const [searchTo, setSearchTo] = useState('');
  const isExportDisabled = !searchTerm.trim() && (!searchFrom || !searchTo);

  const [searchUrl, setSearchUrl] = useState('');

  // Build the API URL dynamically based on the search term
  let { data, error, isLoading } = useSWR(
    searchUrl ? `/api/delis?${searchUrl}` : null,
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
    if (searchTerm) params.push(`search=${searchTerm}`);
    if (searchFrom) params.push(`from=${searchFrom}`);
    if (searchTo) params.push(`to=${searchTo}`);
    setSearchUrl(params.join('&'));
    ////console.log(`Generated URL: ${searchUrl}`);
  };
  const [isDeleting, setIsDeleting] = React.useState(false);
  const handleDelete = async (id: string) => {
    try {
      setIsDeleting(true);
      ////console.log(`Deleting  ID: ${id}`);

      const { error } = await deleteDelivery({ id });

      if (error) {
        toast.error('Failed to delete record');
        console.error('❌ Delete error:', error);
      } else {
        toast.success('Deleted successfully');

        // Optimistically remove the record from local cache
        mutate(
          searchUrl ? `/api/delis?${searchUrl}` : null,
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
        <h1 className="text-xl text-center font-bold">DELIVERYS Infomation</h1>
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
                <TableHead className="font-bold text-black-500">P</TableHead>
                <TableHead className="font-bold text-black-500">A</TableHead>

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
                  <TableCell className="font-medium">
                    {item.deliRegId}
                  </TableCell>

                  <TableCell className="font-medium">{item.deliG}</TableCell>
                  <TableCell className="font-medium">{item.deliP}</TableCell>
                  <TableCell className="font-medium">{item.deliA}</TableCell>

                  <TableCell className="font-medium">
                    {toYYYYMMDDFormat(item?.deliProvidedDate)}
                  </TableCell>
                  <TableCell>{item?.patient?.regName}</TableCell>
                  <TableCell>
                    {calculateAge({
                      regDate: item?.patient.regDate,
                      regAge: item?.patient.regAge,
                      regAgeUnit: item?.patient.regAgeUnit,
                      providedDate: item?.deliProvidedDate,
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
                      href={'/deliverys/' + item.id + '/edit'}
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
