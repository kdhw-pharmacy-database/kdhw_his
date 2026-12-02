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
  const projects = url.searchParams.get('projects')
    ? url.searchParams.get('projects')!.split(',').filter(Boolean)
    : [];
  const clinics = url.searchParams.get('clinics')
    ? url.searchParams.get('clinics')!.split(',').filter(Boolean)
    : [];
  const isCount = url.searchParams.get('count');
  //log action
  try {
    if (!isCount) {
      await logUserAction(
        `REG Only export ${from} to ${to} ${projects}`, // action
        'export' // actionType
      );
    }
  } catch (error) {
    console.error('Error logging user action:', error);
  }

  if (isCount) {
    let query = `
        SELECT COUNT(regId) as rowCount
        FROM VIEW_REGNEW
        WHERE regDate BETWEEN STR_TO_DATE(?, '%Y-%m-%d') AND STR_TO_DATE(?, '%Y-%m-%d')
        and org = ?
        `;

    const params: any[] = [from, to, KDHWORGCODE];

    // Add condition for projects
    if (projects.length > 0) {
      query += ` AND ProjID IN (${projects.map(() => '?').join(', ')})`;
      params.push(...projects);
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

  let query = `
SELECT 
    MAX(ORGNAME) AS ORGNAME,
    MAX(REGID) AS REGID,
    MAX(PATIENTNAME) AS PATIENTNAME,
    DATE_FORMAT(MAX(REGDATE), '%Y-%m-%d') AS REGDATE, 
    MAX(TSPNAME) AS TOWNSHIPNAME,
    MAX(VILLAGENAME) AS VILLAGENAME,
    MAX(SEX) AS SEX,
    MAX(AGE) AS AGE,
    MAX(AGEUNIT) AS AGEUNIT,
    MAX(PLACE) AS PLACE,
    MAX(REGEDU) AS EDUCATION,
    MAX(REGTYPE) AS TYPE,
    MAX(REGMARITAL) AS MARITALSTATUS,
    MAX(REGSPOUSE) AS SPOUSENAME,
    MAX(REGFATHER) AS FATHERNAME,
    MAX(REGMOTHER) AS MOTHERNAME,
    MAX(REGADDRESS) AS ADDRESS,
    MAX(REGPH) AS PHONE,
    MAX(REGETHNIC) AS ETHNIC,
    MAX(REGREFFROM) AS REFREFROM,
    MAX(REGREMARK) AS REMARK,
    MAX(ETHNICOTHER) AS ETHNICOTHER,
    MAX(MIGRANT) AS MIGRANT,
    MAX(IDP) AS IDP,
    MAX(SEE) AS SEE,
    MAX(HEAR) AS HEAR,
    MAX(WALK) AS WALK,
    MAX(REMEMBER) AS REMEMBER,
    MAX(WASH) AS WASH,
    MAX(COMMUNICATE) AS COMMUNICATE,
    MAX(DISABILITY) AS DISABILITY,
    DATE_FORMAT(MAX(REGINSERT), '%Y-%m-%d %H:%I') AS INSERTDATE, 
    DATE_FORMAT(MAX(REGUPDATE), '%Y-%m-%d %H:%I') AS MODIFYDATE,  
    MAX(USERNAME) AS USERNAME
  FROM VIEW_REGNEW
  WHERE 
    regDate BETWEEN STR_TO_DATE(?, '%Y-%m-%d') AND STR_TO_DATE(?, '%Y-%m-%d') 
    and org = ?
`;
  const params: any[] = [from, to, KDHWORGCODE]; // Only add from/to once

  if (projects.length > 0) {
    query += ` AND projId IN (${projects.map(() => '?').join(', ')})`;
    params.push(...projects);
  }

  if (clinics.length > 0) {
    query += ` AND clnId IN (${clinics.map(() => '?').join(', ')})`;
    params.push(...clinics);
  }

  query += ` GROUP BY regId ORDER BY regId ASC`; // Added space before GROUP BY

  // Removed duplicate params.push(from, to)
  // //console.log(query);
  const data = await prisma.$queryRawUnsafe(query, ...params);

  return NextResponse.json(data);
}
