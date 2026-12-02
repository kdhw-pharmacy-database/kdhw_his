'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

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
import {
  regMaritalOptions,
  regPlaceOptions,
  sexOptions,
  typeOfVisit,
} from '@/lib/constants';
import { calculateAge } from '@/lib/utils';
import { ChevronLeft, MoveLeft, Pencil } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'sonner';
import { recoverRecord } from '../_lib/actions';

function RecoverButton({
  service,
  id,
  regId,
}: {
  service:
    | 'patient'
    | 'anc'
    | 'delivery'
    | 'pnc'
    | 'fp'
    | 'rh'
    | 'gm'
    | 'medopd'
    | 'surgopd'
    | 'ipd';
  id: number;
  regId: string;
}) {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  return (
    <Button
      type="button"
      size="sm"
      variant="outline"
      className="h-7 border-red-300 bg-white text-red-700 hover:bg-red-50"
      disabled={pending}
      onClick={async () => {
        if (!window.confirm('Recover this record?')) return;
        setPending(true);
        const result = await recoverRecord({ service, id, regId });
        setPending(false);
        if (result.error) {
          toast.error(result.error);
          return;
        }
        toast.success('Record recovered');
        router.refresh();
      }}
    >
      {pending ? 'Recovering...' : 'Recover'}
    </Button>
  );
}

function deletedRow(status: number | null | undefined) {
  return Number(status) === 3
    ? 'bg-red-100 text-red-700 hover:bg-red-100'
    : undefined;
}

function hasDeleted(items: any[] | undefined, statusKey: string) {
  return items?.some((item) => Number(item?.[statusKey]) === 3);
}

const patientFields = [
  { key: 'regId', label: 'Register ID' },
  { key: 'regName', label: 'Name' },
  { key: 'regDate', label: 'Register Date', format: 'date' },
  { key: 'regPlace', label: 'Register Place' },
  { key: 'regVillage', label: 'Register Village' },
  { key: 'regAge', label: 'Age' },
  { key: 'regAgeUnit', label: 'Age Unit' },
  { key: 'regSex', label: 'Gender' },
  { key: 'regType', label: 'Register Type' },
  { key: 'regMarital', label: 'Marital Status' },
  { key: 'regMother', label: "Mother's Name" },
  { key: 'regFather', label: "Father's Name" },
  { key: 'regAddress', label: 'Address' },
  { key: 'regEthnic', label: 'Ethnic Group' },
  { key: 'regRefFrom', label: 'Referred From' },
  { key: 'regRemark', label: 'Remarks' },
];

