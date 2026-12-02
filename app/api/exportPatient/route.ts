import prisma from '@/prisma/client';
import { NextRequest, NextResponse } from 'next/server';
var XLSX = require('xlsx');
import * as fs from 'fs';
import { KDHWORGCODE } from '@/lib/constants';
import { logUserAction } from '@/lib/serverUtils';

XLSX.set_fs(fs);

export async function GET(request: NextRequest) {
  // const url = new URL(request.url);
  // const from = url.searchParams.get('from');
  // const to = url.searchParams.get('to');
  // const projects = url.searchParams.get('projects')
  //   ? url.searchParams.get('projects')!.split(',').filter(Boolean)
  //   : [];
  // const clinics = url.searchParams.get('clinics')
  //   ? url.searchParams.get('clinics')!.split(',').filter(Boolean)
  //   : [];

  // let query = ``;

  // // WHERE ProvidedDate BETWEEN STR_TO_DATE(?, '%Y-%m-%d') AND STR_TO_DATE(?, '%Y-%m-%d')
  // // AND org = ?`;

  // const params: any[] = [from, to, KDHWORGCODE];

  // // Add condition for projects
  // if (projects.length > 0) {
  //   query += ` AND tspId IN (${projects.map(() => '?').join(', ')})`;
  //   params.push(...projects);
  // }

  // // Add condition for clinics
  // if (clinics.length > 0) {
  //   query += ` AND clnId IN (${clinics.map(() => '?').join(', ')})`;
  //   params.push(...clinics);
  // }

  // // Execute query
  // const data = await prisma.$queryRawUnsafe(query, ...params);

  // return NextResponse.json(data);

  const url = new URL(request.url);
  const from = url.searchParams.get('from');
  const to = url.searchParams.get('to');
  const option = url.searchParams.get('option');
  const projects = url.searchParams.get('projects')
    ? url.searchParams.get('projects')!.split(',').filter(Boolean)
    : [];
  const clinics = url.searchParams.get('clinics')
    ? url.searchParams.get('clinics')!.split(',').filter(Boolean)
    : [];
  //log action
  try {
    await logUserAction(
      `REG export ${from} to ${to} ${projects}`, // action
      'export' // actionType
    );
  } catch (error) {
    console.error('Error logging user action:', error);
  }
  let query = `
    SELECT
    ORGNAME, REGID, PATIENTNAME,
    DATE_FORMAT(REGDATE, '%Y-%m-%d') AS REGDATE,
    DATE_FORMAT(PROVIDEDDATE, '%Y-%m-%d') AS PROVIDEDDATE,
    tspName AS TOWNSHIPNAME, VILLAGENAME, SEX, AGE, AGEUNIT, EDUCATION, TYPE,
    MARITALSTATUS, SPOUSENAME, FATHERNAME, MOTHERNAME, ADDRESS, PHONE,
    ETHNIC, REFREFROM, REMARK, INSERTDATE, MODIFYDATE, MIGRANT, IDP, SEE, HEAR, WALK, REMEMBER, WASH, COMMUNICATE, DISABILITY, USERNAME
    FROM (
      SELECT 
        MAX(t1.orgName COLLATE utf8mb4_unicode_ci) AS OrgName,
        MAX(t1.regId COLLATE utf8mb4_unicode_ci) AS RegId,
        MAX(t1.PatientName COLLATE utf8mb4_unicode_ci) AS PatientName,
        MAX(t1.regDate) AS regDate,
        MAX(t1.providedDate) AS providedDate,
        MAX(t1.tspName COLLATE utf8mb4_unicode_ci) AS tspName,
        MAX(t1.villageName COLLATE utf8mb4_unicode_ci) AS VillageName,
        MAX(t1.Sex COLLATE utf8mb4_unicode_ci) AS Sex,
        MIN(t1.Age) AS Age,
        MAX(t1.AgeUnit COLLATE utf8mb4_unicode_ci) AS AgeUnit,
        MAX(t1.Place COLLATE utf8mb4_unicode_ci) AS Place,
        MAX(t1.Education COLLATE utf8mb4_unicode_ci) AS Education,
        MAX(t1.Type COLLATE utf8mb4_unicode_ci) AS Type,
        MAX(t1.MaritalStatus COLLATE utf8mb4_unicode_ci) AS MaritalStatus,
        MAX(t1.SpouseName COLLATE utf8mb4_unicode_ci) AS SpouseName,
        MAX(t1.FatherName COLLATE utf8mb4_unicode_ci) AS FatherName,
        MAX(t1.MotherName COLLATE utf8mb4_unicode_ci) AS MotherName,
        MAX(t1.Address COLLATE utf8mb4_unicode_ci) AS Address,
        MAX(t1.Phone COLLATE utf8mb4_unicode_ci) AS Phone,
        MAX(t1.Ethnic COLLATE utf8mb4_unicode_ci) AS Ethnic,
        MAX(t1.Referfrom COLLATE utf8mb4_unicode_ci) AS Refrefrom,
        MAX(t1.Remark COLLATE utf8mb4_unicode_ci) AS Remark,
        DATE_FORMAT(MAX(t1.InsertDate), '%Y-%m-%d %H:%i') AS InsertDate,
        DATE_FORMAT(MAX(t1.ModifyDate), '%Y-%m-%d %H:%i') AS ModifyDate,
        MAX(t1.MIGRANT) AS MIGRANT,
        MAX(t1.IDP) AS IDP,
        MAX(t1.SEE) AS SEE,
        MAX(t1.HEAR) AS HEAR,
        MAX(t1.WALK) AS WALK,
        MAX(t1.REMEMBER) AS REMEMBER,
        MAX(t1.WASH) AS WASH,
        MAX(t1.COMMUNICATE) AS COMMUNICATE,
        MAX(t1.DISABILITY) AS DISABILITY,
        MAX(t1.username) AS username
      FROM (
        SELECT 
        
        ORGNAME COLLATE utf8mb4_general_ci AS orgName,
  regid COLLATE utf8mb4_general_ci AS regid,
  PatientName COLLATE utf8mb4_general_ci AS patientName,
  regDate COLLATE utf8mb4_general_ci AS regDate,
  provideddate COLLATE utf8mb4_general_ci AS providedDate,
  TSPNAME COLLATE utf8mb4_general_ci AS tspName,
  VILLAGENAME COLLATE utf8mb4_general_ci AS villageName,
  Sex COLLATE utf8mb4_general_ci AS sex,
  Age COLLATE utf8mb4_general_ci AS age,
  AgeUnit COLLATE utf8mb4_general_ci AS ageUnit,
  Place COLLATE utf8mb4_general_ci AS place,
  Job COLLATE utf8mb4_general_ci AS job,
  Education COLLATE utf8mb4_general_ci AS education,
  Type COLLATE utf8mb4_general_ci AS type,
  MaritalStatus COLLATE utf8mb4_general_ci AS maritalStatus,
  SpouseName COLLATE utf8mb4_general_ci AS spouseName,
  FatherName COLLATE utf8mb4_general_ci AS fatherName,
  MotherName COLLATE utf8mb4_general_ci AS motherName,
  Address COLLATE utf8mb4_general_ci AS address,
  Phone COLLATE utf8mb4_general_ci AS phone,
  Ethnic COLLATE utf8mb4_general_ci AS ethnic,
  Referfrom COLLATE utf8mb4_general_ci AS referFrom,
  Remark COLLATE utf8mb4_general_ci AS remark,
  EthnicOther COLLATE utf8mb4_general_ci AS ethnicOther,
  MIGRANT COLLATE utf8mb4_general_ci AS migrant,
  IDP COLLATE utf8mb4_general_ci AS idp,
  SEE COLLATE utf8mb4_general_ci AS see,
  HEAR COLLATE utf8mb4_general_ci AS hear,
  WALK COLLATE utf8mb4_general_ci AS walk,
  REMEMBER COLLATE utf8mb4_general_ci AS remember,
  WASH COLLATE utf8mb4_general_ci AS wash,
  COMMUNICATE COLLATE utf8mb4_general_ci AS communicate,
  DISABILITY COLLATE utf8mb4_general_ci AS disability,
  InsertDate COLLATE utf8mb4_general_ci AS insertDate,
  ModifyDate COLLATE utf8mb4_general_ci AS modifyDate,
  org COLLATE utf8mb4_general_ci AS org,
  tspId COLLATE utf8mb4_general_ci AS tspId,
  clnid COLLATE utf8mb4_general_ci AS clinicId,
  villagecode COLLATE utf8mb4_general_ci AS villageCode,
  regOrg COLLATE utf8mb4_general_ci AS orgOrg,
  projid COLLATE utf8mb4_general_ci AS projId,
  username COLLATE utf8mb4_general_ci AS username      
        FROM VIEW_REGSERVICE1 
      `;

  const params: any[] = [from, to];

  if (option === 'insertedDate') {
    query += `WHERE insertDate BETWEEN STR_TO_DATE(?, '%Y-%m-%d') AND STR_TO_DATE(?, '%Y-%m-%d')`;
  } else {
    query += `WHERE provideddate BETWEEN STR_TO_DATE(?, '%Y-%m-%d') AND STR_TO_DATE(?, '%Y-%m-%d')`;
  }
  // WHERE ProvidedDate BETWEEN STR_TO_DATE(?, '%Y-%m-%d') AND STR_TO_DATE(?, '%Y-%m-%d')
  // Add dynamic conditions for projects
  if (projects.length > 0) {
    query += ` AND projId IN (${projects.map(() => '?').join(', ')})`;
    params.push(...projects);
  }

  // Add dynamic conditions for clinics
  if (clinics.length > 0) {
    query += ` AND clnId IN (${clinics.map(() => '?').join(', ')})`;
    params.push(...clinics);
  }

  query += `
        UNION ALL
        SELECT 
        
         orgName COLLATE utf8mb4_general_ci AS orgName,
  regid COLLATE utf8mb4_general_ci AS regid,
  patientName COLLATE utf8mb4_general_ci AS patientName,
  regdate COLLATE utf8mb4_general_ci AS regDate,
  provideddate COLLATE utf8mb4_general_ci AS providedDate,
  tspName COLLATE utf8mb4_general_ci AS tspName,
  villageName COLLATE utf8mb4_general_ci AS villageName,
  sex COLLATE utf8mb4_general_ci AS sex,
  Age COLLATE utf8mb4_general_ci AS age,
  AgeUnit COLLATE utf8mb4_general_ci AS ageUnit,
  Place COLLATE utf8mb4_general_ci AS place,
  Job COLLATE utf8mb4_general_ci AS job,
  regEdu COLLATE utf8mb4_general_ci AS education,
  regType COLLATE utf8mb4_general_ci AS type,
  regMarital COLLATE utf8mb4_general_ci AS maritalStatus,
  regSpouse COLLATE utf8mb4_general_ci AS spouseName,
  regFather COLLATE utf8mb4_general_ci AS fatherName,
  regMother COLLATE utf8mb4_general_ci AS motherName,
  regAddress COLLATE utf8mb4_general_ci AS address,
  regPh COLLATE utf8mb4_general_ci AS phone,
  regEthnic COLLATE utf8mb4_general_ci AS ethnic,
  regreffrom COLLATE utf8mb4_general_ci AS referFrom,
  regRemark COLLATE utf8mb4_general_ci AS remark,
  EthnicOther COLLATE utf8mb4_general_ci AS ethnicOther,
  MIGRANT COLLATE utf8mb4_general_ci AS migrant,
  IDP COLLATE utf8mb4_general_ci AS idp,
  SEE COLLATE utf8mb4_general_ci AS see,
  HEAR COLLATE utf8mb4_general_ci AS hear,
  WALK COLLATE utf8mb4_general_ci AS walk,
  REMEMBER COLLATE utf8mb4_general_ci AS remember,
  WASH COLLATE utf8mb4_general_ci AS wash,
  COMMUNICATE COLLATE utf8mb4_general_ci AS communicate,
  DISABILITY COLLATE utf8mb4_general_ci AS disability,
  reginsert COLLATE utf8mb4_general_ci AS insertDate,
  regupdate COLLATE utf8mb4_general_ci AS modifyDate,
  org COLLATE utf8mb4_general_ci AS org,
  tspId COLLATE utf8mb4_general_ci AS tspId,
  clnId COLLATE utf8mb4_general_ci AS clinicId,
  villagecode COLLATE utf8mb4_general_ci AS villageCode,
  regOrg COLLATE utf8mb4_general_ci AS orgOrg,
  projId COLLATE utf8mb4_general_ci AS projId,
  username COLLATE utf8mb4_general_ci AS username
        FROM VIEW_REG 
`;

  if (option === 'insertedDate') {
    query += `WHERE reginsert BETWEEN STR_TO_DATE(?, '%Y-%m-%d') AND STR_TO_DATE(?, '%Y-%m-%d')`;
  } else {
    query += `WHERE provideddate BETWEEN STR_TO_DATE(?, '%Y-%m-%d') AND STR_TO_DATE(?, '%Y-%m-%d')`;
  }
  // Add dynamic conditions for projects
  if (projects.length > 0) {
    query += ` AND projId IN (${projects.map(() => '?').join(', ')})`;
    params.push(...projects);
  }

  // Add dynamic conditions for clinics
  if (clinics.length > 0) {
    query += ` AND clnId IN (${clinics.map(() => '?').join(', ')})`;
    params.push(...clinics);
  }

  query += `

        ) t1
      GROUP BY regid
    ) t2`;

  params.push(from, to);
  // //console.log(query);
  // Execute the query
  const data = await prisma.$queryRawUnsafe(query, ...params);

  return NextResponse.json(data);
}
