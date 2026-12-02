import prisma from '@/prisma/client';
import { NextRequest, NextResponse } from 'next/server';
import XLSX from 'xlsx';
import * as fs from 'fs';
import { KDHWORGCODE } from '@/lib/constants';

XLSX.set_fs(fs);

export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  const from = url.searchParams.get('from');
  const to = url.searchParams.get('to');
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

  if (isCount) {
    let query = `
        SELECT COUNT(*) as rowCount
        from VIEW_GM WHERE ProvidedDate BETWEEN STR_TO_DATE(?, '%Y-%m-%d') AND STR_TO_DATE(?, '%Y-%m-%d')
        AND org = ?`;
    const params: any[] = [from, to, KDHWORGCODE];
    if (projects.length > 0) {
      query += ` AND ProjID IN (${projects.map(() => '?').join(', ')})`;
      params.push(...projects);
    }
    if (townships.length > 0) {
      query += ` AND tspId IN (${townships.map(() => '?').join(', ')})`;
      params.push(...townships);
    }
    if (clinics.length > 0) {
      query += ` AND clnId IN (${clinics.map(() => '?').join(', ')})`;
      params.push(...clinics);
    }

    const result: any = await prisma.$queryRawUnsafe(query, ...params);
    const countBigInt = result[0]?.rowCount;
    const count = countBigInt ? Number(countBigInt) : 0;

    //console.log('count:', count);
    return NextResponse.json({ count });
  }

  // Main query for data
  let query = `
    SELECT
      OrgName,
      RegId,
      PatientName,
      ClinicName,
      TownshipName,
      VillageName,
      ProjectName,
      Sex,
      Age,
      AgeUnit,
      DATE_FORMAT(ProvidedDate, '%Y-%m-%d %H:%i') ProvidedDate,
      ProvidedPlace,
      ProviderPosition,
      Wt,
      Ht,
      BP,
      PR,
      RR,
      Temp,
      TempUnit,
      P,
      A,
      HE,
      GMType,
      Preg,
      Lab,
      OtherDiagnosis,
      Diagnosis1,
      Diagnosis2,
      Diagnosis3,
      Complaint,
      \`Procedure\`,
      Treatment,
      Outcome,
      Referral,
      REFERRALTOOTHER,
      ReferralREason,
      DeathReason,
      ErrorCommentRemark,
      InsertDate,
      ModifyDate,
      Muac,
      DxStatus,
      LactatingMother,
      MigrantWorker,
      IDP,
      DSee,
      DHear,
      DWalk,
      DRemember,
      DWash,
      DCommunication,
      Disability,
      DxDIARRHOEA,
      DxPNEUMONIA,
      BMI,
      username
    FROM
      VIEW_GM
    WHERE ProvidedDate BETWEEN STR_TO_DATE(?, '%Y-%m-%d') AND STR_TO_DATE(?, '%Y-%m-%d')
      AND org = ?`;
  const params: any[] = [from, to, KDHWORGCODE];

  if (projects.length > 0) {
    query += ` AND ProjID IN (${projects.map(() => '?').join(', ')})`;
    params.push(...projects);
  }
  if (townships.length > 0) {
    query += ` AND tspId IN (${townships.map(() => '?').join(', ')})`;
    params.push(...townships);
  }
  if (clinics.length > 0) {
    query += ` AND clnId IN (${clinics.map(() => '?').join(', ')})`;
    params.push(...clinics);
  }

  // Execute query
  const data: any = await prisma.$queryRawUnsafe(query, ...params);

  if (!data || data.length === 0) {
    return new NextResponse('No data found', { status: 404 });
  }

  // Convert data to Excel worksheet
  const worksheet = XLSX.utils.json_to_sheet(data);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'GM');

  // Generate Excel buffer
  const excelBuffer = XLSX.write(workbook, {
    bookType: 'xlsx',
    type: 'buffer',
    compression: true,
  });

  // Set response headers for file download
  const headers = {
    'Content-Type':
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'Content-Disposition': `attachment; filename="GM_${getFormattedDate()}.xlsx"`,
  };

  // Return the Excel file as a response
  return new NextResponse(excelBuffer, {
    status: 200,
    headers,
  });
}

// Helper function to get formatted date
function getFormattedDate() {
  const today = new Date();
  return today.toISOString().split('T')[0]; // e.g., "2025-03-12"
}
