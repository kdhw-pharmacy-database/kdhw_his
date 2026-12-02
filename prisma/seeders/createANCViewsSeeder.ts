import prisma from '../client';

export async function createAncViewSeeder() {
  // Your database operations go here
  await prisma.$queryRaw`
-- ANC REPORTS
CREATE OR REPLACE VIEW VIEW_ANC AS 
  select t.orgName AS ORGNAME,
  t.ANregid as RegId,
  t.regName as PatientName,
  t.clnName as ClinicName,
  t.tspName as TownshipName,
  t.villageName,
  t.project_Name as ProjectName,
(CASE t.regSex WHEN 1 THEN 'Male' ELSE 'Female' END) AS Sex, 
(CASE WHEN (t.ageinday) >=365 THEN FORMAT((t.ageinday)/365,0)
WHEN (t.ageinday) <365 AND (t.ageinday) >=30 THEN FORMAT((t.ageinday)/30,0) ELSE FORMAT((t.ageinday),0) END) Age,
 (CASE  WHEN t.ageinday>=365 THEN 'Year' WHEN t.ageinday<365 and t.ageinday>=30 THEN 'Month' ELSE 'Day' END) AS AgeUnit,
--  SQLINES DEMO *** edDate , 'YYYY-MM-DD' ) as ProvidedDate,
t.ANProvidedDate as  ProvidedDate,
(CASE WHEN IFNULL(t.ANLATE,0)=1 THEN 'Yes' ELSE 'No' END) AS Late,
(CASE t.ANPlace WHEN 1 THEN 'Clinic' WHEN 2 THEN 'Outreach' WHEN 3 THEN 'Volunteer' WHEN 4 THEN 'Home' WHEN 5 THEN 'Other' WHEN 6 THEN 'Secondary Care' ELSE '' END) AS ProvidedPlace,
(CASE t.ANProviderPosition WHEN 1 THEN 'EmoCW' WHEN 2 THEN 'MCHW' WHEN 3 THEN 'Medic' WHEN 4 THEN 'CHW' WHEN 5 THEN 'AMW' WHEN 6 THEN 'Nurse' WHEN 7 THEN 'Doctor'  WHEN 8 THEN 'TTBA' WHEN 9 THEN 'Others' WHEN 13 THEN 'Midwife' WHEN 16 THEN 'VHW' WHEN 18 THEN 'PA'   ELSE '' END) AS ProviderPosition,  

(CASE WHEN t.ANG=999 THEN ('') WHEN t.ANG=999.9 THEN ('') WHEN t.ANG=NULL THEN ('') ELSE ( t.ANG) END) as G,
(CASE t.ANP WHEN 999 THEN ('') WHEN 999.9 THEN ('')  WHEN null THEN ('')  ELSE (t.ANP)  END) AS P, 
(CASE t.ANA WHEN 999 THEN ('') WHEN 999.9 THEN ('')WHEN null THEN ('')  ELSE (t.ANA)  END) AS A,
(CASE WHEN t.ANwt=999 THEN ('') WHEN t.ANwt=999.9 THEN ('') WHEN t.ANWt=NULL THEN ('') ELSE ( t.ANWt) END) as Wt,
(CASE WHEN t.ANHt=999 THEN ('') WHEN t.ANHt=999.9 THEN ('') WHEN t.ANHt=NULL THEN ('') ELSE ( t.ANHt) END) as Ht,
(CASE WHEN t.ANMUAC=999 THEN ('') WHEN t.ANMUAC=999.9 THEN ('') WHEN t.ANMUAC=NULL THEN ('') ELSE ( t.ANMUAC) END) as Muac,
(CASE t.ANBP WHEN NULL THEN ('')  ELSE (t.ANBP) END) AS BP, 
(CASE t.ANTemp WHEN 999 THEN ('') WHEN 999.9 THEN ('') WHEN NULL THEN ('')  ELSE (t.ANTemp) END) AS Temp,
(CASE t.ANTemp WHEN 999 THEN ('')  WHEN 999.9 THEN ('') ELSE (CASE t.ANTempUnit WHEN 1 THEN 'Fahrenheit' WHEN 2 THEN 'Celsius' WHEN 999 THEN ('') WHEN null THEN ('')  ELSE (t.ANTempUnit) END)END) AS TempUnit, 
(CASE WHEN t.ANGP=999 THEN ('') WHEN t.ANGP=999.9 THEN ('') WHEN t.ANGP=NULL THEN ('') ELSE ( t.ANGP) END) as GP,
--  SQLINES DEMO *** EN 1 THEN 'Yes'  WHEN 2 THEN 'No' WHEN 999 THEN ('') WHEN 999.9 THEN ('') WHEN NULL THEN ('') WHEN 0 THEN ('')  ELSE ('')  END) AS Odema, 
--  SQLINES DEMO *** tion WHEN 1 THEN 'Yes'  WHEN 2 THEN 'No'  WHEN 999 THEN ('') WHEN 999.9 THEN ('') WHEN NULL THEN ('') WHEN 0 THEN ('')  ELSE ('')  END) AS Presentation,
--  SQLINES DEMO ***   WHEN 999 THEN ('') WHEN 999.9 THEN ('') WHEN null THEN ('')  ELSE (t.anFundalHt) END) AS  FundalHt,
--  SQLINES DEMO ***  1 THEN 'Yes'  WHEN 2 THEN 'No'  WHEN 999 THEN ('') WHEN NULL THEN ('') WHEN 0 THEN ('')  ELSE ('')   END) AS FHS,
(CASE t.ANLab WHEN 1 THEN 'Yes' WHEN 0 THEN 'No'  ELSE '' END) AS Lab,
(CASE t.ANFA  WHEN 1 THEN 'Yes'  WHEN 2 THEN 'No'  WHEN 999 THEN ('') WHEN null THEN ('')  ELSE (t.ANFA) END) AS  FA,
(CASE t.ANFeSO4 WHEN 1 THEN 'Yes'  WHEN 2 THEN 'No'  WHEN 999 THEN ('') WHEN null THEN ('')  ELSE (t.ANFeSO4) END) AS  FeSO4,
(CASE t.ANFC WHEN 1 THEN 'Yes'  WHEN 2 THEN 'No'  WHEN 999 THEN ('') WHEN null THEN ('')  ELSE (t.ANFC) END) AS  FC,
(CASE t.ANB1 WHEN 999 THEN ('') WHEN 999.9 THEN ('') WHEN null THEN ('')  ELSE (t.ANB1) END) AS  B1,
(CASE t.ANB1Unit WHEN 999 THEN ('') WHEN 999.9 THEN ('') WHEN null THEN ('') WHEN 1 THEN '10mg'  WHEN 2 THEN '50mg'  WHEN 3 THEN '100mg' ELSE ('')  END) AS B1Unit, 
(CASE t.anDeworm1 WHEN 1 THEN  'Yes'   ELSE 'No'  END) AS Deworming1stDose,
(CASE t.anDeworm2 WHEN 1 THEN  'Yes'   ELSE 'No'  END) AS Deworming2ndDose,
(CASE t.anTT1 WHEN 1 THEN  'Yes'   ELSE 'No'  END) AS Tetanus1stDose,
(CASE t.anTT2 WHEN 1 THEN  'Yes'   ELSE 'No'  END) AS Tetanus2ndDose,
(CASE t.ANCDK WHEN 1 THEN 'Yes'  WHEN 2 THEN 'No'  WHEN 999 THEN ('') WHEN NULL THEN ('') WHEN 0 THEN ('')  ELSE ('')  END) AS CDK,
(CASE t.ANNBK WHEN 1 THEN 'Yes'  WHEN 2 THEN 'No'  WHEN 999 THEN ('') WHEN NULL THEN ('') WHEN 0 THEN ('')  ELSE ('')  END) AS NBK,
t. Anindirectdx OtherDiagnosis,t. Anindirecttx TreatmentComlications,
(CASE t.anHE1 WHEN 1 THEN 'Yes'  WHEN 999 THEN ('') WHEN NULL THEN ('') WHEN 0 THEN ('')  ELSE ('')  END) AS MaternalNutritionHE,
(CASE t.anHE2 WHEN 1 THEN 'Yes'  WHEN 999 THEN ('') WHEN NULL THEN ('') WHEN 0 THEN ('')  ELSE ('')  END) AS FamilyPlanningHE,
(CASE t.anHE3 WHEN 1 THEN 'Yes'  WHEN 999 THEN ('') WHEN NULL THEN ('') WHEN 0 THEN ('')  ELSE ('')  END) AS NewBornCareHE,
(CASE t.anHE4 WHEN 1 THEN 'Yes'  WHEN 999 THEN ('') WHEN NULL THEN ('') WHEN 0 THEN ('')  ELSE ('')  END) AS DeliveryPlanHE,
(CASE t.anHE5 WHEN 1 THEN 'Yes'  WHEN 999 THEN ('') WHEN NULL THEN ('') WHEN 0 THEN ('')  ELSE ('')  END) AS EmergencyResponsePlanHE,
(CASE t.anHE6 WHEN 1 THEN 'Yes'  WHEN 999 THEN ('') WHEN NULL THEN ('') WHEN 0 THEN ('')  ELSE ('')  END) AS DangerSignsHE,
(CASE t.anHE7 WHEN 1 THEN 'Yes'  WHEN 999 THEN ('') WHEN NULL THEN ('') WHEN 0 THEN ('')  ELSE ('')  END) AS ExclusiveBreastFeedingHE,
(CASE t.anHE8 WHEN 1 THEN 'Yes'  WHEN 999 THEN ('') WHEN NULL THEN ('') WHEN 0 THEN ('')  ELSE ('')  END) AS RTIsHIVSTIHE,
(CASE t.anHE9 WHEN 1 THEN 'Yes'  WHEN 999 THEN ('') WHEN NULL THEN ('') WHEN 0 THEN ('')  ELSE ('')  END) AS ImmunizationHE,
(CASE t.anHE10 WHEN 1 THEN 'Yes'  WHEN 999 THEN ('') WHEN NULL THEN ('') WHEN 0 THEN ('')  ELSE ('')  END) AS RestWorkHE,
(CASE t.anHE11 WHEN 1 THEN 'Yes'  WHEN 999 THEN ('') WHEN NULL THEN ('') WHEN 0 THEN ('')  ELSE ('')  END) AS HygieneHE,
(CASE t.anHE12 WHEN 1 THEN 'Yes'  WHEN 999 THEN ('') WHEN NULL THEN ('') WHEN 0 THEN ('')  ELSE ('')  END) AS DrugAlcoholUseHE,
(CASE t.anHE13 WHEN 1 THEN 'Yes'  WHEN 999 THEN ('') WHEN NULL THEN ('') WHEN 0 THEN ('')  ELSE ('')  END) AS SmokingHE,
(CASE t.ANOutcome WHEN 1 THEN 'OPD' WHEN 2 THEN 'IPD' WHEN 3 THEN 'Referral' WHEN 4 THEN 'Death' WHEN 5 THEN 'Discharge'  WHEN 0 THEN '' WHEN 999 THEN '' ELSE '' END) AS  Outcome,
(CASE t.ANRefto WHEN 1 THEN 'GOV Hospital' WHEN 2 THEN 'MaeTao Cinic' WHEN 3 THEN 'NGO' WHEN 4 THEN 'Thai Hospital' WHEN 5 THEN 'Other'  WHEN 0 THEN '' WHEN 999 THEN '' ELSE '' END) AS Refto,
(CASE (t.ANRefreason) WHEN 'null' THEN ''  WHEN NULL THEN  '' ELSE (t.ANRefreason) END) AS Refreason,
 (CASE (t.ANRefToOther) WHEN 'null' THEN ''  WHEN NULL THEN  '' ELSE (t.ANRefToOther) END) AS ReferraltoOther,
(CASE t.ANDeathreason  WHEN 'null' THEN ''  WHEN NULL THEN '' ELSE t.ANDeathreason  END) AS Deathreason,
(CASE t.ANVisit WHEN 999 THEN ('') WHEN null THEN ('')  ELSE (t.ANVisit) END) AS  Visit,
(CASE t.ANVtCount WHEN 999 THEN ('') WHEN null THEN ('')  ELSE (t.ANVtCount) END) AS  VtCount,
(CASE t.ANVisitTiming WHEN 999 THEN ('') WHEN null THEN ('')  ELSE (t.ANVisitTiming) END) AS  VisitTiming,
(CASE t.ANVisitSkill WHEN 999 THEN ('') WHEN null THEN ('')  ELSE (t.ANVisitSkill) END) AS  VisitSkill,
(CASE t.ANVisitTimingSkill  WHEN 999 THEN ('')  WHEN null THEN ('')  ELSE (t.ANVisitTimingSkill) END) AS  VisitTimingSkill,
(CASE t.ANOther WHEN 'null' THEN ''  WHEN NULL THEN '' ELSE t.ANOther END) AS ErrorCommentRemark,
(CASE anType2 WHEN 1 THEN 'New' WHEN 2 THEN 'Old' ELSE '' END ) anVISITNew,
(CASE anMigrant WHEN 1 THEN 'Yes' WHEN 2 THEN 'No' ELSE '' END ) MigrantWorker,
(CASE anIDP WHEN 1 THEN 'Yes' WHEN 2 THEN 'No' ELSE '' END ) IDP,
(CASE anDSee WHEN 1 THEN 'No difficulty' WHEN 2 THEN 'Some difficulties'  WHEN 3 THEN 'A lot of difficulties'  WHEN 4 THEN 'Cannot do it at all'  WHEN 9 THEN 'NA'  ELSE '' END ) DSee,
(CASE anDHear WHEN 1 THEN 'No difficulty' WHEN 2 THEN 'Some difficulties'  WHEN 3 THEN 'A lot of difficulties'  WHEN 4 THEN 'Cannot do it at all'  WHEN 9 THEN 'NA'  ELSE '' END ) DHear,
(CASE anDWalk WHEN 1 THEN 'No difficulty' WHEN 2 THEN 'Some difficulties'  WHEN 3 THEN 'A lot of difficulties'  WHEN 4 THEN 'Cannot do it at all'  WHEN 9 THEN 'NA'  ELSE '' END ) DWalk,
(CASE anDRembr WHEN 1 THEN 'No difficulty' WHEN 2 THEN 'Some difficulties'  WHEN 3 THEN 'A lot of difficulties'  WHEN 4 THEN 'Cannot do it at all'  WHEN 9 THEN 'NA'  ELSE '' END ) DRemember,
(CASE anDWash WHEN 1 THEN 'No difficulty' WHEN 2 THEN 'Some difficulties'  WHEN 3 THEN 'A lot of difficulties'  WHEN 4 THEN 'Cannot do it at all'  WHEN 9 THEN 'NA'  ELSE '' END ) DWash,
(CASE anDCommu WHEN 1 THEN 'No difficulty' WHEN 2 THEN 'Some difficulties'  WHEN 3 THEN 'A lot of difficulties'  WHEN 4 THEN 'Cannot do it at all'  WHEN 9 THEN 'NA'  ELSE '' END ) DCommunication,
(CASE anDisability WHEN 1 THEN 'Yes' WHEN 2 THEN 'No' ELSE '' END ) Disability,(CASE t.ANFAFESO4 WHEN 999 THEN ('') WHEN 999.9 THEN ('') WHEN null THEN ('')  ELSE (t.ANFAFESO4) END) AS  FAFESO4,
--  SQLINES DEMO *** rtDate,
-- SQLINES DEMO *** ifyDate,
DATE_FORMAT(t.ANInsert , '%Y-%m-%d %H:%i:%s' )  as InsertDate,
DATE_FORMAT(t.ANUpdate , '%Y-%m-%d %H:%i:%s' ) as ModifyDate,
t.ANClnid as clnId,t.ANtsp as tspId,t.ANVillage as Villagecode, t.ANproject as ProjID, t.ANorg as org,t.anUsrLogin as username
from (
select tt.*,b.regAge,b.regAgeUnit,b.regDate,DATEDIFF(tt.ANprovideddate,b.regDate) + (b.regAge* b.regAgeUnit) as ageinday,b.regSex,b.regName,org.org_Name orgName,cln.cln_Name clnName,pro.project_Name,tsp.tsp_Name tspName,v.village_name villageName  from (
SELECT a.* FROM TBL_ANC a where a.ANstatus<3 ) tt
left join TBL_REG b on tt.ANregid=b.regid
left join TBL_VILLAGE v on tt.ANvillage=v.village_code
left join TBL_TOWNSHIP tsp on tt.ANtsp=tsp.tsp_id
left join TBL_CLINIC cln on tt.ANclnid=cln.cln_id
left join TBL_PROJECT pro on tt.ANproject=pro.project_id
left join TBL_ORG org on tt.ANorg=org.org_id ) t;
`;

  //console.log('create views seeded successfully. Set foregin key check 0');
}
