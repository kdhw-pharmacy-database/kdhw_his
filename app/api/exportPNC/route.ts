import prisma from '@/prisma/client';
import { NextRequest, NextResponse } from 'next/server';
var XLSX = require('xlsx');
import * as fs from 'fs';
import { KDHWORGCODE } from '@/lib/constants';
import { logUserAction } from '@/lib/serverUtils';

XLSX.set_fs(fs);

export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  const from = url.searchParams.get('from');
  const to = url.searchParams.get('to');
  const option = url.searchParams.get('option');
  const projects = url.searchParams.get('projects')
    ? url.searchParams.get('projects')!.split(',').filter(Boolean)
    : [];
  const townships = url.searchParams.get('townships')
    ? url.searchParams.get('townships')!.split(',').filter(Boolean)
    : [];
  const clinics = url.searchParams.get('clinics')
    ? url.searchParams.get('clinics')!.split(',').filter(Boolean)
    : [];
  const isCount = url.searchParams.get('count');
  //log action
  try {
    if (!isCount) {
      await logUserAction(
        `PNC export ${from} to ${to} ${projects}`, // action
        'export' // actionType
      );
    }
  } catch (error) {
    console.error('Error logging user action:', error);
  }

  if (isCount) {
    let query = `
        SELECT COUNT(*) as rowCount
        from
    VIEW_PNC 
    `;

    const params: any[] = [from, to, KDHWORGCODE];
    if (option === 'insertedDate') {
      query += `WHERE InsertDate BETWEEN STR_TO_DATE(?, '%Y-%m-%d') AND STR_TO_DATE(?, '%Y-%m-%d')`;
    } else {
      query += `WHERE ProvidedDate BETWEEN STR_TO_DATE(?, '%Y-%m-%d') AND STR_TO_DATE(?, '%Y-%m-%d')`;
    }

    if (projects.length > 0) {
      query += ` AND ProjID IN (${projects.map(() => '?').join(', ')})`;
      params.push(...projects);
    }
    // Add condition for townships
    if (townships.length > 0) {
      query += ` AND TspId IN (${townships.map(() => '?').join(', ')})`;
      params.push(...townships);
    }

    // Add condition for clinics
    if (clinics.length > 0) {
      query += ` AND ClnId IN (${clinics.map(() => '?').join(', ')})`;
      params.push(...clinics);
    }

    // Execute query
    const result: any = await prisma.$queryRawUnsafe(query, ...params);

    // Extract the count from the result
    const countBigInt = result[0]?.rowCount;
    const count = countBigInt ? Number(countBigInt) : 0;

    //console.log('count:', count);
    return NextResponse.json({ count: count });
  }

  let query = `SELECT
    OrgName AS ORGNAME,
    RegId AS REGID,
    PatientName AS PATIENTNAME,
    ClinicName AS CLINICNAME,
    TownshipName AS TOWNSHIPNAME,
    VillageName AS VILLAGENAME,
    ProjectName AS PROJECTNAME,
    Sex AS SEX,
    Age AS AGE,
    AgeUnit AS AGEUNIT,
    DATE_FORMAT(ProvidedDate, '%Y-%m-%d %H:%i') AS PROVIDEDDATE,
    Late AS LATEREPORT,
    ProvidedPlace AS PROVIDEDPLACE,
    ProviderPosition AS PROVIDERPOSITION,
    ANSelfRep AS ANSELFREP,
    P AS P,
    A AS A,
    BP AS BP,
    Temp AS TEMP,
    TempUnit AS TEMPUNIT,
    PR AS PR,
    RR AS RR,
    Lab AS LAB,
    B1 AS B1,
    B1Unit AS B1UNIT,
    VitA AS VITA,
    VitAUnit AS VITAUNIT,
    FeSo4 AS FESO4,
    HE AS HE,
    Outcome AS OUTCOME,
    Refto AS REFTO,
    ReferraltoOther AS REFERRALTOOTHER,
    Refreason AS REFREASON,
    Deathreason AS DEATHREASON,
    DATE_FORMAT(DeliveryDate, '%Y-%m-%d %H:%i') AS DELIVERYDATE,
    Treatment AS TREATMENT,
    OtherTreatment AS OTHERTREATMENT,
    Diagnosis AS DIAGNOSIS,
    ErrorCommentRemark AS ERRORCOMMENTREMARK,
    pnFP AS PNFP,
    pnNBC AS PNNBC,
    BSex1 AS BSEX1,
    BSex2 AS BSEX2,
    BSex3 AS BSEX3,
    InsertDate AS INSERTDATE,
    ModifyDate AS MODIFYDATE,
    MigrantWorker AS MIGRANTWORKER,
    DSee AS DSEE,
    DHear AS DHEAR,
    DWalk AS DWALK,
    DRemember AS DREMEMBER,
    DWash AS DWASH,
    DCommunication AS DCOMMUNICATION,
    Disability AS DISABILITY,
    username AS USERNAME
FROM VIEW_PNC
 `;
  if (option === 'insertedDate') {
    query += `WHERE InsertDate BETWEEN STR_TO_DATE(?, '%Y-%m-%d') AND STR_TO_DATE(?, '%Y-%m-%d')
      AND org = ?`;
  } else {
    query += `WHERE ProvidedDate BETWEEN STR_TO_DATE(?, '%Y-%m-%d') AND STR_TO_DATE(?, '%Y-%m-%d')
      AND org = ?`;
  }
  const params: any[] = [from, to, KDHWORGCODE];
  if (projects.length > 0) {
    query += ` AND ProjID IN (${projects.map(() => '?').join(', ')})`;
    params.push(...projects);
  }
  // Add condition for townships
  if (townships.length > 0) {
    query += ` AND tspId IN (${townships.map(() => '?').join(', ')})`;
    params.push(...townships);
  }

  // Add condition for clinics
  if (clinics.length > 0) {
    query += ` AND clnId IN (${clinics.map(() => '?').join(', ')})`;
    params.push(...clinics);
  }

  // Execute query
  const data = await prisma.$queryRawUnsafe(query, ...params);
  return NextResponse.json(data);
}
