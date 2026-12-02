import prisma from '@/prisma/client';
import { NextRequest, NextResponse } from 'next/server';
import { KDHWORGCODE } from '@/lib/constants';
import { authSession, logUserAction } from '@/lib/serverUtils';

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
        `ANC export ${from} to ${to} ${projects}`, // action
        'export' // actionType
      );
    }
  } catch (error) {
    console.error('Error logging user action:', error);
  }

  if (isCount) {
    let query = `
        SELECT COUNT(*) as rowCount
        FROM VIEW_ANC
        WHERE ProvidedDate BETWEEN STR_TO_DATE(?, '%Y-%m-%d') AND STR_TO_DATE(?, '%Y-%m-%d')
          AND Org = ?`;

    const params: any[] = [from, to, KDHWORGCODE];

    // Add condition for projects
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

  let query = `
      SELECT 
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
      G AS G,
      P AS P,
      A AS A,
      Wt AS WT,
      Ht AS HT,
      BMI AS BMI,
      Muac AS MUAC,
      BP AS BP,
      Temp AS TEMP,
      TempUnit AS TEMPUNIT,
      GP AS GP,
      Lab AS LAB,
      FA AS FA,
      FeSo4 AS FESO4,
      FC AS FC,
      B1 AS B1,
      B1Unit AS B1UNIT,
      Deworming1stDose AS DEWORMING1STDose,
      Deworming2ndDose AS DEWORMING2NDDose,
      Tetanus1stDose AS TETANUS1STDose,
      Tetanus2ndDose AS TETANUS2NDDose,
      CDK AS CDK,
      NBK AS NBK,
      MaternalNutritionHE AS MATERNALNUTRITIONHE,
      FamilyPlanningHE AS FAMILYPLANNINGHE,
      NewBornCareHE AS NEWBORNCAREHE,
      DeliveryPlanHE AS DELIVERYPLANHE,
      EmergencyResponsePlanHE AS EMERGENCYRESPONSEPLANHE,
      DangerSignsHE AS DANGERSIGNSHE,
      ExclusiveBreastFeedingHE AS EXCLUSIVEBREASTFEEDINGHE,
      RTIsHIVSTIHE AS RTISHIVSTIHE,
      ImmunizationHE AS IMMUNIZATIONHE,
      RestWorkHE AS RESTWORKHE,
      HygieneHE AS HYGIENEHE,
      DrugAlcoholUseHE AS DRUGALCOHOLUSEHE,
      SmokingHE AS SMOKINGHE,
      Outcome AS OUTCOME,
      Refto AS REFTO,
      Refreason AS REFREASON,
      ReferraltoOther AS REFERRALTOOTHER,
      Deathreason AS DEATHREASON,
      Visit AS VISIT,
      VtCount AS VTCOUNT,
      VisitSkill AS VISITSKILL,
      VisitTiming AS VISITTIMING,
      VisitTimingSkill AS VISITTIMINGSKILL,
      ErrorCommentRemark AS ERRORCOMMENTREMARK,
      InsertDate AS INSERTDATE,
      ModifyDate AS MODIFYDATE,
      MigrantWorker AS MIGRANTWORKER,
      IDP AS IDP,
      DSee AS DSEE,
      DHear AS DHEAR,
      DWalk AS DWALK,
      DRemember AS DREMEMBER,
      DWash AS DWASH,
      DCommunication AS DCOMMUNICATION,
      Disability AS DISABILITY,
      FAFESO4 AS FAFESO4,
      OTHERDIAGNOSIS AS OTHERDIAGNOSIS,
      TREATMENTCOMLICATIONS AS TREATMENTCOMLICATIONS,
      username AS USERNAME
    FROM VIEW_ANC
   `;

  // WHERE ProvidedDate BETWEEN STR_TO_DATE(?, '%Y-%m-%d') AND STR_TO_DATE(?, '%Y-%m-%d')
  if (option === 'insertedDate') {
    query += `WHERE InsertDate BETWEEN STR_TO_DATE(?, '%Y-%m-%d') AND STR_TO_DATE(?, '%Y-%m-%d') AND org = ?`;
  } else {
    query += `WHERE ProvidedDate BETWEEN STR_TO_DATE(?, '%Y-%m-%d') AND STR_TO_DATE(?, '%Y-%m-%d') AND org = ?`;
  }

  const params: any[] = [from, to, KDHWORGCODE];
  // Add condition for projects
  if (projects.length > 0) {
    query += ` AND projId IN (${projects.map(() => '?').join(', ')})`;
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
