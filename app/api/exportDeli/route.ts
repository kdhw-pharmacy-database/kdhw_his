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
        `Deli export ${from} to ${to} ${projects}`, // action
        'export' // actionType
      );
    }
  } catch (error) {
    console.error('Error logging user action:', error);
  }

  if (isCount) {
    let query = `
        SELECT COUNT(*) as rowCount
        from VIEW_DELIVERY 
        `;
    const params: any[] = [from, to, KDHWORGCODE];

    if (option === 'insertedDate') {
      query += `WHERE InsertDate BETWEEN STR_TO_DATE(?, '%Y-%m-%d') AND STR_TO_DATE(?, '%Y-%m-%d')
      AND org = ?`;
    } else {
      query += `WHERE ProvidedDate BETWEEN STR_TO_DATE(?, '%Y-%m-%d') AND STR_TO_DATE(?, '%Y-%m-%d')
      AND org = ?`;
    }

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
  Mcomplication AS MCOMPLICATION,
  Mprocedure AS MPROCEDURE,
  MaternalTreatment AS MATERNALTREATMENT,
  TypeofDelivery AS TYPEOFDELIVERY,
  G AS G,
  P AS P,
  A AS A,
  Lab AS LAB,
  MotherOutcome AS MOTHEROUTCOME,
  MRefto AS MREFTO,
  Mrefreason AS MREFREASON,
  Mdeathreason AS MDEATHREASON,
  ANSelfRep AS ANSELFREP,
  BabyOutcome AS BABYOUTCOME,
  BDeliOutcome AS BDELIOUTCOME,
  BRefto AS BREFTO,
  Brefreason AS BREFREASON,
  Bdeathreason AS BDEATHREASON,
  BSex1 AS BSEX1,
  BSex2 AS BSEX2,
  BSex3 AS BSEX3,
  ROUND(BWt1, 2) AS BWT1,
  ROUND(BWt2, 2) AS BWT2,
  ROUND(BWt3, 2) AS BWT3,
  BBF1 AS BBF1,
  BBF2 AS BBF2,
  BBF3 AS BBF3,

  TOWEL AS 'Drying With Towel',
  SUCTION AS Suction,
  STIMULATION AS Stimulation,
  MASK AS 'Bag And Mask',
  COMPRESSION AS 'Chest Compression',
  
  ErrorCommentRemark AS ERRORCOMMENTREMARK,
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
FROM VIEW_DELIVERY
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
  //   const delis: any[] = await prisma.$queryRaw`
  //   Select OrgName,RegId,PatientName,ClinicName,TownshipName,VillageName,ProjectName,Sex,Age,AgeUnit,
  //   DATE_FORMAT(ProvidedDate, '%Y-%m-%d %H:%i') ProvidedDate,
  //   ProvidedPlace,ProviderPosition,Mcomplication,Mprocedure,MaternalTreatment,TypeofDelivery,G,P,A,Lab,MotherOutcome,MRefto,Mrefreason,Mdeathreason,ANSelfRep,BabyOutcome,BDeliOutcome,BRefto,Brefreason,Bdeathreason,BSex1,BSex2,BSex3,round(BWt1,2) BWt1,round(BWt2,2) BWt2,round(BWt3,2) BWt3,BBF1,BBF2,BBF3,ErrorCommentRemark,InsertDate,ModifyDate,MigrantWorker,DSee,DHear,DWalk,DRemember,DWash,DCommunication,Disability
  //             from VIEW_DELIVERY where org=${KDHWORGCODE} and
  // ( provideddate between STR_TO_DATE(${from},'%Y-%m-%d') and STR_TO_DATE(${to},'%Y-%m-%d'))
  // `;
  return NextResponse.json(data);
}
