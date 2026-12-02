'use client';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { useState } from 'react';

import useSWR, { mutate } from 'swr';
import axios from 'axios';
import { toYYYYMMDDFormat } from '@/lib/utils';
import { Edit, Trash2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Shell } from '@/components/shell';
import Link from 'next/link';
import { cfrmFbPersonOptions, sexOptions } from '@/lib/constants';
import { Button } from '@/components/ui/button';
import { useDebouncedCallback } from 'use-debounce';
import { deleteCfrm } from '../_lib/actions';
import { toast } from 'sonner';
const fetcher = (url: string) => axios.get(url).then((res) => res.data);
export function SimpleCfrmPage() {
  const [searchTerm, setSearchTerm] = useState('');

  // Build the API URL dynamically based on the search term
  const { data, error, isLoading } = useSWR(
    searchTerm ? `/api/cfrms?search=${searchTerm}` : null,
    fetcher
  );

  const handleInputChange = useDebouncedCallback((term) => {
    ////console.log(`Searching... ${term}`);
    setSearchTerm(term);
  }, 500);
  const [isDeleting, setIsDeleting] = useState(false);
  const handleDelete = async (id: string) => {
    try {
      setIsDeleting(true);
      ////console.log(`Deleting ID: ${id}`);

      const { error } = await deleteCfrm({ id });

      if (error) {
        toast.error('Failed to delete record');
        //console.error('Delete error:', error);
      } else {
        toast.success('Deleted successfully');

        // Optimistically remove the record from local cache
        mutate(
          searchTerm ? `/api/cfrms?search=${searchTerm}` : null,
          (currentData: any) => {
            if (!currentData) return currentData;
            return currentData.filter((item: any) => item.id !== id);
          },
          false // false = do not revalidate yet (optional)
        );

        // handleSearch(); // Optionally refetch from API
      }
    } catch (err) {
      toast.error('Something went wrong');
      //console.error('❗ Unexpected error:', err);
    } finally {
      setIsDeleting(false);
    }
  };
  return (
    <>
      <Shell className="gap-2">
        <h1 className="text-xl text-center font-bold">CFRM Infomation</h1>
        <Input
          type="text"
          placeholder="Search..."
          // value={searchTerm}
          onChange={(e) => {
            handleInputChange(e.target.value);
          }}
          className="search-input"
        />
        {isLoading && <p>Loading...</p>}
        {error && <p>Error fetching data.</p>}

        {data && (
          <Table>
            {/* <TableCaption>A list of your recent invoices.</TableCaption> */}
            <TableHeader>
              <TableRow className="bg-primary">
                <TableHead className="font-bold text-black-500">
                  အကြံပြုစာအမှတ်စဉ်
                </TableHead>
                <TableHead className="font-bold text-black-500">
                  အကြံပြုစာပေးသူ
                </TableHead>
                <TableHead className="font-bold text-black-500">Date</TableHead>
                <TableHead className="font-bold text-black-500">Sex</TableHead>
                <TableHead className="font-bold text-black-500">Age</TableHead>

                <TableHead className="font-bold text-black-500">
                  Village
                </TableHead>
                <TableHead className="font-bold text-black-500">
                  Division
                </TableHead>
                <TableHead className="font-bold text-black-500">
                  Project
                </TableHead>
                <TableHead className="font-bold text-black-500">
                  Organization
                </TableHead>
                <TableHead className="font-bold text-black-500">Edit</TableHead>
                <TableHead className="font-bold text-black-500">
                  Delete
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((item: any) => (
                <TableRow key={item.id}>
                  {/* <TableCell className="font-medium">{item.regId}</TableCell> */}
                  <TableCell className="font-medium">
                    {item?.cfrmRegCode}
                  </TableCell>

                  <TableCell>{getPerson(item)}</TableCell>

                  <TableCell>{toYYYYMMDDFormat(item.cfrmFbDate)}</TableCell>

                  <TableCell>
                    {sexOptions.find(
                      (option: any) => option.value == item.cfrmFbSex
                    )?.label || 'Unknown'}
                  </TableCell>

                  <TableCell>{item.cfrmFbAge}</TableCell>
                  <TableCell>{item.village?.villageName}</TableCell>
                  <TableCell>
                    {item.village?.township?.division?.divName}
                  </TableCell>
                  <TableCell>{item.project?.projectName}</TableCell>
                  <TableCell>{item.organization?.orgShortName}</TableCell>

                  <TableCell>
                    <Link
                      className="w-full"
                      href={'/cfrms/' + item.id + '/edit'}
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

function getPerson(item: any) {
  let fbPerson: any = '';

  if (item.cfrmFbPerson == 4) {
    fbPerson = item.cfrmFbPersonOther;
  }
  if (item.cfrmFbPerson < 4) {
    fbPerson =
      cfrmFbPersonOptions.find(
        (option: any) => option.value == item.cfrmFbPerson
      )?.label || 'Unknow';
  }

  return (
    <div className="flex w-[6.25rem] items-center">
      <span>{fbPerson}</span>
    </div>
  );
}
