import prisma from '@/prisma/client';
import { NextRequest, NextResponse } from 'next/server';
import ExcelJS from 'exceljs';
import { PassThrough } from 'stream';
import { KDHWORGCODE } from '@/lib/constants';

export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  const from = url.searchParams.get('from');
  const to = url.searchParams.get('to');
  const fileName = url.searchParams.get('fileName') || 'GM';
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

  // Define the base query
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
      Late AS LateReport,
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

  // Create a streaming workbook
  const stream = new PassThrough();
  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet('GM');

  // Define column headers
  const columns = [
    { header: 'OrgName', key: 'OrgName' },
    { header: 'RegId', key: 'RegId' },
    { header: 'PatientName', key: 'PatientName' },
    { header: 'ClinicName', key: 'ClinicName' },
    { header: 'TownshipName', key: 'TownshipName' },
    { header: 'VillageName', key: 'VillageName' },
    { header: 'ProjectName', key: 'ProjectName' },
    { header: 'Sex', key: 'Sex' },
    { header: 'Age', key: 'Age' },
    { header: 'AgeUnit', key: 'AgeUnit' },
    { header: 'ProvidedDate', key: 'ProvidedDate' },
    { header: 'LateReport', key: 'LateReport' },
    { header: 'ProvidedPlace', key: 'ProvidedPlace' },
    { header: 'ProviderPosition', key: 'ProviderPosition' },
    { header: 'Wt', key: 'Wt' },
    { header: 'Ht', key: 'Ht' },
    { header: 'BP', key: 'BP' },
    { header: 'PR', key: 'PR' },
    { header: 'RR', key: 'RR' },
    { header: 'Temp', key: 'Temp' },
    { header: 'TempUnit', key: 'TempUnit' },
    { header: 'P', key: 'P' },
    { header: 'A', key: 'A' },
    { header: 'HE', key: 'HE' },
    { header: 'GMType', key: 'GMType' },
    { header: 'Preg', key: 'Preg' },
    { header: 'Lab', key: 'Lab' },
    { header: 'OtherDiagnosis', key: 'OtherDiagnosis' },
    { header: 'Diagnosis1', key: 'Diagnosis1' },
    { header: 'Diagnosis2', key: 'Diagnosis2' },
    { header: 'Diagnosis3', key: 'Diagnosis3' },
    { header: 'Complaint', key: 'Complaint' },
    { header: 'Procedure', key: 'Procedure' },
    { header: 'Treatment', key: 'Treatment' },
    { header: 'Outcome', key: 'Outcome' },
    { header: 'Referral', key: 'Referral' },
    { header: 'REFERRALTOOTHER', key: 'REFERRALTOOTHER' },
    { header: 'ReferralREason', key: 'ReferralREason' },
    { header: 'DeathReason', key: 'DeathReason' },
    { header: 'ErrorCommentRemark', key: 'ErrorCommentRemark' },
    { header: 'InsertDate', key: 'InsertDate' },
    { header: 'ModifyDate', key: 'ModifyDate' },
    { header: 'Muac', key: 'Muac' },
    { header: 'DxStatus', key: 'DxStatus' },
    { header: 'LactatingMother', key: 'LactatingMother' },
    { header: 'MigrantWorker', key: 'MigrantWorker' },
    { header: 'IDP', key: 'IDP' },
    { header: 'DSee', key: 'DSee' },
    { header: 'DHear', key: 'DHear' },
    { header: 'DWalk', key: 'DWalk' },
    { header: 'DRemember', key: 'DRemember' },
    { header: 'DWash', key: 'DWash' },
    { header: 'DCommunication', key: 'DCommunication' },
    { header: 'Disability', key: 'Disability' },
    { header: 'DxDIARRHOEA', key: 'DxDIARRHOEA' },
    { header: 'DxPNEUMONIA', key: 'DxPNEUMONIA' },
    { header: 'BMI', key: 'BMI' },
    { header: 'username', key: 'username' },
  ];
  worksheet.columns = columns;

  // Fetch data in chunks
  const chunkSize = 10000;
  let offset = 0;
  let hasMore = true;

  while (hasMore) {
    const chunkQuery = `${query} LIMIT ${chunkSize} OFFSET ${offset}`;
    const chunkData: any = await prisma.$queryRawUnsafe(chunkQuery, ...params);

    if (!chunkData || chunkData?.length === 0) {
      hasMore = false;
      break;
    }

    chunkData.forEach((row: any) => {
      worksheet.addRow(row);
    });

    offset += chunkSize;
  }

  // Set response headers
  const headers = {
    'Content-Type':
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'Content-Disposition': `attachment; filename="${fileName}_${getFormattedDate()}.xlsx"`,
  };

  // Write the workbook to the stream and return it
  await workbook.xlsx.write(stream);
  stream.end();

  return new NextResponse(stream as any, { headers });
}

function getFormattedDate() {
  const today = new Date();
  return today.toISOString().split('T')[0];
}
