'use client';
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
import { use, useEffect, useRef, useState } from 'react';

import useSWR, { mutate } from 'swr';
import axios from 'axios';
import { calculateAge, toYYYYMMDDFormat } from '@/lib/utils';
import { Edit, Eye, Trash2, View } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Shell } from '@/components/shell';
import Link from 'next/link';
import { useDebouncedCallback } from 'use-debounce';
import { DeletePatientsDialog } from './delete-patient-dialog';
import { Button } from '@/components/ui/button';
import { deletePatient } from '../_lib/actions';
import { toast } from 'sonner';

const fetcher = (url: string) => axios.get(url).then((res) => res.data);
export function SimplePatientPage({ role }: any) {
  const [searchTerm, setSearchTerm] = useState('');
  const [showDeletePatientDialog, setShowDeletePatientDialog] = useState(false);
  // Build the API URL dynamically based on the search term
  const { data, error, isLoading } = useSWR(
    searchTerm.length > 4 ? `/api/patients/search/${searchTerm}` : null,
    fetcher
  );

  const handleInputChange = useDebouncedCallback((term) => {
    //console.log(`Searching... ${term}`);
    setSearchTerm(term);
  }, 500);
  const [isDeleting, setIsDeleting] = useState(false);
  const handleDelete = async (id: string) => {
    try {
      setIsDeleting(true);
      //console.log(`Deleting ID: ${id}`);

      const { error } = await deletePatient({ id });

      if (error) {
        toast.error('Failed to delete record');
        console.error('❌ Delete error:', error);
      } else {
        toast.success('Deleted successfully');

        // Optimistically remove the record from local cache
        mutate(
          searchTerm ? `/api/patients/search/${searchTerm}` : null,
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
      console.error('❗ Unexpected error:', err);
    } finally {
      setIsDeleting(false);
    }
  };
  // (term: string) => {
  //   //console.log(`Searching... ${term}`);
  //   setSearchTerm(term);

  // };
  return (
    <>
      <Shell className="gap-2">
        <h1 className="text-xl text-center font-bold">Register Infomation</h1>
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
                  RegID
                </TableHead>
                <TableHead className="font-bold text-black-500">
                  Registration Date
                </TableHead>
                <TableHead className="font-bold text-black-500">
                  Patient Name
                </TableHead>
                <TableHead className="font-bold text-black-500">Age</TableHead>
                <TableHead className="font-bold text-black-500">
                  Parent
                </TableHead>
                <TableHead className="font-bold text-black-500">
                  Address
                </TableHead>
                <TableHead className="font-bold text-black-500">
                  Village
                </TableHead>
                <TableHead className="font-bold text-black-500">
                  Organization
                </TableHead>
                <TableHead className="font-bold text-black-500">View</TableHead>
                <TableHead className="font-bold text-black-500">Edit</TableHead>
                {role != 'user' && (
                  <TableHead className="font-bold text-black-500">
                    Delete
                  </TableHead>
                )}
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((item: any) => (
                <TableRow key={item.regId}>
                  <TableCell className="font-medium">{item.regId}</TableCell>
                  <TableCell className="font-medium">
                    {toYYYYMMDDFormat(item?.regDate)}
                  </TableCell>
                  <TableCell>{item.regName}</TableCell>
                  <TableCell>
                    {calculateAge({
                      regDate: item.regDate,
                      regAge: item.regAge,
                      regAgeUnit: item.regAgeUnit,
                    }) +
                      calculateAge({
                        regDate: item.regDate,
                        regAge: item.regAge,
                        regAgeUnit: item.regAgeUnit,
                        isGetUnit: true,
                      })}
                  </TableCell>

                  <TableCell>{item.regFather + ',' + item.regMother}</TableCell>
                  <TableCell>{item.regAddress}</TableCell>
                  <TableCell>{item.village?.villageName}</TableCell>
                  <TableCell>{item.organization?.orgShortName}</TableCell>
                  <TableCell>
                    <Link className="w-full" href={'/patients/' + item.regId}>
                      <Eye className="w-4 h-4"></Eye>
                    </Link>
                  </TableCell>
                  <TableCell>
                    {item.organization?.orgShortName === 'KDHW' ? (
                      <Link
                        className="w-full"
                        href={'/patients/' + item.regId + '/edit'}
                      >
                        <Edit className="w-4 h-4"></Edit>
                      </Link>
                    ) : (
                      ''
                    )}
                  </TableCell>
                  {role != 'user' && (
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
                  )}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </Shell>
    </>
  );
}
