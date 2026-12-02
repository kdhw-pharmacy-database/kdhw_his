'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from '@/components/ui/table';

import { calculateAge } from '@/lib/utils';
import { ChevronLeft, Pencil } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const villageOrgProjFields = [
  { key: 'clnId', label: 'ID' },
  { key: 'clnName', label: 'Name' },
  { key: 'clnTsp', label: 'Township' },
  { key: 'ehoTsp', label: 'EHO Township' },
  { key: 'clnPop', label: 'Population' },
];

export default function VillageOrgProjDetailPage({ villageOrgProj }: any) {
  const router = useRouter();
  return (
    <>
      <div className="space-y-4 lg:w-1/2 md:1/2">
        <div className="flex justify-between">
          <Button variant="outline" onClick={() => router.back()} size="icon">
            <ChevronLeft />
          </Button>
          {/* <Link className="" href={'/villageOrgProjs/' + villageOrgProj.clnId + '/edit'}>
            <Button variant="outline" size="icon">
              <Pencil></Pencil>
            </Button>
          </Link> */}
        </div>
        <Card className="py-2 ">
          <CardHeader>
            <CardTitle>VillageOrgProj</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableBody>
                {villageOrgProjFields.map((field) => {
                  let value = villageOrgProj[field.key] || 'N/A';

                  return (
                    <TableRow key={field.key}>
                      <TableHead className="w-1/4">{field.label}</TableHead>
                      <TableCell className="w-3/4">{value}</TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