export default function PatientDetailPage({ patient }: any) {
  const router = useRouter();
  return (
    <>
      <div className="space-y-4">
        <div className="flex justify-between">
          <Button variant="outline" onClick={() => router.back()} size="icon">
            <ChevronLeft />
          </Button>
          <div className="flex items-center gap-2">
            {Number(patient.regStatus) === 3 && (
              <RecoverButton
                service="patient"
                id={patient.id}
                regId={patient.regId}
              />
            )}
            <Link href={'/patients/' + patient.regId + '/edit'}>
              <Button variant="outline" size="icon">
                <Pencil></Pencil>
              </Button>
            </Link>
          </div>
        </div>

        <Card
          className={
            Number(patient.regStatus) === 3
              ? 'border-red-500 bg-red-50 py-2'
              : 'py-2'
          }
        >
          <CardHeader>
            <CardTitle>Patient</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableBody>
                {patientFields.map((field) => {
                  let value = patient[field.key] || 'N/A';

                  if (field.format === 'date' && value !== 'N/A') {
                    value = new Date(value).toLocaleDateString(); // Or use date-fns for custom formatting
                  }

                  if (field.key === 'regSex') {
                    value =
                      sexOptions.find((option: any) => option.value === value)
                        ?.label || 'Unknown';
                  }

                  // Handle regMarital field
                  if (field.key === 'regMarital') {
                    value =
                      regMaritalOptions.find((option) => option.value === value)
                        ?.label || 'Unknown';
                  }

                  // Handle regAgeUnit field
                  if (field.key === 'regAgeUnit') {
                    const { regDate, regAge, regAgeUnit }: any = patient;
                    value = calculateAge({
                      regDate: regDate,
                      regAge: regAge,
                      regAgeUnit: regAgeUnit,
                      withUnit: true,
                    });
                  }
                  if (field.key === 'regAge') {
                    const { regDate, regAge, regAgeUnit }: any = patient;
                    value = calculateAge({
                      regDate: regDate,
                      regAge: regAge,
                      regAgeUnit: regAgeUnit,
                    });
                  }

                  // Handle regType field
                  if (field.key === 'regType') {
                    value =
                      typeOfVisit.find((option) => option.value === value)
                        ?.label || 'Unknown';
                  }

                  if (field.key === 'regPlace') {
                    value =
                      regPlaceOptions.find((option) => option.value === value)
                        ?.label || 'Unknown';
                  }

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

        {/* Village Information Card */}
        {patient.village && (
          <Card className="">
            <CardHeader>
              <CardTitle>Village</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableBody>
                  <TableRow>
                    <TableHead className="w-1/4"> Name</TableHead>
                    <TableCell className="w-3/4">
                      {' '}
                      {patient.village.villageName}
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableHead className="w-1/4"> Code</TableHead>
                    <TableCell className="w-3/4">
                      {patient.village.villageCode}
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableHead className="w-1/4">Township</TableHead>
                    <TableCell className="w-3/4">
                      {patient.village.township.tspName}
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
              {/* Add other fields as needed */}
            </CardContent>
          </Card>
        )}

        {/* Organization Information Card */}
        {patient.organization && (
          <Card className="">
            <CardHeader>
              <CardTitle>Organization</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableBody>
                  <TableRow>
                    <TableHead className="w-1/4"> Name</TableHead>
                    <TableCell className="w-3/4">
                      {' '}
                      {patient.organization.orgName}
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableHead className="w-1/4"> Short Name</TableHead>
                    <TableCell className="w-3/4">
                      {patient.organization.orgShortName}
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        )}
        <Tabs defaultValue="anc" className="w-[full]">
          <TabsList>
            {patient.ancs && (
              <TabsTrigger
                value="anc"
                className={hasDeleted(patient.ancs, 'anStatus') ? 'font-bold text-red-600 data-[state=active]:text-red-700' : undefined}
              >
                ANC
              </TabsTrigger>
            )}

            {patient.deliverys && (
              <TabsTrigger
                value="deli"
                className={
                  hasDeleted(patient.deliverys, 'deliStatus')
                    ? 'font-bold text-red-600 data-[state=active]:text-red-700'
                    : undefined
                }
              >
                Delivery
              </TabsTrigger>
            )}
            {patient.pncs && (
              <TabsTrigger
                value="pnc"
                className={hasDeleted(patient.pncs, 'pnStatus') ? 'font-bold text-red-600 data-[state=active]:text-red-700' : undefined}
              >
                PNC
              </TabsTrigger>
            )}
            {patient.fps && (
              <TabsTrigger
                value="fp"
                className={hasDeleted(patient.fps, 'fpStatus') ? 'font-bold text-red-600 data-[state=active]:text-red-700' : undefined}
              >
                FP
              </TabsTrigger>
            )}
            {patient.rhs && (
              <TabsTrigger
                value="rh"
                className={hasDeleted(patient.rhs, 'rhStatus') ? 'font-bold text-red-600 data-[state=active]:text-red-700' : undefined}
              >
                RH
              </TabsTrigger>
            )}
            {patient.gms && (
              <TabsTrigger
                value="gm"
                className={hasDeleted(patient.gms, 'gmStatus') ? 'font-bold text-red-600 data-[state=active]:text-red-700' : undefined}
              >
                GM
              </TabsTrigger>
            )}
            {patient.medopds && (
              <TabsTrigger
                value="medopd"
                className={
                  hasDeleted(patient.medopds, 'gmStatus') ? 'font-bold text-red-600 data-[state=active]:text-red-700' : undefined
                }
              >
                OPD
              </TabsTrigger>
            )}
            {patient.surgopds && (
              <TabsTrigger
                value="surgopd"
                className={
                  hasDeleted(patient.surgopds, 'gmStatus') ? 'font-bold text-red-600 data-[state=active]:text-red-700' : undefined
                }
              >
                Surg
              </TabsTrigger>
            )}
            {patient.ipds && (
              <TabsTrigger
                value="ipd"
                className={hasDeleted(patient.ipds, 'ipdStatus') ? 'font-bold text-red-600 data-[state=active]:text-red-700' : undefined}
              >
                IPD
              </TabsTrigger>
            )}
          </TabsList>

          {patient.ancs && (
            <TabsContent value="anc">
              <Card className="">
                <CardHeader>
                  <CardTitle>ANC</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Provided Date</TableHead>
                        <TableHead>Project</TableHead>
                        {/* <TableHead>Donor</TableHead> */}
                        <TableHead>Clinic</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {patient.ancs.map((anc: any) => (
                        <TableRow key={anc.id} className={deletedRow(anc.anStatus)}>
                          <TableCell className="font-medium">
                            <div className="flex items-center gap-2">
                              {anc.anProvidedDate.toLocaleDateString()}
                              {Number(anc.anStatus) === 3 && (
                                <RecoverButton
                                  service="anc"
                                  id={anc.id}
                                  regId={patient.regId}
                                />
                              )}
                            </div>
                          </TableCell>
                          <TableCell>{anc?.project?.projectName}</TableCell>
                          {/* <TableCell className="">
                            {anc?.donor.donorName}
                          </TableCell> */}
                          <TableCell className="">
                            {anc?.clinic.clnName}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>
          )}
          {patient.deliverys && (
            <TabsContent value="deli">
              <Card className="">
                <CardHeader>
                  <CardTitle>Delivery</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Provided Date</TableHead>
                        <TableHead>Project</TableHead>
                        {/* <TableHead>Donor</TableHead> */}
                        <TableHead>Clinic</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {patient.deliverys.map((deli: any) => (
                        <TableRow key={deli.id} className={deletedRow(deli.deliStatus)}>
                          <TableCell className="font-medium">
                            <div className="flex items-center gap-2">
                              {deli.deliProvidedDate.toLocaleDateString()}
                              {Number(deli.deliStatus) === 3 && (
                                <RecoverButton
                                  service="delivery"
                                  id={deli.id}
                                  regId={patient.regId}
                                />
                              )}
                            </div>
                          </TableCell>
                          <TableCell>{deli.project.projectName}</TableCell>
                          {/* <TableCell className="">
                            {deli.donor.donorName}
                          </TableCell> */}
                          <TableCell className="">
                            {deli.clinic.clnName}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>
          )}
          {patient.pncs && (
            <TabsContent value="pnc">
              <Card className="">
                <CardHeader>
                  <CardTitle>PNC</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Provided Date</TableHead>
                        <TableHead>Project</TableHead>
                        {/* <TableHead>Donor</TableHead> */}
                        <TableHead>Clinic</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {patient.pncs.map((pnc: any) => (
                        <TableRow key={pnc.id} className={deletedRow(pnc.pnStatus)}>
                          <TableCell className="font-medium">
                            <div className="flex items-center gap-2">
                              {pnc.pnProvidedDate.toLocaleDateString()}
                              {Number(pnc.pnStatus) === 3 && (
                                <RecoverButton
                                  service="pnc"
                                  id={pnc.id}
                                  regId={patient.regId}
                                />
                              )}
                            </div>
                          </TableCell>
                          <TableCell>{pnc?.project?.projectName}</TableCell>
                          {/* <TableCell className="">
                            {pnc?.donor.donorName}
                          </TableCell> */}
                          <TableCell className="">
                            {pnc?.clinic.clnName}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>
          )}
          {patient.fps && (
            <TabsContent value="fp">
              <Card className="">
                <CardHeader>
                  <CardTitle>FP</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Provided Date</TableHead>
                        <TableHead>Project</TableHead>
                        {/* <TableHead>Donor</TableHead> */}
                        <TableHead>Clinic</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {patient.fps.map((fp: any) => (
                        <TableRow key={fp.id} className={deletedRow(fp.fpStatus)}>
                          <TableCell className="font-medium">
                            <div className="flex items-center gap-2">
                              {fp.fpProvidedDate.toLocaleDateString()}
                              {Number(fp.fpStatus) === 3 && (
                                <RecoverButton
                                  service="fp"
                                  id={fp.id}
                                  regId={patient.regId}
                                />
                              )}
                            </div>
                          </TableCell>
                          <TableCell>{fp?.project?.projectName}</TableCell>
                          {/* <TableCell className="">
                            {fp?.donor.donorName}
                          </TableCell> */}
                          <TableCell className="">
                            {fp?.clinic.clnName}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>
          )}
          {patient.rhs && (
            <TabsContent value="rh">
              <Card className="">
                <CardHeader>
                  <CardTitle>RH</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Provided Date</TableHead>
                        <TableHead>Project</TableHead>
                        {/* <TableHead>Donor</TableHead> */}
                        <TableHead>Clinic</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {patient.rhs.map((rh: any) => (
                        <TableRow key={rh.id} className={deletedRow(rh.rhStatus)}>
                          <TableCell className="font-medium">
                            <div className="flex items-center gap-2">
                              {rh.rhProvidedDate.toLocaleDateString()}
                              {Number(rh.rhStatus) === 3 && (
                                <RecoverButton
                                  service="rh"
                                  id={rh.id}
                                  regId={patient.regId}
                                />
                              )}
                            </div>
                          </TableCell>
                          <TableCell>{rh?.project?.projectName}</TableCell>
                          {/* <TableCell className="">
                            {rh?.donor.donorName}
                          </TableCell> */}
                          <TableCell className="">
                            {rh?.clinic.clnName}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>
          )}
          {patient.gms && (
            <TabsContent value="gm">
              <Card className="">
                <CardHeader>
                  <CardTitle>GM</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Provided Date</TableHead>
                        <TableHead>Project</TableHead>
                        {/* <TableHead>Donor</TableHead> */}
                        <TableHead>Clinic</TableHead>
                        <TableHead>DX 1</TableHead>
                        <TableHead>DX 2</TableHead>
                        <TableHead>DX 3</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {patient.gms.map((gm: any) => (
                        <TableRow key={gm.id} className={deletedRow(gm.gmStatus)}>
                          <TableCell className="font-medium">
                            <div className="flex items-center gap-2">
                              {gm.gmProvidedDate.toLocaleDateString()}
                              {Number(gm.gmStatus) === 3 && (
                                <RecoverButton
                                  service="gm"
                                  id={gm.id}
                                  regId={patient.regId}
                                />
                              )}
                            </div>
                          </TableCell>
                          <TableCell>{gm?.project?.projectName}</TableCell>
                          {/* <TableCell className="">
                            {gm?.donor.donorName}
                          </TableCell> */}
                          <TableCell className="">
                            {gm?.clinic.clnName}
                          </TableCell>
                          <TableCell className="">
                            {gm?.diagnosis1?.diagnosis}
                          </TableCell>
                          <TableCell className="">
                            {gm?.diagnosis2?.diagnosis}
                          </TableCell>
                          <TableCell className="">
                            {gm?.diagnosis3?.diagnosis}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>
          )}
          {patient.medopds && (
            <TabsContent value="medopd">
              <Card className="">
                <CardHeader>
                  <CardTitle>MEDOPD</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Provided Date</TableHead>
                        <TableHead>Project</TableHead>
                        {/* <TableHead>Donor</TableHead> */}
                        <TableHead>Clinic</TableHead>
                        <TableHead>DX 1</TableHead>
                        <TableHead>DX 2</TableHead>
                        <TableHead>DX 3</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {patient.medopds.map((medopd: any) => (
                        <TableRow key={medopd.id} className={deletedRow(medopd.gmStatus)}>
                          <TableCell className="font-medium">
                            <div className="flex items-center gap-2">
                              {medopd.gmProvidedDate.toLocaleDateString()}
                              {Number(medopd.gmStatus) === 3 && (
                                <RecoverButton
                                  service="medopd"
                                  id={medopd.id}
                                  regId={patient.regId}
                                />
                              )}
                            </div>
                          </TableCell>
                          <TableCell>{medopd?.project?.projectName}</TableCell>
                          {/* <TableCell className="">
                            {medopd?.donor.donorName}
                          </TableCell> */}
                          <TableCell className="">
                            {medopd?.clinic.clnName}
                          </TableCell>
                          <TableCell className="">
                            {medopd?.diagnosis1?.diagnosis}
                          </TableCell>
                          <TableCell className="">
                            {medopd?.diagnosis2?.diagnosis}
                          </TableCell>
                          <TableCell className="">
                            {medopd?.diagnosis3?.diagnosis}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>
          )}
          {patient.surgopds && (
            <TabsContent value="surgopd">
              <Card className="">
                <CardHeader>
                  <CardTitle>Surgopd</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Provided Date</TableHead>
                        <TableHead>Project</TableHead>
                        {/* <TableHead>Donor</TableHead> */}
                        <TableHead>Clinic</TableHead>
                        <TableHead>DX 1</TableHead>
                        <TableHead>DX 2</TableHead>
                        <TableHead>DX 3</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {patient.surgopds.map((surgopd: any) => (
                        <TableRow
                          key={surgopd.id}
                          className={deletedRow(surgopd.gmStatus)}
                        >
                          <TableCell className="font-medium">
                            <div className="flex items-center gap-2">
                              {surgopd.gmProvidedDate.toLocaleDateString()}
                              {Number(surgopd.gmStatus) === 3 && (
                                <RecoverButton
                                  service="surgopd"
                                  id={surgopd.id}
                                  regId={patient.regId}
                                />
                              )}
                            </div>
                          </TableCell>
                          <TableCell>{surgopd?.project?.projectName}</TableCell>
                          {/* <TableCell className="">
                            {surgopd?.donor.donorName}
                          </TableCell> */}
                          <TableCell className="">
                            {surgopd?.clinic.clnName}
                          </TableCell>
                          <TableCell className="">
                            {surgopd?.diagnosis1?.diagnosis}
                          </TableCell>
                          <TableCell className="">
                            {surgopd?.diagnosis2?.diagnosis}
                          </TableCell>
                          <TableCell className="">
                            {surgopd?.diagnosis3?.diagnosis}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>
          )}
          {patient.ipds && (
            <TabsContent value="ipd">
              <Card className="">
                <CardHeader>
                  <CardTitle>MEDOPD</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Provided Date</TableHead>
                        <TableHead>Project</TableHead>
                        {/* <TableHead>Donor</TableHead> */}
                        <TableHead>Clinic</TableHead>
                        <TableHead>DX 1</TableHead>
                        <TableHead>DX 2</TableHead>
                        <TableHead>DX 3</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {patient.ipds.map((ipd: any) => (
                        <TableRow key={ipd.id} className={deletedRow(ipd.ipdStatus)}>
                          <TableCell className="font-medium">
                            <div className="flex items-center gap-2">
                              {ipd.ipdProvidedDate.toLocaleDateString()}
                              {Number(ipd.ipdStatus) === 3 && (
                                <RecoverButton
                                  service="ipd"
                                  id={ipd.id}
                                  regId={patient.regId}
                                />
                              )}
                            </div>
                          </TableCell>
                          <TableCell>{ipd?.project?.projectName}</TableCell>
                          {/* <TableCell className="">
                            {ipd?.donor.donorName}
                          </TableCell> */}
                          <TableCell className="">
                            {ipd?.clinic.clnName}
                          </TableCell>
                          <TableCell className="">
                            {ipd?.diagnosis1?.diagnosis}
                          </TableCell>
                          <TableCell className="">
                            {ipd?.diagnosis2?.diagnosis}
                          </TableCell>
                          <TableCell className="">
                            {ipd?.diagnosis3?.diagnosis}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>
          )}
        </Tabs>
      </div>
    </>
  );
}
