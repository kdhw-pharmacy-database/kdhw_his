-- VIEW ANC REPORTS
CREATE OR REPLACE VIEW `VIEW_ANC` AS 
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
t.ANClnid as clnId,t.ANtsp as tspId,t.ANVillage as Villagecode, t.ANproject as ProjID, t.ANorg as org
from (
select tt.*,b.regAge,b.regAgeUnit,b.regDate,DATEDIFF(tt.ANprovideddate,b.regDate) + (b.regAge* b.regAgeUnit) as ageinday,b.regSex,b.regName,org.org_Name orgName,cln.cln_Name clnName,pro.project_Name,tsp.tsp_Name tspName,v.village_name villageName  from (
SELECT a.* FROM tbl_anc a where a.ANstatus<3 ) tt
left join tbl_reg b on tt.ANregid=b.regid
left join TBL_village v on tt.ANvillage=v.village_code
left join tbl_township tsp on tt.ANtsp=tsp.tsp_id
left join tbl_clinic cln on tt.ANclnid=cln.cln_id
left join tbl_project pro on tt.ANproject=pro.project_id
left join tbl_org org on tt.ANorg=org.org_id ) t
;
-- VIEW ANC V2
CREATE OR REPLACE VIEW `VIEW_ANC_v2` AS 
WITH ANC_CTE AS (
    SELECT 
        ANREGID,
        ANPROVIDEDDATE,
        ANG,
        ANGP,
        ANPROVIDERPOSITION,
        ROW_NUMBER() OVER (PARTITION BY ANREGID, ANG ORDER BY ANPROVIDEDDATE) AS ANVISIT,
        CASE 
            WHEN ANPROVIDERPOSITION IN (1,2,6,7,12) 
            THEN ROW_NUMBER() OVER (PARTITION BY ANREGID, ANG ORDER BY ANPROVIDEDDATE) 
            ELSE 0 
        END AS ANVISITSKILL,
        SUM(CASE WHEN ANPROVIDERPOSITION IN (1,2,6,7,12) THEN 1 ELSE 0 END) OVER 
            (PARTITION BY ANREGID, ANG ORDER BY ANPROVIDEDDATE) AS ANVISITTIMINGSKILL,
        CASE 
            WHEN ANGP < 15 THEN 1
            WHEN ANGP < 29 THEN 2
            WHEN ANGP < 35 THEN 3
            ELSE 4
        END AS ANVISITTIMING
    FROM 
        TBL_ANC
    WHERE ANSTATUS < 3
)
SELECT 
    t.OrgName AS ORGNAME,
    t.ANRegID AS REGID,
    t.RegName AS PATIENTNAME,
    t.ClnName AS CLINICNAME,
    t.TspName AS TOWNSHIPNAME,
    t.VillageName AS VILLAGENAME,
    t.Project_Name AS PROJECTNAME,
    (CASE t.RegSex WHEN 1 THEN 'Male' ELSE 'Female' END) AS SEX,
    (CASE WHEN (t.AgeInDay) >= 365 THEN FORMAT((t.AgeInDay)/365,0)
          WHEN (t.AgeInDay) < 365 AND (t.AgeInDay) >= 30 THEN FORMAT((t.AgeInDay)/30,0) 
          ELSE FORMAT((t.AgeInDay),0) END) AS AGE,
    (CASE WHEN t.AgeInDay >= 365 THEN 'Year' 
          WHEN t.AgeInDay < 365 AND t.AgeInDay >= 30 THEN 'Month' 
          ELSE 'Day' END) AS AGEUNIT,
    t.ANProvidedDate AS PROVIDEDDATE,
    (CASE t.ANPlace WHEN 1 THEN 'Clinic' WHEN 2 THEN 'Outreach' WHEN 3 THEN 'Volunteer' 
          WHEN 4 THEN 'Home' WHEN 5 THEN 'Other' WHEN 6 THEN 'Secondary Care' ELSE '' END) AS PROVIDEDPLACE,
    (CASE t.ANProviderPosition WHEN 1 THEN 'EmoCW' WHEN 2 THEN 'MCHW' WHEN 3 THEN 'Medic' 
          WHEN 4 THEN 'CHW' WHEN 5 THEN 'AMW' WHEN 6 THEN 'Nurse' WHEN 7 THEN 'Doctor' 
          WHEN 8 THEN 'TTBA' WHEN 9 THEN 'Others' WHEN 13 THEN 'Midwife' WHEN 16 THEN 'VHW' 
          WHEN 18 THEN 'PA' ELSE '' END) AS PROVIDERPOSITION,
    (CASE WHEN t.ANG = 999 THEN ('') WHEN t.ANG = 999.9 THEN ('') WHEN t.ANG IS NULL THEN ('') 
          ELSE (t.ANG) END) AS G,
    (CASE WHEN t.ANP = 999 THEN ('') WHEN t.ANP = 999.9 THEN ('') WHEN t.ANP IS NULL THEN ('') 
          ELSE (t.ANP) END) AS P,
    (CASE WHEN t.ANA = 999 THEN ('') WHEN t.ANA = 999.9 THEN ('') WHEN t.ANA IS NULL THEN ('') 
          ELSE (t.ANA) END) AS A,
    (CASE WHEN t.ANWt = 999 THEN ('') WHEN t.ANWt = 999.9 THEN ('') WHEN t.ANWt IS NULL THEN ('') 
          ELSE (t.ANWt) END) AS WT,
    (CASE WHEN t.ANHt = 999 THEN ('') WHEN t.ANHt = 999.9 THEN ('') WHEN t.ANHt IS NULL THEN ('') 
          ELSE (t.ANHt) END) AS HT,
    (CASE WHEN t.ANMUAC = 999 THEN ('') WHEN t.ANMUAC = 999.9 THEN ('') WHEN t.ANMUAC IS NULL THEN ('') 
          ELSE (t.ANMUAC) END) AS MUAC,
    (CASE WHEN t.ANBP IS NULL THEN ('') ELSE (t.ANBP) END) AS BP,
    (CASE WHEN t.ANTemp = 999 THEN ('') WHEN t.ANTemp = 999.9 THEN ('') WHEN t.ANTemp IS NULL THEN ('') 
          ELSE (t.ANTemp) END) AS TEMP,
    (CASE WHEN t.ANTemp = 999 THEN ('') WHEN t.ANTemp = 999.9 THEN ('') 
          ELSE (CASE t.ANTempUnit WHEN 1 THEN 'Fahrenheit' WHEN 2 THEN 'Celsius' 
                   WHEN 999 THEN ('') WHEN NULL THEN ('') ELSE (t.ANTempUnit) END) END) AS TEMPUNIT,
    (CASE WHEN t.ANGP = 999 THEN ('') WHEN t.ANGP = 999.9 THEN ('') WHEN t.ANGP IS NULL THEN ('') 
          ELSE (t.ANGP) END) AS GP,
    (CASE t.ANLab WHEN 1 THEN 'Yes' WHEN 0 THEN 'No' ELSE '' END) AS LAB,
    (CASE t.ANFA WHEN 1 THEN 'Yes' WHEN 2 THEN 'No' WHEN 999 THEN ('') WHEN NULL THEN ('') 
          ELSE (t.ANFA) END) AS FA,
    (CASE t.ANFeSO4 WHEN 1 THEN 'Yes' WHEN 2 THEN 'No' WHEN 999 THEN ('') WHEN NULL THEN ('') 
          ELSE (t.ANFeSO4) END) AS FESO4,
    (CASE t.ANFC WHEN 1 THEN 'Yes' WHEN 2 THEN 'No' WHEN 999 THEN ('') WHEN NULL THEN ('') 
          ELSE (t.ANFC) END) AS FC,
    (CASE WHEN t.ANB1 = 999 THEN ('') WHEN t.ANB1 = 999.9 THEN ('') WHEN t.ANB1 IS NULL THEN ('') 
          ELSE (t.ANB1) END) AS B1,
    (CASE t.ANB1Unit WHEN 999 THEN ('') WHEN 999.9 THEN ('') WHEN NULL THEN ('') WHEN 1 THEN '10mg' 
          WHEN 2 THEN '50mg' WHEN 3 THEN '100mg' ELSE ('') END) AS B1UNIT,
    (CASE t.ANDeworm1 WHEN 1 THEN 'Yes' ELSE 'No' END) AS DEWORMING1STDOSE,
    (CASE t.ANDeworm2 WHEN 1 THEN 'Yes' ELSE 'No' END) AS DEWORMING2NDDOSE,
    (CASE t.ANTT1 WHEN 1 THEN 'Yes' ELSE 'No' END) AS TETANUS1STDOSE,
    (CASE t.ANTT2 WHEN 1 THEN 'Yes' ELSE 'No' END) AS TETANUS2NDDOSE,
    (CASE t.ANCDK WHEN 1 THEN 'Yes' WHEN 2 THEN 'No' WHEN 999 THEN ('') WHEN NULL THEN ('') 
          WHEN 0 THEN ('') ELSE ('') END) AS CDK,
    (CASE t.ANNBK WHEN 1 THEN 'Yes' WHEN 2 THEN 'No' WHEN 999 THEN ('') WHEN NULL THEN ('') 
          WHEN 0 THEN ('') ELSE ('') END) AS NBK,
    t.ANIndirectDX AS OTHERDIAGNOSIS,
    t.ANIndirectTX AS TREATMENTCOMPLICATIONS,
    (CASE t.ANHE1 WHEN 1 THEN 'Yes' WHEN 999 THEN ('') WHEN NULL THEN ('') WHEN 0 THEN ('') 
          ELSE ('') END) AS MATERNALNUTRITIONHE,
    (CASE t.ANHE2 WHEN 1 THEN 'Yes' WHEN 999 THEN ('') WHEN NULL THEN ('') WHEN 0 THEN ('') 
          ELSE ('') END) AS FAMILYPLANNINGHE,
    (CASE t.ANHE3 WHEN 1 THEN 'Yes' WHEN 999 THEN ('') WHEN NULL THEN ('') WHEN 0 THEN ('') 
          ELSE ('') END) AS NEWBORNCAREHE,
    (CASE t.ANHE4 WHEN 1 THEN 'Yes' WHEN 999 THEN ('') WHEN NULL THEN ('') WHEN 0 THEN ('') 
          ELSE ('') END) AS DELIVERYPLANHE,
    (CASE t.ANHE5 WHEN 1 THEN 'Yes' WHEN 999 THEN ('') WHEN NULL THEN ('') WHEN 0 THEN ('') 
          ELSE ('') END) AS EMERGENCYRESPONSEPLANHE,
    (CASE t.ANHE6 WHEN 1 THEN 'Yes' WHEN 999 THEN ('') WHEN NULL THEN ('') WHEN 0 THEN ('') 
          ELSE ('') END) AS DANGERSIGNSHE,
    (CASE t.ANHE7 WHEN 1 THEN 'Yes' WHEN 999 THEN ('') WHEN NULL THEN ('') WHEN 0 THEN ('') 
          ELSE ('') END) AS EXCLUSIVEBREASTFEEDINGHE,
    (CASE t.ANHE8 WHEN 1 THEN 'Yes' WHEN 999 THEN ('') WHEN NULL THEN ('') WHEN 0 THEN ('') 
          ELSE ('') END) AS RTISHIVSTIHE,
    (CASE t.ANHE9 WHEN 1 THEN 'Yes' WHEN 999 THEN ('') WHEN NULL THEN ('') WHEN 0 THEN ('') 
          ELSE ('') END) AS IMMUNIZATIONHE,
    (CASE t.ANHE10 WHEN 1 THEN 'Yes' WHEN 999 THEN ('') WHEN NULL THEN ('') WHEN 0 THEN ('') 
          ELSE ('') END) AS RESTWORKHE,
    (CASE t.ANHE11 WHEN 1 THEN 'Yes' WHEN 999 THEN ('') WHEN NULL THEN ('') WHEN 0 THEN ('') 
          ELSE ('') END) AS HYGIENEHE,
    (CASE t.ANHE12 WHEN 1 THEN 'Yes' WHEN 999 THEN ('') WHEN NULL THEN ('') WHEN 0 THEN ('') 
          ELSE ('') END) AS DRUGALCOHOLUSEHE,
    (CASE t.ANHE13 WHEN 1 THEN 'Yes' WHEN 999 THEN ('') WHEN NULL THEN ('') WHEN 0 THEN ('') 
          ELSE ('') END) AS SMOKINGHE,
    (CASE t.ANOutcome WHEN 1 THEN 'OPD' WHEN 2 THEN 'IPD' WHEN 3 THEN 'Referral' WHEN 4 THEN 'Death' 
          WHEN 5 THEN 'Discharge' WHEN 0 THEN '' WHEN 999 THEN '' ELSE '' END) AS OUTCOME,
    (CASE t.ANRefTo WHEN 1 THEN 'GOV Hospital' WHEN 2 THEN 'MaeTao Clinic' WHEN 3 THEN 'NGO' 
          WHEN 4 THEN 'Thai Hospital' WHEN 5 THEN 'Other' WHEN 0 THEN '' WHEN 999 THEN '' ELSE '' END) AS REFTO,
    (CASE WHEN t.ANRefReason = 'null' THEN '' WHEN t.ANRefReason IS NULL THEN '' 
          ELSE (t.ANRefReason) END) AS REFREASON,
    (CASE WHEN t.ANRefToOther = 'null' THEN '' WHEN t.ANRefToOther IS NULL THEN '' 
          ELSE (t.ANRefToOther) END) AS REFERRALTOOTHER,
    (CASE WHEN t.ANDeathReason = 'null' THEN '' WHEN t.ANDeathReason IS NULL THEN '' 
          ELSE t.ANDeathReason END) AS DEATHREASON,
    anc.ANVISIT AS VISIT,
    (CASE WHEN t.ANVtCount = 999 THEN ('') WHEN t.ANVtCount IS NULL THEN ('') 
          ELSE (t.ANVtCount) END) AS VTCOUNT,
    anc.ANVISITSKILL AS VISITSKILL,
    anc.ANVISITTIMING AS VISITTIMING,
    anc.ANVISITTIMINGSKILL AS VISITTIMINGSKILL,
    (CASE WHEN t.ANOther = 'null' THEN '' WHEN t.ANOther IS NULL THEN '' 
          ELSE t.ANOther END) AS ERRORCOMMENTREMARK,
    (CASE ANType2 WHEN 1 THEN 'New' WHEN 2 THEN 'Old' ELSE '' END) AS VISITNEW,
    (CASE ANMigrant WHEN 1 THEN 'Yes' WHEN 2 THEN 'No' ELSE '' END) AS MIGRANTWORKER,
    (CASE ANIDP WHEN 1 THEN 'Yes' WHEN 2 THEN 'No' ELSE '' END) AS IDP,
    (CASE ANDSee WHEN 1 THEN 'No difficulty' WHEN 2 THEN 'Some difficulties' WHEN 3 THEN 'A lot of difficulties' 
          WHEN 4 THEN 'Cannot do it at all' WHEN 9 THEN 'NA' ELSE '' END) AS DSEE,
    (CASE ANDHear WHEN 1 THEN 'No difficulty' WHEN 2 THEN 'Some difficulties' WHEN 3 THEN 'A lot of difficulties' 
          WHEN 4 THEN 'Cannot do it at all' WHEN 9 THEN 'NA' ELSE '' END) AS DHEAR,
    (CASE ANDWalk WHEN 1 THEN 'No difficulty' WHEN 2 THEN 'Some difficulties' WHEN 3 THEN 'A lot of difficulties' 
          WHEN 4 THEN 'Cannot do it at all' WHEN 9 THEN 'NA' ELSE '' END) AS DWALK,
    (CASE ANDRembr WHEN 1 THEN 'No difficulty' WHEN 2 THEN 'Some difficulties' WHEN 3 THEN 'A lot of difficulties' 
          WHEN 4 THEN 'Cannot do it at all' WHEN 9 THEN 'NA' ELSE '' END) AS DREMEMBER,
    (CASE ANDWash WHEN 1 THEN 'No difficulty' WHEN 2 THEN 'Some difficulties' WHEN 3 THEN 'A lot of difficulties' 
          WHEN 4 THEN 'Cannot do it at all' WHEN 9 THEN 'NA' ELSE '' END) AS DWASH,
    (CASE ANDCommu WHEN 1 THEN 'No difficulty' WHEN 2 THEN 'Some difficulties' WHEN 3 THEN 'A lot of difficulties' 
          WHEN 4 THEN 'Cannot do it at all' WHEN 9 THEN 'NA' ELSE '' END) AS DCOMMUNICATION,
    (CASE ANDisability WHEN 1 THEN 'Yes' WHEN 2 THEN 'No' ELSE '' END) AS DISABILITY,
    (CASE WHEN t.ANFAFESO4 = 999 THEN ('') WHEN t.ANFAFESO4 = 999.9 THEN ('') WHEN t.ANFAFESO4 IS NULL THEN ('') 
          ELSE (t.ANFAFESO4) END) AS FAFESO4,
    DATE_FORMAT(t.ANInsert, '%Y-%m-%d %H:%i:%s') AS INSERTDATE,
    DATE_FORMAT(t.ANUpdate, '%Y-%m-%d %H:%i:%s') AS MODIFYDATE,
    t.ANClnID AS CLNID,
    t.ANTsp AS TSPID,
    t.ANVillage AS VILLAGECODE,
    t.ANProject AS PROJID,
    t.ANOrg AS ORG
FROM (
    SELECT tt.*, b.RegAge, b.RegAgeUnit, b.RegDate, 
           DATEDIFF(tt.ANProvidedDate, b.RegDate) + (b.RegAge * b.RegAgeUnit) AS AgeInDay,
           b.RegSex, b.RegName, org.Org_Name AS OrgName, cln.Cln_Name AS ClnName,
           pro.Project_Name, tsp.Tsp_Name AS TspName, v.Village_Name AS VillageName
    FROM TBL_ANC tt
    LEFT JOIN TBL_REG b ON tt.ANRegID = b.RegID
    LEFT JOIN TBL_VILLAGE v ON tt.ANVillage = v.Village_Code
    LEFT JOIN TBL_TOWNSHIP tsp ON tt.ANTsp = tsp.Tsp_ID
    LEFT JOIN TBL_CLINIC cln ON tt.ANClnID = cln.Cln_ID
    LEFT JOIN TBL_PROJECT pro ON tt.ANProject = pro.Project_ID
    LEFT JOIN TBL_ORG org ON tt.ANOrg = org.Org_ID
    WHERE tt.ANStatus < 3
) t
LEFT JOIN ANC_CTE anc ON t.ANRegID = anc.ANREGID;
-- UPDATE AN VISIT COUNT 
CASE 
    WHEN ANVISITTIMING > 0 THEN ROW_NUMBER() OVER (PARTITION BY ANREGID, ANG ORDER BY ANPROVIDEDDATE)
    ELSE 0
END AS ANVISITCOUNT
-- BACKUP CTE 

UPDATE TBL_ANC AS A
JOIN (
    SELECT 
        ID,
        ROW_NUMBER() OVER (PARTITION BY ANREGID, ANG ORDER BY ANPROVIDEDDATE) AS ANVISIT,
        ROW_NUMBER() OVER (PARTITION BY ANREGID, ANG ORDER BY ANPROVIDEDDATE) AS ANVISITCOUNT, -- Added for ANVISITCOUNT
        CASE 
            WHEN ANPROVIDERPOSITION IN (1,2,6,7,12) 
            THEN ROW_NUMBER() OVER (PARTITION BY ANREGID, ANG ORDER BY ANPROVIDEDDATE)
            ELSE 0 
        END AS ANVISITSKILL,
        CASE 
            WHEN ANPROVIDERPOSITION IN (1,2,6,7,12) 
            THEN SUM(1) OVER (PARTITION BY ANREGID, ANG ORDER BY ANPROVIDEDDATE ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)
            ELSE 0
        END AS ANVISITTIMINGSKILL,
        CASE 
            WHEN ANGP < 15 THEN 1
            WHEN ANGP < 29 THEN 2
            WHEN ANGP < 35 THEN 3
            ELSE 4
        END AS ANVISITTIMING,
        SUM(CASE 
                WHEN (CASE WHEN ANGP < 15 THEN 1 WHEN ANGP < 29 THEN 2 WHEN ANGP < 35 THEN 3 ELSE 4 END) = 1 
                THEN 1 ELSE 0 
            END
        ) OVER (PARTITION BY ANREGID, ANG ORDER BY ANPROVIDEDDATE ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS ANVISITCOUNT
    FROM TBL_ANC
    WHERE ANPROVIDEDDATE BETWEEN '2024-12-21' AND '2025-03-20'
      AND ANPROJECT = 'P-001'
      AND ANSTATUS < 3
) AS CTE 
ON A.ID = CTE.ID
SET 
    A.ANVISIT = CTE.ANVISIT,
    A.ANVISITSKILL = CTE.ANVISITSKILL,
    A.ANVISITTIMING = CTE.ANVISITTIMING,
    A.ANVISITTIMINGSKILL = CTE.ANVISITTIMINGSKILL,
    A.ANVISITCOUNT = CTE.ANVISITCOUNT;



-- LAST UPDATE ANC CTE QUERY
UPDATE TBL_ANC AS A
JOIN (
    SELECT 
        ID,
        ROW_NUMBER() OVER (PARTITION BY ANREGID, ANG ORDER BY ANPROVIDEDDATE) AS ANVISIT,
        CASE 
            WHEN ANPROVIDERPOSITION IN (1,2,6,7,12) 
            THEN ROW_NUMBER() OVER (PARTITION BY ANREGID, ANG ORDER BY ANPROVIDEDDATE)
            ELSE 0 
        END AS ANVISITSKILL,
        CASE 
            WHEN ANPROVIDERPOSITION IN (1,2,6,7,12) 
            THEN SUM(1) OVER (PARTITION BY ANREGID, ANG ORDER BY ANPROVIDEDDATE 
                              ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)
            ELSE 0
        END AS ANVISITTIMINGSKILL,
        CASE 
            WHEN ANGP < 15 THEN 1
            WHEN ANGP < 29 THEN 2
            WHEN ANGP < 35 THEN 3
            ELSE 4
        END AS ANVISITTIMING
    FROM TBL_ANC
    WHERE ANPROVIDEDDATE BETWEEN '2024-12-21' AND '2025-03-20'
    AND ANPROJECT = 'P-001'
    AND ANSTATUS < 3
) AS CTE ON A.ID = CTE.ID
SET 
    A.ANVISIT = CTE.ANVISIT,
    A.ANVISITSKILL = CTE.ANVISITSKILL,
    A.ANVISITTIMING = CTE.ANVISITTIMING,
    A.ANVISITTIMINGSKILL = CTE.ANVISITTIMINGSKILL;
-- ANC UPDATE CTE QUERY
UPDATE TBL_ANC AS A
JOIN (
    SELECT 
        ID,
        ROW_NUMBER() OVER (PARTITION BY ANREGID, ANG ORDER BY ANPROVIDEDDATE) AS ANVISIT,
        CASE 
            WHEN ANPROVIDERPOSITION IN (1,2,6,7,12) 
            THEN ROW_NUMBER() OVER (PARTITION BY ANREGID, ANG ORDER BY ANPROVIDEDDATE)
            ELSE 0 
        END AS ANVISITSKILL,
        CASE 
            WHEN ANPROVIDERPOSITION IN (1,2,6,7,12) 
            THEN SUM(1) OVER (PARTITION BY ANREGID, ANG ORDER BY ANPROVIDEDDATE 
                              ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)
            ELSE 0
        END AS ANVISITTIMINGSKILL,
        CASE 
            WHEN ANGP < 15 THEN 1
            WHEN ANGP < 29 THEN 2
            WHEN ANGP < 35 THEN 3
            ELSE 4
        END AS ANVISITTIMING
    FROM TBL_ANC
    WHERE ANPROVIDEDDATE BETWEEN '2025-01-01' AND '2025-01-31'
    
    AND ANSTATUS < 3
) AS CTE ON A.ID = CTE.ID
SET 
    A.ANVISIT = CTE.ANVISIT,
    A.ANVISITSKILL = CTE.ANVISITSKILL,
    A.ANVISITTIMING = CTE.ANVISITTIMING,
    A.ANVISITTIMINGSKILL = CTE.ANVISITTIMINGSKILL;
---- ANC CTE QUERY WITH LIMIT
UPDATE TBL_ANC AS A
JOIN (
    SELECT 
        ID,
        ROW_NUMBER() OVER (PARTITION BY ANREGID, ANG ORDER BY ANPROVIDEDDATE) AS ANVISIT,
        CASE 
            WHEN ANPROVIDERPOSITION IN (1,2,6,7,12) 
            THEN ROW_NUMBER() OVER (PARTITION BY ANREGID, ANG ORDER BY ANPROVIDEDDATE)
            ELSE 0 
        END AS ANVISITSKILL,
        CASE 
            WHEN ANPROVIDERPOSITION IN (1,2,6,7,12) 
            THEN SUM(1) OVER (PARTITION BY ANREGID, ANG ORDER BY ANPROVIDEDDATE 
                              ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)
            ELSE 0
        END AS ANVISITTIMINGSKILL,
        CASE 
            WHEN ANGP < 15 THEN 1
            WHEN ANGP < 29 THEN 2
            WHEN ANGP < 35 THEN 3
            ELSE 4
        END AS ANVISITTIMING
    FROM TBL_ANC
    WHERE ANPROVIDEDDATE BETWEEN '2025-01-01' AND '2025-01-31'
    AND ANSTATUS < 3
    LIMIT 5
) AS CTE ON A.ID = CTE.ID
SET 
    A.ANVISIT = CTE.ANVISIT,
    A.ANVISITSKILL = CTE.ANVISITSKILL,
    A.ANVISITTIMING = CTE.ANVISITTIMING,
    A.ANVISITTIMINGSKILL = CTE.ANVISITTIMINGSKILL;
-- ANC CTE
WITH ANC_CTE AS (
    SELECT 
        ANREGID,
        ANPROVIDEDDATE,
        ANG,
        ANGP,
        ANPROVIDERPOSITION,
        
        -- Increment ANVISIT within each ANREGID and ANG
        ROW_NUMBER() OVER (PARTITION BY ANREGID, ANG ORDER BY ANPROVIDEDDATE) AS ANVISIT,

        -- Increment ANVISITSKILL if ANPROVIDERPOSITION is in 1,2,6,7,12, otherwise set to 0
        CASE 
            WHEN ANPROVIDERPOSITION IN (1,2,6,7,12) 
            THEN ROW_NUMBER() OVER (PARTITION BY ANREGID, ANG ORDER BY ANPROVIDEDDATE) 
            ELSE 0 
        END AS ANVISITSKILL,

        -- Increment ANVISITTIMINGSKILL count when ANPROVIDERPOSITION is in 1,2,6,7,12
        SUM(CASE WHEN ANPROVIDERPOSITION IN (1,2,6,7,12) THEN 1 ELSE 0 END) OVER 
            (PARTITION BY ANREGID, ANG ORDER BY ANPROVIDEDDATE) AS ANVISITTIMINGSKILL,

        -- Calculate ANVISITTIMING based on ANGP using custom timing logic
        CASE 
            WHEN ANGP < 15 THEN 1
            WHEN ANGP < 29 THEN 2
            WHEN ANGP < 35 THEN 3
            ELSE 4
        END AS ANVISITTIMING

    FROM 
        TBL_ANC
)
SELECT * 
FROM ANC_CTE
ORDER BY ANREGID, ANPROVIDEDDATE, ANG, ANGP, ANPROVIDERPOSITION DESC
LIMIT 3;
-- UPDATE ANC CTE
WITH ANC_CTE AS (
    SELECT 
        ANREGID,
        ANPROVIDEDDATE,
        ANG,
        ANGP,
        ANPROVIDERPOSITION,
        
        -- Increment ANVISIT within each ANREGID and ANG
        ROW_NUMBER() OVER (PARTITION BY ANREGID, ANG ORDER BY ANPROVIDEDDATE) AS ANVISIT,
        ROW_NUMBER() OVER (PARTITION BY ANREGID, ANG ORDER BY ANPROVIDEDDATE) AS ANVISITCOUNT, -- Added for ANVISITCOUNT

        -- Increment ANVISITSKILL if ANPROVIDERPOSITION is in 1,2,6,7,12, otherwise set to 0
        CASE 
            WHEN ANPROVIDERPOSITION IN (1,2,6,7,12) 
            THEN ROW_NUMBER() OVER (PARTITION BY ANREGID, ANG ORDER BY ANPROVIDEDDATE) 
            ELSE 0 
        END AS ANVISITSKILL,

        -- Increment ANVISITTIMINGSKILL count when ANPROVIDERPOSITION is in 1,2,6,7,12
        SUM(CASE WHEN ANPROVIDERPOSITION IN (1,2,6,7,12) THEN 1 ELSE 0 END) OVER 
            (PARTITION BY ANREGID, ANG ORDER BY ANPROVIDEDDATE) AS ANVISITTIMINGSKILL,

        -- Calculate ANVISITTIMING based on ANGP using custom timing logic
        CASE 
            WHEN ANGP < 15 THEN 1
            WHEN ANGP < 29 THEN 2
            WHEN ANGP < 35 THEN 3
            ELSE 4
        END AS ANVISITTIMING

    FROM 
        TBL_ANC
    WHERE ANPROVIDEDDATE BETWEEN '2025-01-01' AND '2025-01-31'
    AND ANSTATUS < 3
)
SELECT * 
FROM ANC_CTE
ORDER BY ANREGID, ANPROVIDEDDATE, ANG, ANGP, ANPROVIDERPOSITION,ANVISITCOUNT DESC
LIMIT 3;
-- View Delivery

CREATE OR REPLACE VIEW `VIEW_DELIVERY` AS 
 SELECT t.orgName,
       t.DELIregid AS RegId,
       t.regName AS PatientName,
       t.clnName AS ClinicName,
       t.tspName AS TownshipName,
       t.villageName,
       t.project_Name AS ProjectName,
       CASE t.regSex WHEN 1 THEN 'Male' ELSE 'Female' END AS Sex,
       (CASE WHEN (t.ageinday) >=365 THEN FORMAT((t.ageinday)/365,0)
WHEN (t.ageinday) <365 AND (t.ageinday) >=30 THEN FORMAT((t.ageinday)/30,0) ELSE FORMAT((t.ageinday),0) END) Age,
       CASE
           WHEN t.ageinday >= 365 THEN 'Year'
           WHEN t.ageinday >= 30 THEN 'Month'
           ELSE 'Day'
       END AS AgeUnit,
       t.DELIProvidedDate AS ProvidedDate,
       CASE t.DELIPlace
           WHEN 1 THEN 'Clinic'
           WHEN 2 THEN 'Outreach'
           ELSE ''
       END AS ProvidedPlace,
        (CASE t.DELIProviderPosition WHEN 1 THEN 'EmoCW' WHEN 2 THEN 'MCHW' WHEN 3 THEN 'Medic' WHEN 4 THEN 'CHW' WHEN 5 THEN 'AMW' WHEN 6 THEN 'Nurse' WHEN 7 THEN 'Doctor'  WHEN 8 THEN 'TTBA' WHEN 9 THEN 'Others' WHEN 13 THEN 'Midwife' WHEN 16 THEN 'VHW' WHEN 18 THEN 'PA'   ELSE '' END) AS ProviderPosition,  
        CASE
           WHEN t.deliMComplication IS NULL THEN ''
           ELSE t.deliMComplication
       END AS MComplication,
       CASE
           WHEN t.deliMProcedure IS NULL THEN ''
           ELSE t.deliMProcedure
       END AS MProcedure,
       
(CASE t.deliMTx WHEN 'null' THEN ''  WHEN NULL THEN '' ELSE t.deliMTx END) AS MaternalTreatment,
(CASE t.deliDeliType WHEN 1 THEN 'NSVD' WHEN 2 THEN 'Breech' WHEN 3 THEN 'Vacuum' WHEN 4 THEN 'LSCS' WHEN 5 THEN 'Forcep' ELSE '' END ) AS TypeofDelivery,
--(CASE t.DELIGP WHEN 999 THEN ('') WHEN 999.9 THEN ('') WHEN null THEN ('')  ELSE (t.DELIGP)  END) AS GP, 
(CASE t.DELIG WHEN 999 THEN ('') WHEN 999.9 THEN ('') WHEN null THEN ('')  ELSE (t.DELIG)  END) AS G, 
(CASE t.DELIP WHEN 999 THEN ('') WHEN 999.9 THEN ('') WHEN null THEN ('')  ELSE (t.DELIP)  END) AS P, 
(CASE t.DELIA WHEN 999 THEN ('') WHEN 999.9 THEN ('') WHEN null THEN ('')  ELSE (t.DELIA)  END) AS A,
--(CASE t.deliEpi WHEN 1 THEN 'Yes'  WHEN 2 THEN 'No' WHEN 999 THEN ('') WHEN NULL THEN ('') WHEN 0 THEN ('')  ELSE ('')  END) AS Epi,
--(CASE t.deliDefect WHEN 1 THEN 'Yes'  WHEN 2 THEN 'No' WHEN 999 THEN ('') WHEN NULL THEN ('') WHEN 0 THEN ('')  ELSE ('')  END) AS DeliDefect,
(CASE t.DELILab WHEN 1 THEN 'Yes' WHEN 0 THEN 'No'  ELSE '' END) AS Lab,
(CASE t.DELIMOutcome WHEN 1 THEN 'OPD' WHEN 2 THEN 'IPD' WHEN 3 THEN 'Referral' WHEN 4 THEN 'Death' WHEN 5 THEN 'Discharge'  WHEN 0 THEN '' WHEN 999 THEN '' ELSE '' END) AS  MotherOutcome,
(CASE t.DELIMRefto WHEN 1 THEN 'GOV Hospital' WHEN 2 THEN 'MaeTao Cinic' WHEN 3 THEN 'NGO' WHEN 4 THEN 'Thai Hospital' WHEN 5 THEN 'Other'  WHEN 0 THEN '' WHEN 999 THEN '' ELSE '' END) AS MRefto,
(CASE t.deliMRefreason WHEN 'null' THEN ''  WHEN NULL THEN  '' ELSE t.deliMRefreason  END) AS MRefreason,
(CASE t.DELIMDeathreason  WHEN 'null' THEN ''  WHEN NULL THEN '' ELSE t.DELIMDeathreason  END) AS MDeathreason,
(CASE t.deliANSelfRep WHEN 999 THEN ('') WHEN 999.9 THEN ('') WHEN NULL THEN ('')  ELSE (t.deliANSelfRep ) END) AS ANSelfRep,
(CASE t.DELIBOutcome WHEN 1 THEN 'OPD' WHEN 2 THEN 'IPD' WHEN 3 THEN 'Referral' WHEN 4 THEN 'Death' WHEN 5 THEN 'Discharge'  WHEN 0 THEN '' WHEN 999 THEN '' ELSE '' END) AS  BabyOutcome,
(CASE t.DELIBDeliOutcome WHEN 1 THEN 'StillBirth' WHEN 2 THEN 'LiveBirth' WHEN 3 THEN 'Preterm' WHEN 4 THEN 'IUGR'  WHEN 0 THEN '' WHEN 999 THEN '' ELSE '' END) AS  BDeliOutcome,
(CASE t.DELIBRefto WHEN 1 THEN 'GOV Hospital' WHEN 2 THEN 'MaeTao Cinic' WHEN 3 THEN 'NGO' WHEN 4 THEN 'Thai Hospital' WHEN 5 THEN 'Other'  WHEN 0 THEN '' WHEN 999 THEN '' ELSE '' END) AS BRefto,
(CASE t.deliBRefreason WHEN 'null' THEN ''  WHEN NULL THEN  '' ELSE t.deliBRefreason  END) AS BRefreason,
(CASE t.DELIBDeathreason  WHEN 'null' THEN ''  WHEN NULL THEN '' ELSE t.DELIBDeathreason  END) AS BDeathreason,
--(CASE  WHEN t.DELITemp=999 THEN ('') WHEN t.DELITemp=999.9 THEN ('') WHEN t.DELITemp=NULL THEN ('')  ELSE (t.DELITemp) END) AS Temp,
--(CASE t.DELITemp WHEN 999.9 THEN ('') ELSE (CASE t.DELITempUnit WHEN 1 THEN 'Fahrenheit' WHEN 2 THEN 'Celsius' WHEN 999 THEN ('') WHEN null THEN ('')  ELSE (t.DELITempUnit) END)END) AS TempUnit, 
-- (CASE  WHEN t.deliPR=999 THEN ('')WHEN t.deliPR=999.9 THEN ('') WHEN t.deliPR=NULL THEN ('')  ELSE (t.deliPR) END) AS PR, 
-- (CASE t.DELIBP WHEN (999) THEN ('') WHEN NULL THEN ('')  ELSE (t.DELIBP) END) AS BP, 
(CASE  WHEN t.deliBSex1=999 THEN ('') WHEN t.deliBSex1=999.9 THEN ('') WHEN t.deliBSex1=NULL THEN ('') WHEN t.deliBSex1=1 THEN 'Male' WHEN t.deliBSex1=2 THEN 'Female' ELSE ('') END) AS BSex1, 
(CASE  WHEN t.deliBSex2=999 THEN ('') WHEN t.deliBSex2=999.9 THEN ('') WHEN t.deliBSex2=NULL THEN ('') WHEN t.deliBSex2=1 THEN 'Male' WHEN t.deliBSex2=2 THEN 'Female' ELSE ('') END) AS BSex2, 
(CASE  WHEN t.deliBSex3=999 THEN ('') WHEN t.deliBSex3=999.9 THEN ('') WHEN t.deliBSex3=NULL THEN ('') WHEN t.deliBSex3=1 THEN 'Male' WHEN t.deliBSex3=2 THEN 'Female' ELSE ('') END) AS BSex3, 
(CASE  WHEN t.deliBWt1=999 THEN ('') WHEN t.deliBWt1=999.9 THEN ('') WHEN t.deliBWt1=NULL THEN ('')  ELSE (t.deliBWt1 ) END) AS BWt1, 
(CASE  WHEN t.deliBWt2=999 THEN ('') WHEN t.deliBWt2=999.9 THEN ('') WHEN t.deliBWt2=NULL THEN ('')  ELSE (t.deliBWt2 ) END) AS BWt2, 
(CASE  WHEN t.deliBWt3=999 THEN ('') WHEN t.deliBWt3=999.9 THEN ('') WHEN t.deliBWt3=NULL THEN ('')  ELSE (t.deliBWt3 ) END) AS BWt3, 
(CASE t.deliBBF1 WHEN 1 THEN 'Yes'  WHEN 2 THEN 'No' WHEN 999 THEN ('') WHEN 999.9 THEN ('') WHEN NULL THEN ('') WHEN 0 THEN ('')  ELSE ('')  END) AS BBF1,
(CASE t.deliBBF2 WHEN 1 THEN 'Yes'  WHEN 2 THEN 'No' WHEN 999 THEN ('') WHEN 999.9 THEN ('') WHEN NULL THEN ('') WHEN 0 THEN ('')  ELSE ('')  END) AS BBF2,
(CASE t.deliBBF3 WHEN 1 THEN 'Yes'  WHEN 2 THEN 'No' WHEN 999 THEN ('') WHEN 999.9 THEN ('') WHEN NULL THEN ('') WHEN 0 THEN ('')  ELSE ('')  END) AS BBF3,
-- (CASE t.deliBCCut1 WHEN 1 THEN 'Yes'  WHEN 2 THEN 'No' WHEN 999 THEN ('') WHEN 999.9 THEN ('') WHEN NULL THEN ('') WHEN 0 THEN ('')  ELSE ('')  END) AS BCCut1,
--(CASE t.deliBCCut2 WHEN 1 THEN 'Yes'  WHEN 2 THEN 'No' WHEN 999 THEN ('') WHEN 999.9 THEN ('') WHEN NULL THEN ('') WHEN 0 THEN ('')  ELSE ('')  END) AS BCCut2,
--(CASE t.deliBCCut3 WHEN 1 THEN 'Yes'  WHEN 2 THEN 'No' WHEN 999 THEN ('') WHEN 999.9 THEN ('') WHEN NULL THEN ('') WHEN 0 THEN ('')  ELSE ('')  END) AS BCCut3,
(CASE t.DELIREMARK WHEN 'null' THEN ''  WHEN NULL THEN '' ELSE t.DELIREMARK END) AS ErrorCommentRemark,
(CASE deliMigrant WHEN 1 THEN 'Yes' WHEN 2 THEN 'No' ELSE '' END ) MigrantWorker,
(CASE deliIDP WHEN 1 THEN 'Yes' WHEN 2 THEN 'No' ELSE '' END ) IDP,
(CASE deliDSee WHEN 1 THEN 'No difficulty' WHEN 2 THEN 'Some difficulties'  WHEN 3 THEN 'A lot of difficulties'  WHEN 4 THEN 'Cannot do it at all'  WHEN 9 THEN 'NA'  ELSE '' END ) DSee,
(CASE deliDHear WHEN 1 THEN 'No difficulty' WHEN 2 THEN 'Some difficulties'  WHEN 3 THEN 'A lot of difficulties'  WHEN 4 THEN 'Cannot do it at all'  WHEN 9 THEN 'NA'  ELSE '' END ) DHear,
(CASE deliDWalk WHEN 1 THEN 'No difficulty' WHEN 2 THEN 'Some difficulties'  WHEN 3 THEN 'A lot of difficulties'  WHEN 4 THEN 'Cannot do it at all'  WHEN 9 THEN 'NA'  ELSE '' END ) DWalk,
(CASE deliDRembr WHEN 1 THEN 'No difficulty' WHEN 2 THEN 'Some difficulties'  WHEN 3 THEN 'A lot of difficulties'  WHEN 4 THEN 'Cannot do it at all'  WHEN 9 THEN 'NA'  ELSE '' END ) DRemember,
(CASE deliDWash WHEN 1 THEN 'No difficulty' WHEN 2 THEN 'Some difficulties'  WHEN 3 THEN 'A lot of difficulties'  WHEN 4 THEN 'Cannot do it at all'  WHEN 9 THEN 'NA'  ELSE '' END ) DWash,
(CASE deliDCommu WHEN 1 THEN 'No difficulty' WHEN 2 THEN 'Some difficulties'  WHEN 3 THEN 'A lot of difficulties'  WHEN 4 THEN 'Cannot do it at all'  WHEN 9 THEN 'NA'  ELSE '' END ) DCommunication,
(CASE deliDisability WHEN 1 THEN 'Yes' WHEN 2 THEN 'No' ELSE '' END ) Disability,

DATE_FORMAT(t.DELIInsert , '%Y-%m-%d %H:%i:%s' )  as InsertDate,
DATE_FORMAT(t.DELIUpdate , '%Y-%m-%d %H:%i:%s' ) as ModifyDate,
t.DELIClnid as clnId,t.DELItsp as tspId,t.DELIVillage as Villagecode, t.DELIproject as ProjID, t.DELIorg as org

FROM (
    SELECT tt.*, 
           b.regAge,
           b.regAgeUnit,
           b.regDate,
           DATEDIFF(tt.DELIProvidedDate , b.regDate) + (b.regAge * b.regAgeUnit) AS ageinday,
           b.regSex,
           b.regName,
           org.org_Name AS orgName,
           cln.cln_Name AS clnName,
           pro.project_Name,
           tsp.tsp_Name AS tspName,
           v.village_Name AS villageName
    FROM tbl_DELIVERY tt
    LEFT JOIN tbl_reg b ON tt.DELIregid = b.regid
    LEFT JOIN TBL_village v ON tt.DELIvillage = v.village_code
    LEFT JOIN tbl_township tsp ON tt.DELItsp = tsp.tsp_id
    LEFT JOIN TBL_CLINIC cln ON tt.DELIclnid = cln.cln_id
    LEFT JOIN tbl_project pro ON tt.DELIproject = pro.project_id
    LEFT JOIN tbl_org org ON tt.DELIorg = org.org_id
) t;

-- VIEW PNC
CREATE OR REPLACE VIEW `VIEW_PNC` AS
select
  `t`.`ORGNAME` AS `orgName`,
  `t`.`PNREGID` AS `RegId`,
  `t`.`regName` AS `PatientName`,
  `t`.`CLNNAME` AS `ClinicName`,
  `t`.`TSPNAME` AS `TownshipName`,
  `t`.`VILLAGENAME` AS `villageName`,
  `t`.`project_Name` AS `ProjectName`,
  (
    case `t`.`regSex`
      when 1 then 'Male'
      else 'Female'
    end
  ) AS `Sex`,
  (
    case
      when (`t`.`ageinday` >= 365) then format((`t`.`ageinday` / 365), 0)
      when (
        (`t`.`ageinday` < 365)
        and (`t`.`ageinday` >= 30)
      ) then format((`t`.`ageinday` / 30), 0)
      else format(`t`.`ageinday`, 0)
    end
  ) AS `Age`,
  (
    case
      when (`t`.`ageinday` >= 365) then 'Year'
      when (
        (`t`.`ageinday` < 365)
        and (`t`.`ageinday` >= 30)
      ) then 'Month'
      else 'Day'
    end
  ) AS `AgeUnit`,
  `t`.`PNPROVIDEDDATE` AS `ProvidedDate`,(case when (ifnull(`t`.`PNLATE`,0) = 1) then 'Yes' else 'No' end) AS `Late`,
  (
    case `t`.`PNPLACE`
      when 1 then 'Clinic'
      when 2 then 'Outreach'
      when 3 then 'Volunteer'
      when 4 then 'Home'
      when 5 then 'Other'
      when 6 then 'Secondary Care'
      else ''
    end
  ) AS `ProvidedPlace`,
  (
    case `t`.`PNPROVIDERPOSITION`
      when 1 then 'EmoCW'
      when 2 then 'MCHW'
      when 3 then 'Medic'
      when 4 then 'CHW'
      when 5 then 'AMW'
      when 6 then 'Nurse'
      when 7 then 'Doctor'
      when 8 then 'TTBA'
      when 9 then 'Others'
      when 13 then 'Midwife'
      when 16 then 'VHW'
      when 18 then 'PA'
      else ''
    end
  ) AS `ProviderPosition`,
  (
    case
      when (`t`.`PNANSELFREP` = 999) then ''
      when (`t`.`PNANSELFREP` = NULL) then ''
      else `t`.`PNANSELFREP`
    end
  ) AS `ANSelfRep`,
  (
    case `t`.`PNP`
      when 999 then ''
      when NULL then ''
      else `t`.`PNP`
    end
  ) AS `P`,
  (
    case `t`.`PNA`
      when 999 then ''
      when NULL then ''
      else `t`.`PNA`
    end
  ) AS `A`,
  (
    case `t`.`PNBP`
      when NULL then ''
      else `t`.`PNBP`
    end
  ) AS `BP`,
  (
    case `t`.`PNTEMP`
      when 999 then ''
      when NULL then ''
      else `t`.`PNTEMP`
    end
  ) AS `Temp`,
  (
    case `t`.`PNTEMPUNIT`
      when 999 then ''
      when 999.9 then ''
      else (
        case `t`.`PNTEMPUNIT`
          when 1 then 'Fahrenheit'
          when 2 then 'Celsius'
          when 999 then ''
          when NULL then ''
          else `t`.`PNTEMPUNIT`
        end
      )
    end
  ) AS `TempUnit`,
  (
    case
      when (`t`.`PNPR` = 999) then ''
      when (`t`.`PNPR` = NULL) then ''
      else `t`.`PNPR`
    end
  ) AS `PR`,
  (
    case
      when (`t`.`PNRR` = 999) then ''
      when (`t`.`PNRR` = NULL) then ''
      else `t`.`PNRR`
    end
  ) AS `RR`,
  (
    case `t`.`PNLAB`
      when 1 then 'Yes'
      when 0 then 'No'
      else ''
    end
  ) AS `Lab`,
  (
    case `t`.`PNB1`
      when 999 then ''
      when NULL then ''
      else `t`.`PNB1`
    end
  ) AS `B1`,
  (
    case `t`.`PNB1UNIT`
      when 999 then ''
      when 999.9 then ''
      when NULL then ''
      when 1 then '10mg'
      when 2 then '50mg'
      when 3 then '100mg'
      else ''
    end
  ) AS `B1Unit`,
  (
    case `t`.`PNVITA`
      when 999 then ''
      when NULL then ''
      else `t`.`PNVITA`
    end
  ) AS `VitA`,
  (
    case `t`.`PNVITAUNIT`
      when 999 then ''
      when 999.9 then ''
      when NULL then ''
      when 1 then '0.25ml'
      when 2 then '0.2ml'
      else ''
    end
  ) AS `VitAUnit`,
  (
    case `t`.`PNFESO4`
      when 999 then ''
      when NULL then ''
      else `t`.`PNFESO4`
    end
  ) AS `FeSo4`,
  (
    case `t`.`PNHE`
      when 1 then 'Yes'
      when 999 then ''
      when NULL then ''
      when 0 then ''
      else ''
    end
  ) AS `HE`,
  (
    case `t`.`PNOUTCOME`
      when 1 then 'OPD'
      when 2 then 'IPD'
      when 3 then 'Referral'
      when 4 then 'Death'
      when 5 then 'Discharge'
      when 0 then ''
      when 999 then ''
      else ''
    end
  ) AS `Outcome`,
  (
    case `t`.`PNREFTO`
      when 1 then 'GOV Hospital'
      when 2 then 'MaeTao Cinic'
      when 3 then 'NGO'
      when 4 then 'Thai Hospital'
      when 5 then 'Other'
      when 0 then ''
      when 999 then ''
      else ''
    end
  ) AS `Refto`,
  (
    case `t`.`PNREFTOOTHER`
      when 'null' then ''
      when NULL then ''
      else `t`.`PNREFTOOTHER`
    end
  ) AS `ReferraltoOther`,
  (
    case `t`.`PNREFREASON`
      when 'null' then ''
      when NULL then ''
      else `t`.`PNREFREASON`
    end
  ) AS `Refreason`,
  (
    case `t`.`PNDEATHREASON`
      when 'null' then ''
      when NULL then ''
      else `t`.`PNDEATHREASON`
    end
  ) AS `Deathreason`,
  `t`.`PNDDELI` AS `DeliveryDate`,
  (
    nullif(
      concat_ws(
        ', ',
        if((`t`.`PNOXYTOCIN` = 1), 'IV/IM Oxytocin', NULL),
        if((`t`.`PNANTIBIOTICINJ` = 1), 'Antibiotic (IV/IM)', NULL),
        if((`t`.`PNMISO` = 1), 'Misoprostol Info', NULL),
        if(
          (`t`.`PNANTICONVULSANT` = 1),
          'V Anticonvulsant Info',
          NULL
        ),
        if((`t`.`PNMALARIATX` = 1), 'Malaria Treatment', NULL)
      ),
      ''
    )
  ) AS `Treatment`,
  (
    case `t`.`PNTXOTHER`
      when 'null' then ''
      when NULL then ''
      else `t`.`PNTXOTHER`
    end
  ) AS `OtherTreatment`,
  (
    case `t`.`PNDX`
      when 1 then 'Yes'
      when 999 then ''
      when NULL then ''
      when 0 then ''
      else ''
    end
  ) AS `Diagnosis`,
  (
    case `t`.`PNREMARK`
      when 'null' then ''
      when NULL then ''
      else `t`.`PNREMARK`
    end
  ) AS `ErrorCommentRemark`,
  date_format(`t`.`PNINSERT`, '%Y-%m-%d %H:%i:%s') AS `InsertDate`,
  date_format(`t`.`PNUPDATE`, '%Y-%m-%d %H:%i:%s') AS `ModifyDate`,
  `t`.`PNCLNID` AS `clnId`,
  `t`.`PNTSP` AS `tspId`,
  `t`.`PNVILLAGE` AS `Villagecode`,
  `t`.`PNPROJECT` AS `ProjID`,
  `t`.`PNORG` AS `org`,
  (
    case `t`.`PNFP`
      when 1 then 'Yes'
      when 999 then ''
      when NULL then ''
      when 0 then ''
      else ''
    end
  ) AS `pnFP`,
  (
    case `t`.`PNNBC`
      when 1 then 'Yes'
      when 2 then 'No'
      when 999 then ''
      when NULL then ''
      when 0 then ''
      else ''
    end
  ) AS `pnNBC`,
  (
    case `t`.`PNMIGRANT`
      when 1 then 'Yes'
      when 2 then 'No'
      else ''
    end
  ) AS `MigrantWorker`,
  (
    case `t`.`PNIDP`
      when 1 then 'Yes'
      when 2 then 'No'
      else ''
    end
  ) AS `IDP`,
  (
    case `t`.`PNDSEE`
      when 1 then 'No difficulty'
      when 2 then 'Some difficulties'
      when 3 then 'A lot of difficulties'
      when 4 then 'Cannot do it at all'
      when 9 then 'NA'
      else ''
    end
  ) AS `DSee`,
  (
    case `t`.`PNDHEAR`
      when 1 then 'No difficulty'
      when 2 then 'Some difficulties'
      when 3 then 'A lot of difficulties'
      when 4 then 'Cannot do it at all'
      when 9 then 'NA'
      else ''
    end
  ) AS `DHear`,
  (
    case `t`.`PNDWALK`
      when 1 then 'No difficulty'
      when 2 then 'Some difficulties'
      when 3 then 'A lot of difficulties'
      when 4 then 'Cannot do it at all'
      when 9 then 'NA'
      else ''
    end
  ) AS `DWalk`,
  (
    case `t`.`PNDREMBR`
      when 1 then 'No difficulty'
      when 2 then 'Some difficulties'
      when 3 then 'A lot of difficulties'
      when 4 then 'Cannot do it at all'
      when 9 then 'NA'
      else ''
    end
  ) AS `DRemember`,
  (
    case `t`.`PNDWASH`
      when 1 then 'No difficulty'
      when 2 then 'Some difficulties'
      when 3 then 'A lot of difficulties'
      when 4 then 'Cannot do it at all'
      when 9 then 'NA'
      else ''
    end
  ) AS `DWash`,
  (
    case `t`.`PNDCOMMU`
      when 1 then 'No difficulty'
      when 2 then 'Some difficulties'
      when 3 then 'A lot of difficulties'
      when 4 then 'Cannot do it at all'
      when 9 then 'NA'
      else ''
    end
  ) AS `DCommunication`,
  (
    case `t`.`PNDISABILITY`
      when 1 then 'Yes'
      when 2 then 'No'
      else ''
    end
  ) AS `Disability`,
  `t`.`PNUSRLOGIN` AS `username`
from
  (
    select
      `tt`.`id` AS `id`,
      `tt`.`PNREGID` AS `PNREGID`,
      `tt`.`PNPROVIDEDDATE` AS `PNPROVIDEDDATE`,
      `tt`.`PNAGE` AS `PNAGE`,
      `tt`.`PNTYPE` AS `PNTYPE`,
      `tt`.`PNDONOR` AS `PNDONOR`,
      `tt`.`PNORG` AS `PNORG`,
      `tt`.`PNPROJECT` AS `PNPROJECT`,
      `tt`.`PNTSP` AS `PNTSP`,
      `tt`.`PNPLACE` AS `PNPLACE`,
      `tt`.`PNVILLAGE` AS `PNVILLAGE`,
      `tt`.`PNPROVIDERNAME` AS `PNPROVIDERNAME`,
      `tt`.`PNANSELFREP` AS `PNANSELFREP`,
      `tt`.`PNPROVIDERPOSITION` AS `PNPROVIDERPOSITION`,
      `tt`.`PNUSRLOGIN` AS `PNUSRLOGIN`,
      `tt`.`PNWT` AS `PNWT`,
      `tt`.`PNHT` AS `PNHT`,
      `tt`.`PNBP` AS `PNBP`,
      `tt`.`PNPR` AS `PNPR`,
      `tt`.`PNRR` AS `PNRR`,
      `tt`.`PNTEMP` AS `PNTEMP`,
      `tt`.`PNP` AS `PNP`,
      `tt`.`PNA` AS `PNA`,
      `tt`.`PNANAEMIA` AS `PNANAEMIA`,
      `tt`.`PNNIPPLE` AS `PNNIPPLE`,
      `tt`.`PNUTRCONTRACTION` AS `PNUTRCONTRACTION`,
      `tt`.`PNVAGBLEEDING` AS `PNVAGBLEEDING`,
      `tt`.`PNWOUNDCOND` AS `PNWOUNDCOND`,
      `tt`.`PNLAB` AS `PNLAB`,
      `tt`.`PNSEPSIS` AS `PNSEPSIS`,
      `tt`.`PNPPH` AS `PNPPH`,
      `tt`.`PNRPOC` AS `PNRPOC`,
      `tt`.`PNECLAMPSIA` AS `PNECLAMPSIA`,
      `tt`.`PNBTABSCESS` AS `PNBTABSCESS`,
      `tt`.`PNINF` AS `PNINF`,
      `tt`.`PNMALARIA` AS `PNMALARIA`,
      `tt`.`PNTRANSFUSION` AS `PNTRANSFUSION`,
      `tt`.`PNMVA` AS `PNMVA`,
      `tt`.`PNREMOVALPLACENTA` AS `PNREMOVALPLACENTA`,
      `tt`.`PNOXYTOCIN` AS `PNOXYTOCIN`,
      `tt`.`PNANTIBIOTICINJ` AS `PNANTIBIOTICINJ`,
      `tt`.`PNMISO` AS `PNMISO`,
      `tt`.`PNANTICONVULSANT` AS `PNANTICONVULSANT`,
      `tt`.`PNMALARIATX` AS `PNMALARIATX`,
      `tt`.`PNB1` AS `PNB1`,
      `tt`.`PNVITA` AS `PNVITA`,
      `tt`.`PNFESO4` AS `PNFESO4`,
      `tt`.`PNFP` AS `PNFP`,
      `tt`.`PNOUTCOME` AS `PNOUTCOME`,
      `tt`.`PNREFTO` AS `PNREFTO`,
      `tt`.`PNREFTOOTHER` AS `PNREFTOOTHER`,
      `tt`.`PNREFREASON` AS `PNREFREASON`,
      `tt`.`PNDEATHREASON` AS `PNDEATHREASON`,
      `tt`.`PNINSERT` AS `PNINSERT`,
      `tt`.`PNHE` AS `PNHE`,
      `tt`.`PNDDELI` AS `PNDDELI`,
      `tt`.`PN3DAYS` AS `PN3DAYS`,
      `tt`.`PNB1UNIT` AS `PNB1UNIT`,
      `tt`.`PNANTIBIOTICPO` AS `PNANTIBIOTICPO`,
      `tt`.`PNTEO` AS `PNTEO`,
      `tt`.`PNTX` AS `PNTX`,
      `tt`.`PNDXOTHER` AS `PNDXOTHER`,
      `tt`.`PNTXOTHER` AS `PNTXOTHER`,
      `tt`.`PNAGEUNIT` AS `PNAGEUNIT`,
      `tt`.`PNDX` AS `PNDX`,
      `tt`.`PNTEMPUNIT` AS `PNTEMPUNIT`,
      `tt`.`PNVITAUNIT` AS `PNVITAUNIT`,
      `tt`.`PNCLNID` AS `PNCLNID`,
      `tt`.`PNUPDATE` AS `PNUPDATE`,
      `tt`.`PNSTATUS` AS `PNSTATUS`,`tt`.`PNLATE` AS `PNLATE`,
      `tt`.`PNSYNC` AS `PNSYNC`,
      `tt`.`PNREMARK` AS `PNREMARK`,
      `tt`.`PNNBC` AS `PNNBC`,
      `tt`.`PNMIGRANT` AS `PNMIGRANT`,
      `tt`.`PNIDP` AS `PNIDP`,
      `tt`.`PNDSEE` AS `PNDSEE`,
      `tt`.`PNDHEAR` AS `PNDHEAR`,
      `tt`.`PNDWALK` AS `PNDWALK`,
      `tt`.`PNDREMBR` AS `PNDREMBR`,
      `tt`.`PNDWASH` AS `PNDWASH`,
      `tt`.`PNDCOMMU` AS `PNDCOMMU`,
      `tt`.`PNDISABILITY` AS `PNDISABILITY`,
      `tt`.`PNBSEX1` AS `PNBSEX1`,
      `tt`.`PNBSEX2` AS `PNBSEX2`,
      `tt`.`PNBSEX3` AS `PNBSEX3`,
      `b`.`REGAGE` AS `regAge`,
      `b`.`REGAGEUNIT` AS `regAgeUnit`,
      `b`.`REGDATE` AS `regDate`,
      (
        (
          to_days(`tt`.`PNPROVIDEDDATE`) - to_days(`b`.`REGDATE`)
        ) + (`b`.`REGAGE` * `b`.`REGAGEUNIT`)
      ) AS `ageinday`,
      `b`.`REGSEX` AS `regSex`,
      `b`.`REGNAME` AS `regName`,
      `org`.`ORG_NAME` AS `ORGNAME`,
      `cln`.`CLN_NAME` AS `CLNNAME`,
      `pro`.`PROJECT_NAME` AS `project_Name`,
      `tsp`.`TSP_NAME` AS `TSPNAME`,
      `v`.`VILLAGE_NAME` AS `VILLAGENAME`
    from
      (
        (
          (
            (
              (
                (
                  (
                    select
                      `a`.`id` AS `id`,
                      `a`.`PNREGID` AS `PNREGID`,
                      `a`.`PNPROVIDEDDATE` AS `PNPROVIDEDDATE`,
                      `a`.`PNAGE` AS `PNAGE`,
                      `a`.`PNTYPE` AS `PNTYPE`,
                      `a`.`PNDONOR` AS `PNDONOR`,
                      `a`.`PNORG` AS `PNORG`,
                      `a`.`PNPROJECT` AS `PNPROJECT`,
                      `a`.`PNTSP` AS `PNTSP`,
                      `a`.`PNPLACE` AS `PNPLACE`,
                      `a`.`PNVILLAGE` AS `PNVILLAGE`,
                      `a`.`PNPROVIDERNAME` AS `PNPROVIDERNAME`,
                      `a`.`PNANSELFREP` AS `PNANSELFREP`,
                      `a`.`PNPROVIDERPOSITION` AS `PNPROVIDERPOSITION`,
                      `a`.`PNUSRLOGIN` AS `PNUSRLOGIN`,
                      `a`.`PNWT` AS `PNWT`,
                      `a`.`PNHT` AS `PNHT`,
                      `a`.`PNBP` AS `PNBP`,
                      `a`.`PNPR` AS `PNPR`,
                      `a`.`PNRR` AS `PNRR`,
                      `a`.`PNTEMP` AS `PNTEMP`,
                      `a`.`PNP` AS `PNP`,
                      `a`.`PNA` AS `PNA`,
                      `a`.`PNANAEMIA` AS `PNANAEMIA`,
                      `a`.`PNNIPPLE` AS `PNNIPPLE`,
                      `a`.`PNUTRCONTRACTION` AS `PNUTRCONTRACTION`,
                      `a`.`PNVAGBLEEDING` AS `PNVAGBLEEDING`,
                      `a`.`PNWOUNDCOND` AS `PNWOUNDCOND`,
                      `a`.`PNLAB` AS `PNLAB`,
                      `a`.`PNSEPSIS` AS `PNSEPSIS`,
                      `a`.`PNPPH` AS `PNPPH`,
                      `a`.`PNRPOC` AS `PNRPOC`,
                      `a`.`PNECLAMPSIA` AS `PNECLAMPSIA`,
                      `a`.`PNBTABSCESS` AS `PNBTABSCESS`,
                      `a`.`PNINF` AS `PNINF`,
                      `a`.`PNMALARIA` AS `PNMALARIA`,
                      `a`.`PNTRANSFUSION` AS `PNTRANSFUSION`,
                      `a`.`PNMVA` AS `PNMVA`,
                      `a`.`PNREMOVALPLACENTA` AS `PNREMOVALPLACENTA`,
                      `a`.`PNOXYTOCIN` AS `PNOXYTOCIN`,
                      `a`.`PNANTIBIOTICINJ` AS `PNANTIBIOTICINJ`,
                      `a`.`PNMISO` AS `PNMISO`,
                      `a`.`PNANTICONVULSANT` AS `PNANTICONVULSANT`,
                      `a`.`PNMALARIATX` AS `PNMALARIATX`,
                      `a`.`PNB1` AS `PNB1`,
                      `a`.`PNVITA` AS `PNVITA`,
                      `a`.`PNFESO4` AS `PNFESO4`,
                      `a`.`PNFP` AS `PNFP`,
                      `a`.`PNOUTCOME` AS `PNOUTCOME`,
                      `a`.`PNREFTO` AS `PNREFTO`,
                      `a`.`PNREFTOOTHER` AS `PNREFTOOTHER`,
                      `a`.`PNREFREASON` AS `PNREFREASON`,
                      `a`.`PNDEATHREASON` AS `PNDEATHREASON`,
                      `a`.`PNINSERT` AS `PNINSERT`,
                      `a`.`PNHE` AS `PNHE`,
                      `a`.`PNDDELI` AS `PNDDELI`,
                      `a`.`PN3DAYS` AS `PN3DAYS`,
                      `a`.`PNB1UNIT` AS `PNB1UNIT`,
                      `a`.`PNANTIBIOTICPO` AS `PNANTIBIOTICPO`,
                      `a`.`PNTEO` AS `PNTEO`,
                      `a`.`PNTX` AS `PNTX`,
                      `a`.`PNDXOTHER` AS `PNDXOTHER`,
                      `a`.`PNTXOTHER` AS `PNTXOTHER`,
                      `a`.`PNAGEUNIT` AS `PNAGEUNIT`,
                      `a`.`PNDX` AS `PNDX`,
                      `a`.`PNTEMPUNIT` AS `PNTEMPUNIT`,
                      `a`.`PNVITAUNIT` AS `PNVITAUNIT`,
                      `a`.`PNCLNID` AS `PNCLNID`,
                      `a`.`PNUPDATE` AS `PNUPDATE`,
                      `a`.`PNSTATUS` AS `PNSTATUS`,`a`.`PNLATE` AS `PNLATE`,
                      `a`.`PNSYNC` AS `PNSYNC`,
                      `a`.`PNREMARK` AS `PNREMARK`,
                      `a`.`PNNBC` AS `PNNBC`,
                      `a`.`PNMIGRANT` AS `PNMIGRANT`,
                      `a`.`PNIDP` AS `PNIDP`,
                      `a`.`PNDSEE` AS `PNDSEE`,
                      `a`.`PNDHEAR` AS `PNDHEAR`,
                      `a`.`PNDWALK` AS `PNDWALK`,
                      `a`.`PNDREMBR` AS `PNDREMBR`,
                      `a`.`PNDWASH` AS `PNDWASH`,
                      `a`.`PNDCOMMU` AS `PNDCOMMU`,
                      `a`.`PNDISABILITY` AS `PNDISABILITY`,
                      `a`.`PNBSEX1` AS `PNBSEX1`,
                      `a`.`PNBSEX2` AS `PNBSEX2`,
                      `a`.`PNBSEX3` AS `PNBSEX3`
                    from
                      `kd_temp`.`tbl_pnc` `a`
                    where
                      (`a`.`PNSTATUS` < 3)
                  ) `tt`
                  left join `kd_temp`.`tbl_reg` `b` on ((`tt`.`PNREGID` = `b`.`REGID`))
                )
                left join `kd_temp`.`tbl_village` `v` on ((`tt`.`PNVILLAGE` = `v`.`VILLAGE_CODE`))
              )
              left join `kd_temp`.`tbl_township` `tsp` on ((`tt`.`PNTSP` = `tsp`.`TSP_ID`))
            )
            left join `kd_temp`.`tbl_clinic` `cln` on ((`tt`.`PNCLNID` = `cln`.`CLN_ID`))
          )
          left join `kd_temp`.`tbl_project` `pro` on ((`tt`.`PNPROJECT` = `pro`.`PROJECT_ID`))
        )
        left join `kd_temp`.`tbl_org` `org` on ((`tt`.`PNORG` = `org`.`ORG_ID`))
      )
  ) `t`

-- VIEW FP
CREATE OR REPLACE VIEW `VIEW_FP` AS
select
    t.orgName,
    t.fpRegId as Regid,
    t.regName as PatientName,
    t.clnName as ClinicName,
    t.tspName as TownshipName,
    t.villageName,
    t.project_Name as ProjectName,
    (
        CASE
            t.regSex
            WHEN 1 THEN 'Male'
            ELSE 'Female'
        END
    ) AS Sex,
    (CASE WHEN (t.ageinday) >=365 THEN FORMAT((t.ageinday)/365,0)
WHEN (t.ageinday) <365 AND (t.ageinday) >=30 THEN FORMAT((t.ageinday)/30,0) ELSE FORMAT((t.ageinday),0) END) Age,
    (
        CASE
            WHEN t.ageinday >= 365 THEN 'Year'
            WHEN t.ageinday < 365
            and t.ageinday >= 30 THEN 'Month'
            ELSE 'Day'
        END
    ) AS AgeUnit,
    t.fpprovidedDate as ProvidedDate,(
        CASE
            t.fpPlace
            WHEN 1 THEN 'Clinic'
            WHEN 2 THEN 'Outreach'
            WHEN 3 THEN 'Volunteer'
            WHEN 4 THEN 'Home'
            WHEN 5 THEN 'Other'
            WHEN 6 THEN 'Secondary Care'
            ELSE ''
        END
    ) AS ProvidedPlace,
    (
        CASE
            t.fpProviderPosition
            WHEN 1 THEN 'EmoCW'
            WHEN 2 THEN 'MCHW'
            WHEN 3 THEN 'Medic'
            WHEN 4 THEN 'CHW'
            WHEN 5 THEN 'AMW'
            WHEN 6 THEN 'Nurse'
            WHEN 7 THEN 'Doctor'
            WHEN 8 THEN 'TTBA'
            WHEN 9 THEN 'Others'
            WHEN 13 THEN 'Midwife'
            WHEN 16 THEN 'VHW'
            WHEN 18 THEN 'PA'
            ELSE ''
        END
    ) AS ProviderPosition,
    (
        CASE
            WHEN t.fpwt = 999 THEN ''
            WHEN t.fpwt = 999.9 THEN ''
            WHEN t.fpWt = NULL THEN ''
            ELSE (t.fpWt)
        END
    ) as Wt,
    (
        CASE
            WHEN t.fpHt = 999 THEN ''
            WHEN t.fpHt = 999.9 THEN ''
            WHEN t.fpHt = NULL THEN ''
            ELSE (t.fpHt)
        END
    ) as Ht,
    (
        CASE
            t.fpBP
            WHEN NULL THEN ''
            WHEN (999) THEN ''
            ELSE (t.fpBP)
        END
    ) AS BP,
    (
        CASE
            t.fpPR
            WHEN 999 THEN ''
            WHEN 999.9 THEN ''
            WHEN NULL THEN ''
            ELSE (t.fpPR)
        END
    ) AS PR,
    (
        CASE
            t.fpRR
            WHEN 999 THEN ''
            WHEN 999.9 THEN ''
            WHEN NULL THEN ''
            ELSE (t.fpRR)
        END
    ) AS RR,
    (
        CASE
            t.fpTemp
            WHEN 999 THEN ''
            WHEN 999.9 THEN ''
            WHEN NULL THEN ''
            ELSE (t.fpTemp)
        END
    ) AS Temp,
    (
        CASE
            t.fpTemp
            WHEN 999 THEN ''
            WHEN 999.9 THEN ''
            ELSE (
                CASE
                    t.fpTempUnit
                    WHEN 1 THEN 'Fahrenheit'
                    WHEN 2 THEN 'Celsius'
                    WHEN 999 THEN ''
                    WHEN null THEN ''
                    ELSE (t.fpTempUnit)
                END
            )
        END
    ) AS TempUnit,
    (
        CASE
            t.fpP
            WHEN 999 THEN ''
            WHEN 999.9 THEN ''
            WHEN null THEN ''
            ELSE (t.fpP)
        END
    ) AS P,
    (
        CASE
            t.fpA
            WHEN 999 THEN ''
            WHEN 999.9 THEN ''
            WHEN null THEN ''
            ELSE (t.fpA)
        END
    ) AS A,
    (
        CASE
            WHEN t.fpCondomM = 999 THEN ''
            WHEN t.fpCondomM = 999.9 THEN ''
            WHEN t.fpCondomM = NULL THEN ''
            ELSE (t.fpCondomM)
        END
    ) as MaleCondom,
    (
        CASE
            WHEN t.fpCondomF = 999 THEN ''
            WHEN t.fpCondomF = 999.9 THEN ''
            WHEN t.fpCondomF = NULL THEN ''
            ELSE (t.fpCondomF)
        END
    ) as FemaleCondom,
    (
        CASE
            WHEN t.fpDepo = 999 THEN ''
            WHEN t.fpDepo = 999.9 THEN ''
            WHEN t.fpDepo = NULL THEN ''
            ELSE (t.fpDepo)
        END
    ) as Depo,
    (
        CASE
            WHEN t.fpCOC = 999 THEN ''
            WHEN t.fpCOC = 999.9 THEN ''
            WHEN t.fpCOC = NULL THEN ''
            ELSE (t.fpCOC)
        END
    ) as COC,
    (
        CASE
            WHEN t.fpPOP = 999 THEN ''
            WHEN t.fpPOP = 999.9 THEN ''
            WHEN t.fpPOP = NULL THEN ''
            ELSE (t.fpPOP)
        END
    ) as POP,
    (
        CASE
            WHEN t.fpEC = 999 THEN ''
            WHEN t.fpEC = 999.9 THEN ''
            WHEN t.fpEC = NULL THEN ''
            ELSE (t.fpEC)
        END
    ) as EC,
    (
        CASE
            WHEN t.fpImp3 = 999 THEN ''
            WHEN t.fpImp3 = 999.9 THEN ''
            WHEN t.fpImp3 = 1 THEN ('Yes')
            WHEN t.fpImp3 = 2 THEN ('No')
            ELSE ''
        END
    ) as Year3Implant,
    (
        CASE
            WHEN t.fpImp4 = 999 THEN ''
            WHEN t.fpImp4 = 999.9 THEN ''
            WHEN t.fpImp4 = 1 THEN ('Yes')
            WHEN t.fpImp4 = 2 THEN ('No')
            ELSE ''
        END
    ) as year4Implant,
    (
        CASE
            WHEN t.fpImp5 = 999 THEN ''
            WHEN t.fpImp5 = 999.9 THEN ''
            WHEN t.fpImp5 = 1 THEN ('Yes')
            WHEN t.fpImp5 = 2 THEN ('No')
            ELSE ''
        END
    ) as Year5Implant,
    (
        CASE
            t.fpNA
            WHEN 1 THEN 'Yes'
            WHEN 2 THEN 'No'
            WHEN 0 THEN ''
            WHEN 999 THEN ''
            WHEN null THEN ''
            ELSE ''
        END
    ) AS NewAcceptor,
    (
        CASE
            t.fpIUDCu
            WHEN 1 THEN 'Yes'
            WHEN 0 THEN ''
            WHEN 999 THEN ''
            WHEN null THEN ''
            ELSE ''
        END
    ) AS IUDCu,
    (
        CASE
            t.fpIUDMulti
            WHEN 1 THEN 'Yes'
            WHEN 0 THEN ''
            WHEN 999 THEN ''
            WHEN null THEN ''
            ELSE ''
        END
    ) AS IUDMulti,
    (
        CASE
            t.fpRefImp
            WHEN 1 THEN 'Yes'
            WHEN 0 THEN ''
            WHEN 999 THEN ''
            WHEN null THEN ''
            ELSE ''
        END
    ) AS RefImp,
    (
        CASE
            t.fpRefIUD
            WHEN 1 THEN 'Yes'
            WHEN 0 THEN ''
            WHEN 999 THEN ''
            WHEN null THEN ''
            ELSE ''
        END
    ) AS RefIUD,
    (
        CASE
            t.fpRefTL
            WHEN 1 THEN 'Yes'
            WHEN 0 THEN ''
            WHEN 999 THEN ''
            WHEN null THEN ''
            ELSE ''
        END
    ) AS RefTL,
    (
        CASE
            t.fpRefVt
            WHEN 1 THEN 'Yes'
            WHEN 0 THEN ''
            WHEN 999 THEN ''
            WHEN null THEN ''
            ELSE ''
        END
    ) AS RefVt,
    (
        CASE
            t.fpCSLFP
            WHEN 1 THEN 'Yes'
            WHEN 0 THEN ''
            WHEN 999 THEN ''
            WHEN null THEN ''
            ELSE ''
        END
    ) AS CSLFP,
    (
        CASE
            t.fpCSLFer
            WHEN 1 THEN 'Yes'
            WHEN 0 THEN ''
            WHEN 999 THEN ''
            WHEN null THEN ''
            ELSE ''
        END
    ) AS CSLFer,
    (
        CASE
            WHEN t.fpCondomMBk = 999 THEN ''
            WHEN t.fpCondomMBk = 999.9 THEN ''
            WHEN t.fpCondomMBk = NULL THEN ''
            ELSE (t.fpCondomMBk)
        END
    ) as MaleCondomBk,
    (
        CASE
            WHEN t.fpCondomFBk = 999 THEN ''
            WHEN t.fpCondomFBk = 999.9 THEN ''
            WHEN t.fpCondomFBk = NULL THEN ''
            ELSE (t.fpCondomFBk)
        END
    ) as FemaleCondomBk,
    (
        CASE
            WHEN t.fpECBk = 999 THEN ''
            WHEN t.fpECBk = 999.9 THEN ''
            WHEN t.fpECBk = NULL THEN ''
            ELSE (t.fpECBk)
        END
    ) as ECBk,
    (
        CASE
            t.fpLab
            WHEN 1 THEN 'Yes'
            WHEN 0 THEN 'No'
            ELSE ''
        END
    ) AS Lab,
    (
        CASE
            t.fpOutcome
            WHEN 1 THEN 'OPD'
            WHEN 2 THEN 'IPD'
            WHEN 3 THEN 'Referral'
            WHEN 4 THEN 'Death'
            WHEN 5 THEN 'Discharge'
            WHEN 0 THEN ''
            WHEN 999 THEN ''
            ELSE ''
        END
    ) AS Outcome,
    (
        CASE
            t.fpRefto
            WHEN 1 THEN 'GOV Hospital'
            WHEN 2 THEN 'MaeTao Cinic'
            WHEN 3 THEN 'NGO'
            WHEN 4 THEN 'Thai Hospital'
            WHEN 5 THEN 'Other'
            WHEN 0 THEN ''
            WHEN 999 THEN ''
            ELSE ''
        END
    ) AS Refto,
    (
        CASE
            (t.fpRefreason)
            WHEN 'null' THEN ''
            WHEN NULL THEN ''
            ELSE (t.fpRefreason)
        END
    ) AS Refreason,
    (
        CASE
            (t.fpRefToOther)
            WHEN 'null' THEN ''
            WHEN NULL THEN ''
            ELSE (t.fpRefToOther)
        END
    ) AS ReferraltoOther,
    (
        CASE
            t.fpDeathreason
            WHEN 'null' THEN ''
            WHEN NULL THEN ''
            ELSE t.fpDeathreason
        END
    ) AS Deathreason,
    (
        CASE
            WHEN t.fpDepoSc = 999 THEN ''
            WHEN t.fpDepoSc = 999.9 THEN ''
            WHEN t.fpDepo = NULL THEN ''
            ELSE (t.fpDepoSc)
        END
    ) as DepoSc,
    (
        CASE
            t.fpRemark
            WHEN 'null' THEN ''
            WHEN NULL THEN ''
            ELSE t.fpRemark
        END
    ) AS ErrorCommentRemark,
    (
        CASE
            FPREMOVAL
            WHEN 1 THEN 'Imp'
            WHEN 2 THEN 'IUD'
            WHEN 999 THEN ''
            ELSE ''
        END
    ) Removal,
    (
        CASE
            fpPreg
            WHEN 1 THEN 'Yes'
            WHEN 2 THEN 'No'
            WHEN 999 THEN ''
            ELSE ''
        END
    ) PregnantWomen,
    (
        CASE
            fpLacMother
            WHEN 1 THEN 'Yes'
            WHEN 2 THEN 'No'
            WHEN 999 THEN ''
            ELSE ''
        END
    ) LactatingMother,
    (
        CASE
            fpMigrant
            WHEN 1 THEN 'Yes'
            WHEN 2 THEN 'No'
            WHEN 999 THEN ''
            ELSE ''
        END
    ) MigrantWorker,
    (
        CASE
            fpIDP
            WHEN 1 THEN 'Yes'
            WHEN 2 THEN 'No'
            WHEN 999 THEN ''
            ELSE ''
        END
    ) IDP,
    (
        CASE
            fpDSee
            WHEN 1 THEN 'No difficulty'
            WHEN 2 THEN 'Some difficulties'
            WHEN 3 THEN 'A lot of difficulties'
            WHEN 4 THEN 'Cannot do it at all'
            WHEN 9 THEN 'NA'
            WHEN 999 THEN ''
            ELSE ''
        END
    ) DSee,
    (
        CASE
            fpDHear
            WHEN 1 THEN 'No difficulty'
            WHEN 2 THEN 'Some difficulties'
            WHEN 3 THEN 'A lot of difficulties'
            WHEN 4 THEN 'Cannot do it at all'
            WHEN 9 THEN 'NA'
            WHEN 999 THEN ''
            ELSE ''
        END
    ) DHear,
    (
        CASE
            fpDWalk
            WHEN 1 THEN 'No difficulty'
            WHEN 2 THEN 'Some difficulties'
            WHEN 3 THEN 'A lot of difficulties'
            WHEN 4 THEN 'Cannot do it at all'
            WHEN 9 THEN 'NA'
            WHEN 999 THEN ''
            ELSE ''
        END
    ) DWalk,
    (
        CASE
            fpDRembr
            WHEN 1 THEN 'No difficulty'
            WHEN 2 THEN 'Some difficulties'
            WHEN 3 THEN 'A lot of difficulties'
            WHEN 4 THEN 'Cannot do it at all'
            WHEN 9 THEN 'NA'
            WHEN 999 THEN ''
            ELSE ''
        END
    ) DRemember,
    (
        CASE
            fpDWash
            WHEN 1 THEN 'No difficulty'
            WHEN 2 THEN 'Some difficulties'
            WHEN 3 THEN 'A lot of difficulties'
            WHEN 4 THEN 'Cannot do it at all'
            WHEN 9 THEN 'NA'
            WHEN 999 THEN ''
            ELSE ''
        END
    ) DWash,
    (
        CASE
            fpDCommu
            WHEN 1 THEN 'No difficulty'
            WHEN 2 THEN 'Some difficulties'
            WHEN 3 THEN 'A lot of difficulties'
            WHEN 4 THEN 'Cannot do it at all'
            WHEN 9 THEN 'NA'
            WHEN 999 THEN ''
            ELSE ''
        END
    ) DCommunication,
    (
        CASE
            fpDisability
            WHEN 1 THEN 'Yes'
            WHEN 2 THEN 'No'
            WHEN 999 THEN ''
            ELSE ''
        END
    ) Disability,
    DATE_FORMAT(t.fpInsert, '%Y-%m-%d %H:%i:%s') as InsertDate,
    DATE_FORMAT(t.fpUpdate, '%Y-%m-%d %H:%i:%s') as ModifyDate,
    t.fpClnid as clnId,
    t.fptsp as tspId,
    t.fpVillage as Villagecode,
    t.fpproject as ProjID,
    t.fporg as org
from
    (
        select
            tt.*,
            b.regAge,
            b.regAgeUnit,
            b.regDate,DATEDIFF(tt.fpprovideddate , b.regDate) + (b.regAge * b.regAgeUnit) as ageinday,
            b.regSex,
            org.org_Name orgName,
            cln.cln_Name clnName,
            pro.project_Name,
            b.regName,
            tsp.tsp_Name tspName,
            v.village_Name villageName
        from
            (
                select
                    a.*
                from
                    tbl_fp a
                where
                    a.fpstatus < 3
            ) tt
            left join tbl_reg b on tt.fpregid = b.regid
            left join TBL_village v on tt.fpvillage = v.village_code
            left join tbl_township tsp on tt.fptsp = tsp.tsp_id
            left join TBL_CLINIC cln on tt.fpclnid = cln.cln_id
            left join tbl_project pro on tt.fpproject = pro.project_id
            left join tbl_org org on tt.fporg = org.org_id
    ) t;

    -- VIEW RH
    CREATE OR REPLACE VIEW `VIEW_RH` AS
select t.orgName AS ORGNAME,
  t.rhregid as RegId,
  t.regName as PatientName,
  t.clnName as ClinicName,
  t.tspName as TownshipName,
  t.villageName,
  t.project_Name as ProjectName,
(CASE t.regSex WHEN 1 THEN 'Male' ELSE 'Female' END) AS Sex, 
(CASE WHEN (t.ageinday) >=365 THEN FORMAT((t.ageinday)/365,0)
WHEN (t.ageinday) <365 AND (t.ageinday) >=30 THEN FORMAT((t.ageinday)/30,0) ELSE FORMAT((t.ageinday),0) END) Age,
 (CASE  WHEN t.ageinday>=365 THEN 'Year' WHEN t.ageinday<365 and t.ageinday>=30 THEN 'Month' ELSE 'Day' END) AS AgeUnit,
    t.rhProvidedDate as ProvidedDate,(
        CASE
            t.rhPlace
            WHEN 1 THEN 'Clinic'
            WHEN 2 THEN 'Outreach'
            WHEN 3 THEN 'Volunteer'
            WHEN 4 THEN 'Home'
            WHEN 5 THEN 'Other'
            WHEN 6 THEN 'Secondary Care'
            ELSE ''
        END
    ) AS ProvidedPlace,
    (
        CASE
            t.rhProviderPosition
            WHEN 1 THEN 'EmoCW'
            WHEN 2 THEN 'MCHW'
            WHEN 3 THEN 'Medic'
            WHEN 4 THEN 'CHW'
            WHEN 5 THEN 'AMW'
            WHEN 6 THEN 'Nurse'
            WHEN 7 THEN 'Doctor'
            WHEN 8 THEN 'TTBA'
            WHEN 9 THEN 'Others'
            WHEN 13 THEN 'Midwife'
            WHEN 16 THEN 'VHW'
            WHEN 18 THEN 'PA'
            ELSE ''
        END
    ) AS ProviderPosition,
    (
        CASE
            WHEN t.rhwt = 999 THEN ('')
            WHEN t.rhwt = 999.9 THEN ('')
            WHEN t.rhWt = NULL THEN ('')
            ELSE (t.rhWt)
        END
    ) as Wt,
    (
        CASE
            WHEN t.rhwt = 999 THEN ('')
            WHEN t.rhwt = 999.9 THEN ('')
            WHEN t.rhHt = NULL THEN ('')
            ELSE (t.rhHt)
        END
    ) as Ht,
    (
        CASE
            t.rhBP
            WHEN NULL THEN ('')
            WHEN (999) THEN ('')
            ELSE (t.rhBP)
        END
    ) AS BP,
    (
        CASE
            t.rhPR
            WHEN 999 THEN ('')
            WHEN 999.9 THEN ('')
            WHEN NULL THEN ('')
            ELSE (t.rhPR)
        END
    ) AS PR,
    (
        CASE
            t.rhRR
            WHEN 999 THEN ('')
            WHEN 999.9 THEN ('')
            WHEN NULL THEN ('')
            ELSE (t.rhRR)
        END
    ) AS RR,
    (
        CASE
            t.rhTemp
            WHEN 999 THEN ('')
            WHEN 999.9 THEN ('')
            WHEN NULL THEN ('')
            ELSE (t.rhTemp)
        END
    ) AS Temp,
    (
        CASE
            t.rhTemp
            WHEN 999 THEN ('')
            WHEN 999.9 THEN ('')
            ELSE (
                CASE
                    t.rhTempUnit
                    WHEN 1 THEN 'Fahrenheit'
                    WHEN 2 THEN 'Celsius'
                    WHEN 999 THEN ('')
                    WHEN null THEN ('')
                    ELSE (t.rhTempUnit)
                END
            )
        END
    ) AS TempUnit,
    (
        CASE
            t.rhP
            WHEN 1 THEN 'Yes'
            WHEN 2 THEN 'No'
            ELSE ''
        END
    ) AS Pregnancy,
    (
        CASE
            t.rhP
            WHEN 999 THEN ('')
            WHEN 999.9 THEN ('')
            WHEN null THEN ('')
            ELSE (t.rhP)
        END
    ) AS P,
    (
        CASE
            t.rhA
            WHEN 999 THEN ('')
            WHEN 999.9 THEN ('')
            WHEN null THEN ('')
            ELSE (t.rhA)
        END
    ) AS A,
    (
        CASE
            t.rhPAC
            WHEN 1 THEN 'Complete'
            WHEN 2 THEN 'Incomplete'
            WHEN 3 THEN 'Threaten'
            WHEN 4 THEN 'Missed'
            WHEN 5 THEN 'Inevitable'
            WHEN 999 THEN ('')
            WHEN NULL THEN ('')
            ELSE ('')
        END
    ) as PAC,
    (
        CASE
            t.rhDxOther
            WHEN 'null' THEN ''
            WHEN NULL THEN ''
            ELSE t.rhDxOther
        END
    ) AS OtherDiagnosis,
    (
        CASE
            t.rhProcedure
            WHEN 'null' THEN ''
            WHEN NULL THEN ''
            ELSE t.rhProcedure
        END
    ) AS `PROCEDURE`,
    (
        CASE
            t.rhTx
            WHEN 'null' THEN ''
            WHEN NULL THEN ''
            ELSE t.rhTx
        END
    ) AS Treatment,
    (
        CASE
            t.rhLab
            WHEN 1 THEN 'Yes'
            WHEN 0 THEN 'No'
            ELSE ''
        END
    ) AS Lab,
    (
        CASE
            t.rhOutcome
            WHEN 1 THEN 'OPD'
            WHEN 2 THEN 'IPD'
            WHEN 3 THEN 'Referral'
            WHEN 4 THEN 'Death'
            WHEN 5 THEN 'Discharge'
            WHEN 0 THEN ''
            WHEN 999 THEN ''
            ELSE ''
        END
    ) AS Outcome,
    (
        CASE
            t.rhRefto
            WHEN 1 THEN 'GOV Hospital'
            WHEN 2 THEN 'MaeTao Cinic'
            WHEN 3 THEN 'NGO'
            WHEN 4 THEN 'Thai Hospital'
            WHEN 5 THEN 'Other'
            WHEN 0 THEN ''
            WHEN 999 THEN ''
            ELSE ''
        END
    ) AS Refto,
    (
        CASE
            (t.rhRefreason)
            WHEN 'null' THEN ''
            WHEN NULL THEN ''
            ELSE (t.rhRefreason)
        END
    ) AS Refreason,
    (
        CASE
            (t.rhRefToOther)
            WHEN 'null' THEN ''
            WHEN NULL THEN ''
            ELSE (t.rhRefToOther)
        END
    ) AS ReferraltoOther,
    (
        CASE
            t.rhDeathreason
            WHEN 'null' THEN ''
            WHEN NULL THEN ''
            ELSE t.rhDeathreason
        END
    ) AS Deathreason,
    (
        CASE
            t.rhRemark
            WHEN 'null' THEN ''
            WHEN NULL THEN ''
            ELSE t.rhRemark
        END
    ) AS ErrorCommentRemark,
    (
        CASE
            rhLacMother
            WHEN 1 THEN 'Yes'
            WHEN 2 THEN 'No'
            WHEN 999 THEN ''
            ELSE ''
        END
    ) LactatingMother,
    (
        CASE
            rhMigrant
            WHEN 1 THEN 'Yes'
            WHEN 2 THEN 'No'
            WHEN 999 THEN ''
            ELSE ''
        END
    ) MigrantWorker,
    (
        CASE
            rhIDP
            WHEN 1 THEN 'Yes'
            WHEN 2 THEN 'No'
            WHEN 999 THEN ''
            ELSE ''
        END
    ) IDP,
    (
        CASE
            rhDSee
            WHEN 1 THEN 'No difficulty'
            WHEN 2 THEN 'Some difficulties'
            WHEN 3 THEN 'A lot of difficulties'
            WHEN 4 THEN 'Cannot do it at all'
            WHEN 9 THEN 'NA'
            WHEN 999 THEN ''
            ELSE ''
        END
    ) DSee,
    (
        CASE
            rhDHear
            WHEN 1 THEN 'No difficulty'
            WHEN 2 THEN 'Some difficulties'
            WHEN 3 THEN 'A lot of difficulties'
            WHEN 4 THEN 'Cannot do it at all'
            WHEN 9 THEN 'NA'
            WHEN 999 THEN ''
            ELSE ''
        END
    ) DHear,
    (
        CASE
            rhDWalk
            WHEN 1 THEN 'No difficulty'
            WHEN 2 THEN 'Some difficulties'
            WHEN 3 THEN 'A lot of difficulties'
            WHEN 4 THEN 'Cannot do it at all'
            WHEN 9 THEN 'NA'
            WHEN 999 THEN ''
            ELSE ''
        END
    ) DWalk,
    (
        CASE
            rhDRembr
            WHEN 1 THEN 'No difficulty'
            WHEN 2 THEN 'Some difficulties'
            WHEN 3 THEN 'A lot of difficulties'
            WHEN 4 THEN 'Cannot do it at all'
            WHEN 9 THEN 'NA'
            WHEN 999 THEN ''
            ELSE ''
        END
    ) DRemember,
    (
        CASE
            rhDWash
            WHEN 1 THEN 'No difficulty'
            WHEN 2 THEN 'Some difficulties'
            WHEN 3 THEN 'A lot of difficulties'
            WHEN 4 THEN 'Cannot do it at all'
            WHEN 9 THEN 'NA'
            WHEN 999 THEN ''
            ELSE ''
        END
    ) DWash,
    (
        CASE
            rhDCommu
            WHEN 1 THEN 'No difficulty'
            WHEN 2 THEN 'Some difficulties'
            WHEN 3 THEN 'A lot of difficulties'
            WHEN 4 THEN 'Cannot do it at all'
            WHEN 9 THEN 'NA'
            WHEN 999 THEN ''
            ELSE ''
        END
    ) DCommunication,
    (
        CASE
            rhDisability
            WHEN 1 THEN 'Yes'
            WHEN 2 THEN 'No'
            WHEN 999 THEN ''
            ELSE ''
        END
    ) Disability,
    (
        CASE
            rhVIAR
            WHEN 1 THEN 'Positive'
            WHEN 2 THEN 'Negative'
            WHEN 999 THEN ''
            ELSE ''
        END
    ) VIAResult,
     DATE_FORMAT(t.rhInsert, '%Y-%m-%d %H:%i:%s') as InsertDate,
    DATE_FORMAT(t.rhUpdate, '%Y-%m-%d %H:%i:%s') as ModifyDate,
    t.rhClnid as clnId,
    t.rhtsp as tspId,
    t.rhVillage as Villagecode,
    t.rhproject as ProjID,
    t.rhorg as org
from
    (
        select
            tt.*,
            b.regAge,
            b.regAgeUnit,
            b.regDate,DATEDIFF(tt.rhprovideddate , b.regDate) + (b.regAge * b.regAgeUnit) as ageinday,
            b.regSex,
            b.regName,
            org.org_Name orgName,
            cln.cln_Name clnname,
            pro.project_Name,
            tsp.tsp_name tspName,
            v.village_Name villageName
        from
            (
                SELECT
                    a.*
                FROM
                    tbl_rh a
                where
                    a.rhstatus < 3
            ) tt
            left join tbl_reg b on tt.rhregid = b.regid
            left join tbl_village v on tt.rhvillage = v.village_code
            left join tbl_township tsp on tt.rhtsp = tsp.tsp_id
            left join TBL_CLINIC cln on tt.rhclnid = cln.cln_id
            left join tbl_project pro on tt.rhproject = pro.project_id
            left join tbl_org org on tt.rhorg = org.org_id
    ) t;

    --VIEW GM
    CREATE
OR REPLACE VIEW `VIEW_GM` AS
select
    max(orgName) orgName,
    max(tt.regid) AS REGID,
    MAX(PATIENTNAME) AS PATIENTNAME,
    MAX(CLNNAME) AS CLINICNAME,
    MAX(TSPNAME) AS TOWNSHIPNAME,
    max(VILLAGENAME) as VILLAGENAME,
    MAX(PROJECT_NAME) AS PROJECTNAME,
    MAX(SEX) AS SEX,
    MAX(AGE) AS AGE,
    MAX(AGEUNIT) AS AGEUNIT,
    MAX(GMPROVIDEDDATE) AS PROVIDEDDATE,
    MAX(GMPLACE) AS PROVIDEDPLACE,
    MAX(GMPROVIDERPOSITION) AS PROVIDERPOSITION,
    MAX(WT) AS WT,
    MAX(HT) AS HT,
    MAX(BP) AS BP,
    MAX(PR) AS PR,
    MAX(RR) AS RR,
    MAX(TEMP) AS TEMP,
    MAX(TEMPUNIT) AS TEMPUNIT,
    MAX(P) AS P,
    MAX(A) AS A,
    MAX(HE) AS HE,
    MAX(GMGTYPE) AS GMTYPE,
    MAX(PREG) AS PREG,
    MAX(LAB) AS LAB,
    MAX(GMOTHERDX) AS OtherDiagnosis,
    MAX(DX1) AS Diagnosis1,
    MAX(DX2) AS Diagnosis2,
    MAX(DX3) AS Diagnosis3,
    MAX(gmComplaint) AS Complaint,
    MAX(GMPROCEDURE) AS `PROCEDURE`,
    MAX(GMTX) AS TREATMENT,
    MAX(GMOUTCOME) AS OUTCOME,
    MAX(GMREFTO) AS REFERRAL,
    MAX(GMREFTOOTHER) AS REFERRALTOOTHER,
    MAX(GMREFREASON) AS REFERRALREASON,
    MAX(GMDEATHREASON) AS DEATHREASON,
    MAX(GMREMARK) AS ErrorCommentRemark,
    Max(GMMUAC) MUAC,
    Max(GMDXSTATUS) DXSTATUS,
    Max(LactatingMother) LactatingMother,
    Max(MigrantWorker) MigrantWorker,
    Max(IDP) IDP,
    Max(DSee) DSee,
    Max(DHear) DHear,
    Max(DWalk) DWalk,
    Max(DRemember) DRemember,
    Max(DWash) DWash,
    Max(DCommunication) DCommunication,
    Max(Disability) Disability,
    --     (MAX(GMINSERT), 'YYYY-MM-DD HH24:MI:SS') as InsertDate,
    --     (MAX(GMUPDATE), 'YYYY-MM-DD HH24:MI:SS') as ModifyDate,
    DATE_FORMAT(GMINSERT, '%Y-%m-%d %H:%i:%s') as InsertDate,
    DATE_FORMAT(GMUPDATE, '%Y-%m-%d %H:%i:%s') as ModifyDate,
    MAX(GMCLNID) AS CLNID,
    MAX(GMTSP) AS TSPID,
    MAX(GMVILLAGE) AS VILLAGECODE,
    MAX(GMPROJECT) AS PROJID,
    MAX(GMORG) AS ORG,
    round(max(BMI), 2) BMI,
    Max(DxDIARRHOEA) DxDIARRHOEA,
    Max(DxPNEUMONIA) DxPNEUMONIA
from
    (
        select
            t.orgName,
            t.gmRegid as RegId,
            t.regName as PatientName,
            t.clnName,
            t.tspName,
            t.villageName,
            t.project_Name,
            (
                CASE
                    t.regSex
                    WHEN 1 THEN 'Male'
                    ELSE 'Female'
                END
            ) AS Sex,
            CASE
                WHEN (t.ageinday) >= 365 THEN FORMAT(t.ageinday / 365, 0)
                WHEN (t.ageinday) < 365
                AND (t.ageinday) >= 30 THEN FORMAT(t.ageinday / 30, 0)
                ELSE FORMAT(t.ageinday, 0)
            END AS Age,
            (
                CASE
                    WHEN t.ageinday >= 365 THEN 'Year'
                    WHEN t.ageinday < 365
                    and t.ageinday >= 30 THEN 'Month'
                    ELSE 'Day'
                END
            ) AS ageUnit,
            t.gmProvideddate,
            (
                CASE
                    t.gmType
                    WHEN 1 THEN 'New'
                    ELSE 'Old'
                END
            ) AS GMType,
            (
                CASE
                    t.gmPlace
                    WHEN 1 THEN 'Clinic'
                    WHEN 2 THEN 'Outreach'
                    WHEN 3 THEN 'Volunteer'
                    WHEN 4 THEN 'Home'
                    WHEN 5 THEN 'Other'
                    WHEN 6 THEN 'Secondary Care'
                    ELSE ''
                END
            ) AS GMPLACE,
            (
                CASE
                    t.gmProviderPosition
                    WHEN 1 THEN 'EmoCW'
                    WHEN 2 THEN 'MCHW'
                    WHEN 3 THEN 'Medic'
                    WHEN 4 THEN 'CHW'
                    WHEN 5 THEN 'AMW'
                    WHEN 6 THEN 'Nurse'
                    WHEN 7 THEN 'Doctor'
                    WHEN 8 THEN 'TTBA'
                    WHEN 9 THEN 'Others'
                    WHEN 13 THEN 'Midwife'
                    WHEN 16 THEN 'VHW'
                    WHEN 18 THEN 'PA'
                    ELSE ''
                END
            ) AS GMProviderPosition,
            (
                CASE
                    WHEN t.gmwt = 999 THEN ('')
                    WHEN t.gmwt = 999.9 THEN ('')
                    WHEN t.gmWt = NULL THEN ('')
                    ELSE (t.gmWt)
                END
            ) as Wt,
            (
                CASE
                    t.gmHt
                    WHEN 999 THEN ('')
                    WHEN 999.9 THEN ('')
                    WHEN NULL THEN ('')
                    ELSE (t.gmHt)
                END
            ) AS Ht,
            (
                CASE
                    t.gmBP
                    WHEN NULL THEN ('')
                    WHEN (999) THEN ('')
                    ELSE (t.gmBP)
                END
            ) AS BP,
            (
                CASE
                    t.gmPR
                    WHEN 999 THEN ('')
                    WHEN 999.9 THEN ('')
                    WHEN NULL THEN ('')
                    ELSE (t.gmPR)
                END
            ) AS PR,
            (
                CASE
                    t.gmRR
                    WHEN 999 THEN ('')
                    WHEN 999.9 THEN ('')
                    WHEN NULL THEN ('')
                    ELSE (t.gmRR)
                END
            ) AS RR,
            (
                CASE
                    t.gmTemp
                    WHEN 999 THEN ('')
                    WHEN 999.9 THEN ('')
                    WHEN NULL THEN ('')
                    ELSE (t.gmTemp)
                END
            ) AS Temp,
            (
                CASE
                    t.gmTemp
                    WHEN 999 THEN ('')
                    WHEN 999.9 THEN ('')
                    ELSE (
                        CASE
                            t.gmTempUnit
                            WHEN 1 THEN 'Fahrenheit'
                            WHEN 2 THEN 'Celsius'
                            WHEN 999 THEN ('')
                            WHEN null THEN ('')
                            ELSE (t.gmTempUnit)
                        END
                    )
                END
            ) AS TempUnit,
            (
                CASE
                    t.gmP
                    WHEN 999 THEN ('')
                    WHEN 999.9 THEN ('')
                    WHEN null THEN ('')
                    ELSE (t.gmP)
                END
            ) AS P,
            (
                CASE
                    t.gmA
                    WHEN 999 THEN ('')
                    WHEN 999.9 THEN ('')
                    WHEN null THEN ('')
                    ELSE (t.gmA)
                END
            ) AS A,
            (
                CASE
                    t.gmHE
                    WHEN 1 THEN 'Yes'
                    WHEN 2 THEN 'No'
                    WHEN 0 THEN ('')
                    WHEN 999 THEN ('')
                    WHEN 999.9 THEN ('')
                    WHEN null THEN ('')
                    ELSE (t.gmHE)
                END
            ) AS HE,
            (
                CASE
                    t.gmGMType
                    WHEN 1 THEN 'GM'
                    WHEN 2 THEN 'Surgery'
                    WHEN 3 THEN 'Medical-OPD'
                    ELSE ''
                END
            ) AS gmGType,
            (
                CASE
                    t.gmPreg
                    WHEN 1 THEN 'Yes'
                    WHEN 2 THEN 'No'
                    WHEN 0 THEN ''
                    WHEN 999 THEN ''
                    WHEN null THEN ''
                    ELSE ''
                END
            ) AS Preg,
            (
                CASE
                    t.gmLab
                    WHEN 1 THEN 'Yes'
                    WHEN 0 THEN 'No'
                    ELSE ''
                END
            ) AS Lab,
            (
                CASE
                    t.gmOtherDx
                    WHEN NULL THEN ''
                    WHEN 'null' THEN ''
                    ELSE t.gmOtherDx
                END
            ) AS GMOTHERDX,
            t.Dx1,
            t.Dx2,
            t.Dx3,(
                case
                    when GMDIARRHOEA = 1 then 'ORS'
                    when GMDIARRHOEA = 2 then 'ORS+Zinc'
                    when GMDIARRHOEA = 3 then 'No'
                    else ''
                end
            ) DxDIARRHOEA,
            (
                case
                    when GMPNEUMONIA = 1 then 'Yes'
                    when GMDIARRHOEA = 2 then 'No'
                    else ''
                end
            ) DxPNEUMONIA,
            (
                CASE
                    t.gmComplaint
                    WHEN '' THEN ('')
                    WHEN NULL THEN ('')
                    ELSE t.gmComplaint
                END
            ) AS gmComplaint,
            (
                CASE
                    t.gmProcedure
                    WHEN 'null' THEN ''
                    WHEN NULL THEN ('')
                    ELSE t.gmProcedure
                END
            ) AS gmProcedure,
            (
                CASE
                    t.gmTx
                    WHEN 'null' THEN ''
                    WHEN NULL THEN ''
                    ELSE t.gmTx
                END
            ) AS gmTx,
            (
                CASE
                    t.gmOutcome
                    WHEN 1 THEN 'OPD'
                    WHEN 2 THEN 'IPD'
                    WHEN 3 THEN 'Referral'
                    WHEN 4 THEN 'Death'
                    WHEN 5 THEN 'Discharge'
                    WHEN 0 THEN ''
                    WHEN 999 THEN ''
                    ELSE ''
                END
            ) AS gmOutcome,
            (
                CASE
                    t.gmRefto
                    WHEN 1 THEN 'GOV Hospital'
                    WHEN 2 THEN 'MaeTao Cinic'
                    WHEN 3 THEN 'NGO'
                    WHEN 4 THEN 'Thai Hospital'
                    WHEN 5 THEN 'Other'
                    WHEN 0 THEN ''
                    WHEN 999 THEN ''
                    ELSE ''
                END
            ) AS gmRefto,
            (
                CASE
                    t.gmReftoOther
                    WHEN 'null' THEN ''
                    WHEN NULL THEN ''
                    ELSE t.gmReftoOther
                END
            ) AS gmReftoOther,
            (
                CASE
                    t.gmRefreason
                    WHEN 'null' THEN ''
                    WHEN NULL THEN ''
                    ELSE t.gmRefreason
                END
            ) AS gmRefreason,
            (
                CASE
                    t.gmDeathreason
                    WHEN 'null' THEN ''
                    WHEN NULL THEN ''
                    ELSE t.gmDeathreason
                END
            ) AS gmDeathreason,
            (
                CASE
                    t.gmSS
                    WHEN 'null' THEN ''
                    WHEN NULL THEN ''
                    ELSE t.gmSS
                END
            ) AS gmSS,
            (
                CASE
                    t.gmPE
                    WHEN 'null' THEN ''
                    WHEN NULL THEN ''
                    ELSE t.gmPE
                END
            ) AS gmPE,
            (
                CASE
                    t.gmHepB
                    WHEN 1 THEN '1st'
                    WHEN 2 THEN '2nd'
                    WHEN 3 THEN '3rd'
                    WHEN 0 THEN ''
                    WHEN 999 THEN ''
                    ELSE ''
                END
            ) AS gmHepB,
            (
                CASE
                    t.gmRemark
                    WHEN 'null' THEN ''
                    WHEN NULL THEN ''
                    ELSE t.gmRemark
                END
            ) AS gmRemark,
            t.gmINsert,
            t.gmUpdate,
            t.gmClnId,
            t.gmTsp,
            t.gmVillage,
            t.gmProject,
            t.gmOrg,
            t.id,
            (
                CASE
                    GMDXSTATUS
                    WHEN 1 THEN 'GMService'
                    WHEN 2 THEN 'IMCIService'
                    WHEN 999 THEN ''
                    ELSE ''
                END
            ) GMDXSTATUS,
            (
                CASE
                    GMMUAC
                    WHEN 999.9 THEN ('')
                    ELSE (GMMUAC)
                END
            ) GMMUAC,
            (
                CASE
                    GMLACMOTHER
                    WHEN 1 THEN 'Yes'
                    WHEN 2 THEN 'No'
                    WHEN 999 THEN ''
                    ELSE ''
                END
            ) LactatingMother,
            (
                CASE
                    GMMIGRANT
                    WHEN 1 THEN 'Yes'
                    WHEN 2 THEN 'No'
                    WHEN 999 THEN ''
                    ELSE ''
                END
            ) MigrantWorker,
            (
                CASE
                    GMIDP
                    WHEN 1 THEN 'Yes'
                    WHEN 2 THEN 'No'
                    WHEN 999 THEN ''
                    ELSE ''
                END
            ) IDP,
            (
                CASE
                    GMDSEE
                    WHEN 1 THEN 'No difficulty'
                    WHEN 2 THEN 'Some difficulties'
                    WHEN 3 THEN 'A lot of difficulties'
                    WHEN 4 THEN 'Cannot do it at all'
                    WHEN 9 THEN 'NA'
                    WHEN 999 THEN ''
                    ELSE ''
                END
            ) DSee,
            (
                CASE
                    GMDHEAR
                    WHEN 1 THEN 'No difficulty'
                    WHEN 2 THEN 'Some difficulties'
                    WHEN 3 THEN 'A lot of difficulties'
                    WHEN 4 THEN 'Cannot do it at all'
                    WHEN 9 THEN 'NA'
                    WHEN 999 THEN ''
                    ELSE ''
                END
            ) DHear,
            (
                CASE
                    GMDWALK
                    WHEN 1 THEN 'No difficulty'
                    WHEN 2 THEN 'Some difficulties'
                    WHEN 3 THEN 'A lot of difficulties'
                    WHEN 4 THEN 'Cannot do it at all'
                    WHEN 9 THEN 'NA'
                    WHEN 999 THEN ''
                    ELSE ''
                END
            ) DWalk,
            (
                CASE
                    GMDREMBR
                    WHEN 1 THEN 'No difficulty'
                    WHEN 2 THEN 'Some difficulties'
                    WHEN 3 THEN 'A lot of difficulties'
                    WHEN 4 THEN 'Cannot do it at all'
                    WHEN 9 THEN 'NA'
                    WHEN 999 THEN ''
                    ELSE ''
                END
            ) DRemember,
            (
                CASE
                    GMDWASH
                    WHEN 1 THEN 'No difficulty'
                    WHEN 2 THEN 'Some difficulties'
                    WHEN 3 THEN 'A lot of difficulties'
                    WHEN 4 THEN 'Cannot do it at all'
                    WHEN 9 THEN 'NA'
                    WHEN 999 THEN ''
                    ELSE ''
                END
            ) DWash,
            (
                CASE
                    GMDCOMMU
                    WHEN 1 THEN 'No difficulty'
                    WHEN 2 THEN 'Some difficulties'
                    WHEN 3 THEN 'A lot of difficulties'
                    WHEN 4 THEN 'Cannot do it at all'
                    WHEN 9 THEN 'NA'
                    WHEN 999 THEN ''
                    ELSE ''
                END
            ) DCommunication,
            (
                CASE
                    GMDISABILITY
                    WHEN 1 THEN 'Yes'
                    WHEN 2 THEN 'No'
                    WHEN 999 THEN ''
                    ELSE ''
                END
            ) Disability,
            (
                case
                    when gmwt = 0 then 0
                    when gmwt = 999.9 then 0
                    when gmwt is null then 0
                    when gmwt = '' then 0
                    when gmht = 0 then 0
                    when gmht = 999.9 then 0
                    when gmht is null then 0
                    when gmht = '' then 0
                    else (gmwt /(power(gmht / 100, 2)))
                end
            ) BMI
        from
            (
                select
                    t3.*,
                    (
                        CASE
                            WHEN t3.gmDx3 = diag3.dxCode THEN diag3.diagnosis
                            ELSE ''
                        END
                    ) Dx3,DATEDIFF(t3.gmprovideddate , reg.regDate) + (reg.regAge * reg.regAgeUnit) as ageinday,
                    reg.regSex,
                    reg.regName,
                    reg.regDate,
                    org.org_Name orgName,
                    cln.cln_Name clnName,
                    pro.project_Name,
                    tsp.tsp_Name tspName,
                    v.village_Name villageName
                from
                    (
                        select
                            t2.*,
                            (
                                CASE
                                    WHEN t2.gmDx2 = diag2.dxCode THEN diag2.diagnosis
                                    ELSE ''
                                END
                            ) Dx2
                        from
                            (
                                select
                                    t1.*,
                                    (
                                        CASE
                                            WHEN t1.gmDx1 = diag1.dxCode THEN diag1.diagnosis
                                            ELSE ''
                                        END
                                    ) Dx1
                                from
                                    (
                                        select
                                            a.*
                                        from
                                            tbl_gm a
                                            left join tbl_diagnosis diag on a.gmDx1 = diag.dxCode
                                            or a.gmDx2 = diag.dxCode
                                            or a.gmDx3 = diag.dxCode
                                        where
                                            a.gmStatus < 3
                                    ) t1
                                    left join tbl_diagnosis diag1 on (t1.gmDx1 = diag1.dxCode)
                            ) t2
                            left join tbl_diagnosis diag2 on (t2.gmDx2 = diag2.dxCode)
                    ) t3
                    left join tbl_diagnosis diag3 on (t3.gmDx3 = diag3.dxCode)
                    LEFT JOIN tbl_reg reg on (t3.gmregId = reg.regId)
                    LEFT JOIN TBL_village v on (t3.gmVillage = v.village_code)
                    LEFT JOIN tbl_township tsp on (t3.gmTsp = tsp.tsp_Id)
                    LEFT JOIN TBL_CLINIC cln on (t3.gmclnId = cln.cln_Id)
                    LEFT JOIN tbl_project pro on (t3.gmProject = pro.project_id)
                    LEFT JOIN tbl_org org on (t3.gmOrg = org.org_Id)
            ) t
    ) tt
GROUP BY
    tt.id,
    tt.regid;

-- VIEW CFRM
    CREATE
OR REPLACE VIEW `VIEW_CFRM` AS
select
CFRMREGCODE  အကြံပြုစာအမှတ်စဉ်,CFRMFBDATE ရက်စွဲ,(CASE CFRMFBSEX WHEN 1 THEN 'Male' WHEN 2 THEN 'Female' WHEN 3 THEN 'Other'  ELSE '' END) လိင်,
CFRMFBAGE အသက်,TBL_VILLAGE.VILLAGE_NAME  အကြံပြုသူကျေးရွာ ,TBL_TOWNSHIP.TSP_NAME အကြံပြုသူမြို့နယ်,TBL_DIVISION.DIV_NAME အကြံပြုသူပြည်နယ်,
(CASE CFRMFBSATIFY1 WHEN 1 THEN 'စိတ်ကျေနပ်မှုရှိပါသည်' WHEN 2 THEN 'ကြားနေခြင်း' WHEN 3 THEN 'စိတ်ကျေနပ်မှုမရှိပါ'  ELSE  '' END) စီမံချက်၀န်ဆောင်မှုအပေါ်စိတ်ကျေနပ်မှု,
(CASE CFRMFBSATIFY2 WHEN 1 THEN 'စိတ်ကျေနပ်သညါ' WHEN 2 THEN 'ကြားနေခြင်း' WHEN 3 THEN 'စိတ်ကျေနပ်မှုမရှိပါ'  ELSE   '' END) စီမံကိန်းဝန်ထမ်းများဆက်ဆံရေး,
(CASE CFRMFBSATIFY3 WHEN 1 THEN 'စိတ်ကျေနပ်သည်' WHEN 2 THEN 'ကြားနေခြင်း' WHEN 3 THEN 'စိတ်ကျေနပ်မှုမရှိပါ'  ELSE   '' END) ကျေးရွာအပေါစီမံချက်အကျိုးသက်ရောက်မှု,CFRMFBSATIFYDETAIL အကြံပြုချက်အသေးစိတ်, 
(CASE CFRMFBDSEE WHEN 1 THEN 'ရှိပါသည်' WHEN 2 THEN 'မရှိပါ'  ELSE '' END) အမြင်အာရုံအခက်အခဲ,
(CASE CFRMFBDHEAR WHEN 1 THEN 'ရှိပါသည်' WHEN 2 THEN 'မရှိပါ'  ELSE '' END) အကြားအာရုံအခက်အခဲ,
(CASE CFRMFBDWALK WHEN 1 THEN 'ရှိပါသည်' WHEN 2 THEN 'မရှိပါ'  ELSE '' END) အတက်အဆင်းအခက်အခဲ,
(CASE CFRMFBDCOMMU WHEN 1 THEN 'ရှိပါသည်' WHEN 2 THEN 'မရှိပါ'  ELSE '' END)ဆက်သွယ်ရာတွင်အခက်အခဲ,
(CASE CFRMFBDREMBR WHEN 1 THEN 'ရှိပါသည်' WHEN 2 THEN 'မရှိပါ'  ELSE '' END) မှတ်မိခြင်းမှတ်ညဏ််အခက်အခဲ,
(CASE CFRMFBDWASH WHEN 1 THEN 'ရှိပါသည်' WHEN 2 THEN 'မရှိပါ'  ELSE '' END) မျက်နှာသစ်ခြင်းအခက်အခဲ,
(CASE CFRMFBPERSON WHEN 1 THEN 'ကိုယ်တိုင်' WHEN 2 THEN 'မိသားစု၀င်/ဆွေမျိုး' WHEN 3 THEN 'ရပ်ရွာ' WHEN 4 THEN 'အခြား'  ELSE ''  END) အကြံပြုစာပေးသူ,CFRMFBPERSONOTHER အခြားအကြံပြုစာပေးသူ,
(CASE CFRMFBPERSONCAT1 WHEN 1 THEN 'စေတနာ့ဝန်ထမ်း' WHEN 2 THEN 'စီမံကိန်းဝန်ထမ်း' WHEN 3 THEN 'စီမံချက်ခေါင်းဆောင်' WHEN 4 THEN 'ကျေးရွာလူကြီးများ'  ELSE '' END) အကြောင်းပြန်စေလိုသူ,
(CASE CFRMFBPERSONCAT2 WHEN 1 THEN 'စီမံကိန်းဝန်ထမ်းများမှတဆင့်' WHEN 2 THEN 'ကျေးရွာလူထုအစည်းအဝေးပြုလုပ်၍' WHEN 3 THEN 'တယ်လီဖုန်းမှတဆင့်' WHEN 4 THEN 'အခြားနည်းလမ်း'  ELSE '' END) အကြောင်းပြန်နည်းလမ်း,
CFRMFBPERSONCAT2OTHER အကြောင်းပြန်နည်းလမ်းအခြား,CFRMFBPERSONCAT2NAME အကြံပြုတိုင်းကြားသူအမည်,CFRMFBPERSONCAT2CONTACT ဖုန်းနံပါတ်,CFRMFBOPENERNAME စာအိတ်ဖွင့်တာဝန်ခံသူအမည်,
CFRMFBOPENERPOSITION ရာထူး,TBL_TOWNSHIP.TSP_NAME  မြို့နယ်,TBL_PROJECT.PROJECT_NAME  စီမံကိန်းအမည်,
CFRMFBOPENERDATE ReceivedDate,CFRMFBACTDATE AddressDate,
(CASE CFRMFBCOMPLAINT WHEN 1 THEN 'မလုပ်ဆောင်ရသေးပါ' WHEN 2 THEN 'လုပ်ဆောင်နေဆဲ ' WHEN 3 THEN 'လုပ်ဆောင်ပြီးခဲ့သည်' WHEN 4 THEN 'အခြား'  ELSE '' END) အကြံပြုတိုင်ကြားချက်လက်ရှိအခြေအနေ,
CFRMFBCOMPLAINTPENDING အခြားလုပ်ဆောင်ဆဲ,CFRMFBCOMPLAINOTHER အခြားအကြံပြုတိုင်ကြားချက်,CFRMFBRESLDATE ResolvedDate,(CASE CFRMFBTYPE1 WHEN 1 THEN 'အကြံပြုချက်' WHEN 2 THEN 'တိုင်ကြားချက' ELSE '' END) အကြံပြုချက်သို့မဟုတ်တိုင်ကြားချက်,
(CASE CFRMFBTYPE2 WHEN 1 THEN 'သတင်းအချက်အလက်များနှင့်အကြံပြုချက' WHEN 2 THEN 'သာမညတိုင်ကြားချက်' WHEN 3 THEN 'အဓိကတိုင်ကြားချက်' WHEN 4 THEN 'ထိရှလွယ်သောတိုင်ကြားချက်' ELSE '' END) အကြံပြုတိုင်ကြားချက်အမျိုးအစား၁,
(CASE CFRMFBTYPE3 WHEN 1 THEN 'Positive' WHEN 2 THEN 'Negative' WHEN 3 THEN 'Suggestion' WHEN 4 THEN 'Other' ELSE '' END) အကြံပြုတိုင်ကြားချက်အမျိုးအစား၂,CFRMFBTYPE3OTHER အခြားအကြံပြုတိုင်ကြားချက်၂,
(CASE CFRMFBRESLPERSON WHEN 1 THEN 'စေတနာ့ဝန်ထမ်း' WHEN 2 THEN 'စီမံကိန်းဝန်ထမ်း' WHEN 3 THEN 'စီမံချက်ခေါင်းဆောင်' WHEN 4 THEN 'ကျေးရွာလူကြီးများ'  ELSE '' END) တုံပြန်ဖြေရှင်းသူ,
(CASE CFRMFBRESPMETH WHEN 1 THEN 'စီမံကိန်းဝန်ထမ်းများမှတဆင့်' WHEN 2 THEN 'ကျေးရွာလူထုအစည်းအဝေးပြုလုပ်၍' WHEN 3 THEN 'တယ်လီဖုန်းမှတဆင့်' WHEN 4 THEN 'အခြားနည်းလမ်း'  ELSE '' END) တုံပြန်ခြေရှင်းနည်းလမ်း,CFRMFBRESPMETHO အခြားတုံပြန်ခြေရှင်းနည်းလမ်း,
CFRMFBRESLACT တုံပြန်ဖြေရှင်းချက်အသေးစိတ်, CFRMFBRECPERSON  မှတ်တမ်းတင်သူ,
CFRMFBUSRLOGIN entryUsert,CFRMFBINSERT InsertDate,CFRMFBUPDATE ModifyDate,(CASE CFRMFBSTATUS WHEN 1 THEN 'New' WHEN 2 THEN 'Edit' WHEN 3 THEN 'Delete'  ELSE  '' END) CFRMFBSTATUS, TBL_CFRM.cfrmfborg orgCode,TBL_CFRM.cfrmfbproject ProjCode,
tbl_cfrm.cfrmfbtsp Tspcode
from tbl_CFRM, TBL_VILLAGE,TBL_TOWNSHIP,TBL_DIVISION,TBL_PROJECT
WHERE TBL_CFRM.CFRMFBVILLAGE=TBL_VILLAGE.VILLAGE_CODE
AND TBL_CFRM.CFRMFBTSP=TBL_TOWNSHIP.TSP_ID
AND TBL_CFRM.CFRMFBDIV=TBL_DIVISION.DIV_ID
AND TBL_CFRM.CFRMFBPROJECT=TBL_PROJECT.PROJECT_ID
AND TBL_CFRM.CFRMFBSTATUS<3
;

-- VIEW REG
CREATE OR REPLACE view `VIEW_REG` AS
select a.orgName,a.regid,a.patientName,a.regdate,a.provideddate,a.tspName,a.villageName,a.sex,
(CASE WHEN (DATEDIFF(current_date,a.regDate) + (a.regAge * regAgeUnit)) >=365 THEN FORMAT((DATEDIFF(current_date,a.regDate) + (a.regAge * regAgeUnit))/365,0)
WHEN (DATEDIFF(current_date,a.regDate) + (a.regAge * regAgeUnit)) <365 AND (DATEDIFF(current_date,a.regDate) + (a.regAge * regAgeUnit)) >=30 THEN FORMAT((DATEDIFF(current_date,a.regDate) + (a.regAge * regAgeUnit))/30,0)
ELSE FORMAT(DATEDIFF(current_date,a.regDate) + (a.regAge * regAgeUnit),0)
END) Age,
(CASE WHEN (DATEDIFF(current_date,a.regDate) + (a.regAge * regAgeUnit)) >=365 THEN 'Year'
WHEN (DATEDIFF(current_date,a.regDate) + (a.regAge * regAgeUnit)) <365 AND (DATEDIFF(current_date,a.regDate) + (a.regAge * regAgeUnit)) >=30 THEN 'Month'
ELSE 'Day'
END) AgeUnit,

a.regPlace as Place,a.regJob as Job, a.regEdu,a.regType,a.regMarital,
a.regSpouse,a.regFather,a.regMother,a.regAddress,a.regPh, a.regEthnic,a.regreffrom,a.regRemark,
A.EthnicOther,a.MIGRANT,a.IDP,a.SEE,A.HEAR,A.WALK,A.REMEMBER,A.WASH,A.COMMUNICATE,A.DISABILITY,
a.reginsert,a.regupdate,a.regorg as org,a.tspId,(CASE a.regOrg
WHEN 'CPI-06' THEN CONCAT('BMA-',SUBSTR(regId,2,3))
WHEN 'CPI-05' THEN CONCAT('KDHW-',SUBSTR(regId,2,3))
WHEN 'CPI-07' THEN CONCAT('BPHWT-',SUBSTR(regId,2,3))
WHEN 'CPI-08' THEN CONCAT('MNHC-',SUBSTR(regId,2,3))
WHEN 'CPI-09' THEN CONCAT('ALF-',SUBSTR(regId,2,3))
WHEN 'CPI-10' THEN CONCAT('HSN-',SUBSTR(regId,2,3))
WHEN 'CPI-11' THEN CONCAT('YMCA-',SUBSTR(regId,2,3))
WHEN 'CPI-12' THEN CONCAT('CHDN-',SUBSTR(regId,2,3))
WHEN 'CPI-13' THEN CONCAT('MAM-',SUBSTR(regId,2,3))
WHEN 'CPI-14' THEN CONCAT('ENDO-',SUBSTR(regId,2,3))
WHEN 'CPI-15' THEN CONCAT('YSDA-',SUBSTR(regId,2,3))
WHEN 'CPI-16' THEN CONCAT('TNTH-','001')
WHEN 'CPI-17' THEN CONCAT('SSDF-',SUBSTR(regId,2,3))
WHEN 'CPI-18' THEN CONCAT('LTLHC-',SUBSTR(regId,2,3))
WHEN 'CPI-19' THEN CONCAT('THC-',SUBSTR(regId,2,3))
WHEN 'CPI-99' THEN CONCAT('CPI-',SUBSTR(regId,2,3))
WHEN 'CPI-01' THEN CONCAT('BTSDN-',SUBSTR(regId,2,3))
WHEN 'CPI-02' THEN CONCAT('KcBC-',SUBSTR(regId,2,3))
WHEN 'CPI-03' THEN CONCAT('KrBC-',SUBSTR(regId,2,3))
WHEN 'CPI-04' THEN CONCAT('KnMHC-',SUBSTR(regId,2,3))
WHEN 'CPI-63' THEN CONCAT('SBPHWT-',SUBSTR(regId,2,3))
WHEN 'CPI-86' THEN CONCAT('NK-',SUBSTR(regId,2,3))
WHEN 'CPI-20' THEN CONCAT('KDHW-',SUBSTR(regId,2,3))
WHEN 'CPI-20' THEN CONCAT('BMA-',SUBSTR(regId,2,3))
WHEN 'CPI-21' THEN CONCAT('KCHBP-',SUBSTR(regId,4,3))
ELSE 'Missig'
END) clnId ,a.villagecode,(CASE a.regOrg WHEN 'CPI-01' THEN 'BTSDN' WHEN 'CPI-02' THEN 'KcBC' WHEN 'CPI-03' THEN 'KrBC' WHEN 'CPPI-04' THEN 'KnMHC' WHEN 'CPI-05' THEN 'KDHW' WHEN 'CPI-06' THEN 'BMA' WHEN 'CPI-07' THEN 'BPHWT' WHEN 'CPI-08' THEN 'MNHC' WHEN 'CPI-09' THEN 'ALF' WHEN 'CPI-10' THEN 'HSN' WHEN 'CPI-11' THEN 'YMCA' WHEN 'CPI-12' THEN 'CHDN' WHEN 'CPI-13' THEN 'MAM' WHEN 'CPI-14' THEN 'ENDO' WHEN 'CPI-15' THEN 'YSDA' WHEN 'CPI-16' THEN 'TNTH' WHEN 'CPI-17' THEN 'SSDF' WHEN 'CPI-18' THEN 'LTLHC' WHEN 'CPI-19' THEN 'THC' WHEN 'CPI-63' THEN 'SBPHWT' WHEN 'CPI-86' THEN 'NK' WHEN 'CPI-99' THEN 'CPI' ELSE '' END) as regOrg,projId, username
  from (
select org.org_Name ORGNAME,b.regorg,b.regId,b.regName as PatientName, b.regDate,b.regDate as ProvidedDate,tsp.tsp_Id TSPID, tsp.tsp_Name TSPNAME,v1.village_Name VILLAGENAME,b.regAge,
(case when b.regSex=1 then 'Male' else 'Female 'end) as Sex,
(CASE b.regAgeUnit
WHEN 1 THEN 'Day'
WHEN 30 THEN 'Month'
WHEN 365 THEN 'Year'
ELSE 'Missig'
END) AgeUnit,(CASE WHEN b.regJob is NULL THEN ''ELSE b.regJob END ) regJob,
(CASE b.regEdu
WHEN 1 THEN 'illitreate'
WHEN 2 THEN 'Primary'
WHEN 3 THEN 'Middle'
WHEN 4 THEN 'High School'
WHEN 5 THEN 'Graduated'
WHEN 6 THEN 'Post Graduated'
WHEN 0 THEN ''
WHEN 999 THEN ''
WHEN NULL THEN ''
ELSE '' END
)regEdu, (CASE b.regType WHEN 1 THEN 'New' WHEN 2 THEN 'Old' ELSE '' END) regType, (CASE b.regPlace WHEN 1 THEN 'Clinic' WHEN 2 THEN 'Outreach' WHEN 3 THEN 'Volunteer'  WHEN 4 THEN 'Home' WHEN 5 THEN 'Other' WHEN 6 THEN 'Secondary Care' ELSE '' END) regPlace,
(CASE b.regMarital
WHEN 1 THEN 'Single'
WHEN 2 THEN 'Married'
WHEN 3 THEN 'Separated'
WHEN 4 THEN 'Divoced'
WHEN 5 THEN 'Widow/Widower'
WHEN 6 THEN 'Other'
WHEN 0 THEN ''
WHEN 999 THEN ''
WHEN NULL THEN ''
ELSE '' END )regMarital,(CASE WHEN b.regSpouse is NULL THEN '' ELSE b.regSpouse END ) regSpouse,(CASE WHEN b.regMother is NULL THEN ''ELSE b.regMother END ) regMother,
(CASE WHEN b.regFather is NULL THEN ''ELSE b.regFather END ) regFather,(CASE WHEN b.regAddress is NULL THEN ''ELSE b.regAddress END ) regAddress,(CASE WHEN b.regPh is NULL THEN ''ELSE b.regPh END ) regPh,
(CASE WHEN b.regEthnic is NULL THEN ''  ELSE b.regEthnic END ) regEthnic,(CASE WHEN b.regReffrom is NULL THEN ''ELSE b.regReffrom END ) regReffrom,
b.regVillage as VillageCode,b.regInsert,b.regUpdate,b.regStatus,(CASE WHEN b.regRemark is NULL THEN ''ELSE b.regRemark END ) regRemark,
b.REGETHNICO EthnicOther,
(CASE b.REGMIGRANT
WHEN 1 THEN 'Yes'
WHEN 2 THEN 'No'
WHEN NULL THEN ''
ELSE '' END )MIGRANT,(CASE b.REGIDP
WHEN 1 THEN 'Yes'
WHEN 2 THEN 'No'
WHEN NULL THEN ''
ELSE '' END )IDP,
(CASE b.REGDSEE
WHEN 1 THEN 'No difficulty'
WHEN 2 THEN 'Some difficulties'
WHEN 3 THEN 'A lot of difficulties'
WHEN 4 THEN 'Cannot do it at all'
WHEN 9 THEN 'NA'
WHEN 999 THEN 'NA'
WHEN NULL THEN ''
ELSE '' END ) SEE,
(CASE b.REGDHEAR
WHEN 1 THEN 'No difficulty'
WHEN 2 THEN 'Some difficulties'
WHEN 3 THEN 'A lot of difficulties'
WHEN 4 THEN 'Cannot do it at all'
WHEN 9 THEN 'NA'
WHEN 999 THEN 'NA'
WHEN NULL THEN ''
ELSE '' END )HEAR,
(CASE b.REGDWALK
WHEN 1 THEN 'No difficulty'
WHEN 2 THEN 'Some difficulties'
WHEN 3 THEN 'A lot of difficulties'
WHEN 4 THEN 'Cannot do it at all'
WHEN 9 THEN 'NA'
WHEN 999 THEN 'NA'
WHEN NULL THEN ''
ELSE '' END )WALK,
(CASE b.REGDREMBR
WHEN 1 THEN 'No difficulty'
WHEN 2 THEN 'Some difficulties'
WHEN 3 THEN 'A lot of difficulties'
WHEN 4 THEN 'Cannot do it at all'
WHEN 9 THEN 'NA'
WHEN 999 THEN 'NA'
WHEN NULL THEN ''
ELSE '' END )REMEMBER,
(CASE b.REGDWASH
WHEN 1 THEN 'No difficulty'
WHEN 2 THEN 'Some difficulties'
WHEN 3 THEN 'A lot of difficulties'
WHEN 4 THEN 'Cannot do it at all'
WHEN 9 THEN 'NA'
WHEN 999 THEN 'NA'
WHEN NULL THEN ''
ELSE '' END )WASH,
(CASE b.REGDCOMMU
WHEN 1 THEN 'No difficulty'
WHEN 2 THEN 'Some difficulties'
WHEN 3 THEN 'A lot of difficulties'
WHEN 4 THEN 'Cannot do it at all'
WHEN 9 THEN 'NA'
WHEN 999 THEN 'NA'
WHEN NULL THEN ''
ELSE '' END )COMMUNICATE,
(CASE b.REGDISABILITY
WHEN 1 THEN 'Yes'
WHEN 2 THEN 'No'
WHEN NULL THEN ''
ELSE '' END )DISABILITY,b.regAgeUnit,b.regjob projId,b.REGUSRLOGIN username
from TBL_REG b join tbl_village_org_proj v on b.regVillage=v.village_code
join tbl_village v1 on v1.village_code=v.village_code
join tbl_township tsp on v.tsp_code=tsp.tsp_id
join tbl_org org on b.regorg=org.org_id ) a
WHERE a.regStatus<3;

-- VIEW IPD
    CREATE
OR REPLACE VIEW `VIEW_IPD` AS
select max(orgName) orgName,max(tt.regid) AS REGID,MAX(PATIENTNAME) AS PATIENTNAME,MAX(ClinicName) AS ClinicName,MAX(TSPNAME) AS TOWNSHIPNAME,max(VILLAGENAME) as VILLAGENAME,MAX(ProjecName) AS ProjecName,
MAX(SEX) AS SEX,MAX(AGE) AS AGE,MAX(AGEUNIT) AS AGEUNIT,MAX(providedDate) AS PROVIDEDDATE,MAX(ProvidedPlace) AS PROVIDEDPLACE,MAX(ProviderPosition) AS PROVIDERPOSITION,
MAX(BedNumber) AS BedNumber,MAX(LAB) AS LAB,MAX(OtherDiagnosis) AS OtherDiagnosis,MAX(Diagnosis1) AS Diagnosis1, MAX(Diagnosis2) AS Diagnosis2, MAX(Diagnosis3) AS Diagnosis3,MAX(Complaint) AS Complaint,MAX(FinalDiagnosis) AS FinalDiagnosis,
MAX(PAddress) AS PAddress,MAX(Outcome) AS OUTCOME,MAX(Referral) AS REFERRAL,MAX(ReferraltoOther) AS REFERRALTOOTHER,MAX(ReferralReason) AS REFERRALREASON,
MAX(Deathreason) AS DEATHREASON,MAX(InsertDate) AS INSERTDATE,MAX(ModifyDate) AS MODIFYDATE,MAX(ClnId) AS CLNID,MAX(tspID) AS TSPID,
MAX(villageCode) AS VILLAGECODE,MAX(projID) AS PROJID,MAX(org) AS ORG
    FROM
        (SELECT 
            t.orgName AS OrgName,
                t.ipdRegId AS RegID,
                t.regName AS PatientName,
                t.clnName AS ClinicName,
                t.tspName AS tspName,
                t.villageName AS villageName,
                t.project_Name AS ProjecName,
                
				(CASE t.regSex WHEN 1 THEN 'Male' ELSE 'Female' END) AS Sex, 
                (CASE WHEN (t.ageinday) >=365 THEN FORMAT((t.ageinday)/365,0)
WHEN (t.ageinday) <365 AND (t.ageinday) >=30 THEN FORMAT((t.ageinday)/30,0)
ELSE FORMAT((t.ageinday),0) END) Age, (CASE  WHEN t.ageinday>=365 THEN 'Year' WHEN t.ageinday<365 and t.ageinday>=30 THEN 'Month' 
ELSE 'Day' END) AS ageUnit,
                t.ipdProvidedDate AS providedDate,
				(CASE t.ipdType WHEN 1 THEN 'New' ELSE 'Old' END) AS IPDType, 
(CASE t.ipdPlace WHEN 1 THEN 'Clinic' WHEN 2 THEN 'Outreach' WHEN 3 THEN 'Volunteer' WHEN 4 THEN 'Home' WHEN 5 THEN 'Other' WHEN 6 THEN 'Secondary Care' ELSE '' END) AS ProvidedPlace, 
                (CASE t.ipdProviderPosition WHEN 1 THEN 'EmoCW' WHEN 2 THEN 'MCHW' WHEN 3 THEN 'Medic' WHEN 4 THEN 'CHW' WHEN 5 THEN 'AMW' WHEN 6 THEN 'Nurse' WHEN 7 THEN 'Doctor'  WHEN 8 THEN 'TTBA' WHEN 9 THEN 'Others' WHEN 13 THEN 'Midwife' WHEN 16 THEN 'VHW' WHEN 18 THEN 'PA'   ELSE '' END) AS ProviderPosition, 
                (CASE WHEN t.ipdBedNo=999 THEN '' WHEN t.ipdBedNo=NULL THEN '' ELSE ( t.ipdBedNo) END) as BedNumber,
				(CASE t.ipdLab WHEN 1 THEN '' WHEN 0 THEN ''  ELSE '' END) AS Lab,
				(CASE t.ipdOtherDx WHEN NULL THEN '' WHEN 'null' THEN ''  ELSE t.ipdOtherDx END) AS OtherDiagnosis, 

                t.Dx1 AS Diagnosis1,
                t.Dx2 AS Diagnosis2,
                t.Dx3 AS Diagnosis3,
				(CASE t.ipdComplaint  WHEN '' THEN '' WHEN NULL THEN ''  ELSE t.ipdComplaint END) AS Complaint,
(CASE t.ipdDx  WHEN 'null' THEN '' WHEN NULL THEN ''  ELSE t.ipdDx END) AS FinalDiagnosis, 
(CASE t.ipdAddress WHEN 'null' THEN ''  WHEN NULL THEN '' ELSE t.ipdAddress  END) AS PAddress,
t.ipdOutcomeDate AS DateOfOutcome,
(CASE t.ipdOutcome WHEN 1 THEN 'OPD' WHEN 2 THEN 'IPD' WHEN 3 THEN 'Referral' WHEN 4 THEN 'Death' WHEN 5 THEN 'Discharge'  WHEN 0 THEN '' WHEN 999 THEN '' ELSE '' END) AS Outcome,
(CASE t.ipdRefto WHEN 1 THEN 'GOV Hospital' WHEN 2 THEN 'MaeTao Cinic' WHEN 3 THEN 'NGO' WHEN 4 THEN 'Thai Hospital' WHEN 5 THEN 'Other'  WHEN 0 THEN '' WHEN 999 THEN '' ELSE '' END) AS Referral,
(CASE t.ipdReftoOther WHEN 'null' THEN ''  WHEN NULL THEN '' ELSE t.ipdReftoOther END) AS ReferraltoOther,
(CASE t.ipdRefreason WHEN 'null' THEN ''  WHEN NULL THEN '' ELSE t.ipdRefreason END) AS ReferralReason, 
(CASE t.ipdDeathreason  WHEN 'null' THEN ''  WHEN NULL THEN '' ELSE t.ipdDeathreason  END) AS Deathreason, 

                t.ipdInsert AS InsertDate,
                t.ipdUpdate AS ModifyDate,
                t.ipdClnId AS ClnId,
                t.ipdTsp AS tspID,
                t.ipdVillage AS villageCode,
                t.ipdProject AS projID,
                t.ipdOrg AS Org,
                t.id AS id
        FROM
            (SELECT 
            t3.ipdRegId AS ipdRegId,
                t3.ipdProvidedDate AS ipdProvidedDate,
                t3.ipdAge AS ipdAge,
                t3.ipdBedNo AS ipdBedNo,
                t3.ipdDonor AS ipdDonor,
                t3.ipdOrg AS ipdOrg,
                t3.ipdProject AS ipdProject,
                t3.ipdTsp AS ipdTsp,
                t3.ipdVillage AS ipdVillage,
                t3.ipdPlace AS ipdPlace,
                t3.ipdProviderPosition AS ipdProviderPosition,
                t3.ipdType AS ipdType,
                t3.ipdProviderName AS ipdProviderName,
                t3.ipdAddress AS ipdAddress,
                t3.ipdUsrLogin AS ipdUsrLogin,
                t3.ipdComplaint AS ipdComplaint,
                t3.ipdLab AS ipdLab,
                t3.ipdDx AS ipdDx,
                t3.ipdDx1 AS ipdDx1,
                t3.ipdDx2 AS ipdDx2,
                t3.ipdDx3 AS ipdDx3,
                t3.ipdOtherDx AS ipdOtherDx,
                t3.ipdOutcomeDate AS ipdOutcomeDate,
                t3.ipdOutcome AS ipdOutcome,
                t3.ipdRefto AS ipdRefto,
                t3.ipdReftoOther AS ipdReftoOther,
                t3.ipdDeathreason AS ipdDeathreason,
                t3.ipdRefreason AS ipdRefreason,
                t3.ipdAgeUnit AS ipdAgeUnit,
                t3.ipdClnId AS ipdClnId,
                t3.ipdInsert AS ipdInsert,
                t3.ipdUpdate AS ipdUpdate,
                t3.ipdStatus AS ipdStatus,
                t3.ipdSync AS ipdSync,
                t3.id AS id,
                t3.Dx1 AS Dx1,
                t3.Dx2 AS Dx2,
               
				(CASE WHEN  t3.ipdDx3=diag3.dxCode THEN  diag3.diagnosis  ELSE '' END) Dx3,   
                DATEDIFF(t3.ipdProvidedDate,reg.regDate) + (reg.regAge* reg.regAgeUnit) as ageinday,
                reg.regSex AS regSex,
                reg.regName AS regName,
                reg.regDate AS regDate,
                org.org_Name AS orgName,
                cln.cln_Name AS clnName,
                pro.project_Name AS project_Name,
                tsp.tsp_Name AS tspName,
                v.village_Name AS villageName
        FROM
            ((((((((SELECT 
            t2.ipdRegId AS ipdRegId,
                t2.ipdProvidedDate AS ipdProvidedDate,
                t2.ipdAge AS ipdAge,
                t2.ipdBedNo AS ipdBedNo,
                t2.ipdDonor AS ipdDonor,
                t2.ipdOrg AS ipdOrg,
                t2.ipdProject AS ipdProject,
                t2.ipdTsp AS ipdTsp,
                t2.ipdVillage AS ipdVillage,
                t2.ipdPlace AS ipdPlace,
                t2.ipdProviderPosition AS ipdProviderPosition,
                t2.ipdType AS ipdType,
                t2.ipdProviderName AS ipdProviderName,
                t2.ipdAddress AS ipdAddress,
                t2.ipdUsrLogin AS ipdUsrLogin,
                t2.ipdComplaint AS ipdComplaint,
                t2.ipdLab AS ipdLab,
                t2.ipdDx AS ipdDx,
                t2.ipdDx1 AS ipdDx1,
                t2.ipdDx2 AS ipdDx2,
                t2.ipdDx3 AS ipdDx3,
                t2.ipdOtherDx AS ipdOtherDx,
                t2.ipdOutcomeDate AS ipdOutcomeDate,
                t2.ipdOutcome AS ipdOutcome,
                t2.ipdRefto AS ipdRefto,
                t2.ipdReftoOther AS ipdReftoOther,
                t2.ipdDeathreason AS ipdDeathreason,
                t2.ipdRefreason AS ipdRefreason,
                t2.ipdAgeUnit AS ipdAgeUnit,
                t2.ipdClnId AS ipdClnId,
                t2.ipdInsert AS ipdInsert,
                t2.ipdUpdate AS ipdUpdate,
                t2.ipdStatus AS ipdStatus,
                t2.ipdSync AS ipdSync,
                t2.id AS id,
                t2.Dx1 AS Dx1,
               
				(CASE WHEN  t2.ipdDx2=diag2.dxCode THEN  diag2.diagnosis  ELSE '' END) Dx2
        FROM
            ((SELECT 
            t1.ipdRegId AS ipdRegId,
                t1.ipdProvidedDate AS ipdProvidedDate,
                t1.ipdAge AS ipdAge,
                t1.ipdBedNo AS ipdBedNo,
                t1.ipdDonor AS ipdDonor,
                t1.ipdOrg AS ipdOrg,
                t1.ipdProject AS ipdProject,
                t1.ipdTsp AS ipdTsp,
                t1.ipdVillage AS ipdVillage,
                t1.ipdPlace AS ipdPlace,
                t1.ipdProviderPosition AS ipdProviderPosition,
                t1.ipdType AS ipdType,
                t1.ipdProviderName AS ipdProviderName,
                t1.ipdAddress AS ipdAddress,
                t1.ipdUsrLogin AS ipdUsrLogin,
                t1.ipdComplaint AS ipdComplaint,
                t1.ipdLab AS ipdLab,
                t1.ipdDx AS ipdDx,
                t1.ipdDx1 AS ipdDx1,
                t1.ipdDx2 AS ipdDx2,
                t1.ipdDx3 AS ipdDx3,
                t1.ipdOtherDx AS ipdOtherDx,
                t1.ipdOutcomeDate AS ipdOutcomeDate,
                t1.ipdOutcome AS ipdOutcome,
                t1.ipdRefto AS ipdRefto,
                t1.ipdReftoOther AS ipdReftoOther,
                t1.ipdDeathreason AS ipdDeathreason,
                t1.ipdRefreason AS ipdRefreason,
                t1.ipdAgeUnit AS ipdAgeUnit,
                t1.ipdClnId AS ipdClnId,
                t1.ipdInsert AS ipdInsert,
                t1.ipdUpdate AS ipdUpdate,
                t1.ipdStatus AS ipdStatus,
                t1.ipdSync AS ipdSync,
                t1.id AS id,
				(CASE WHEN  t1.ipdDx1=diag1.dxCode THEN  diag1.diagnosis  ELSE '' END) Dx1
        FROM
            ((SELECT 
            a.ipdRegId AS ipdRegId,
                a.ipdProvidedDate AS ipdProvidedDate,
                a.ipdAge AS ipdAge,
                a.ipdBedNo AS ipdBedNo,
                a.ipdDonor AS ipdDonor,
                a.ipdOrg AS ipdOrg,
                a.ipdProject AS ipdProject,
                a.ipdTsp AS ipdTsp,
                a.ipdVillage AS ipdVillage,
                a.ipdPlace AS ipdPlace,
                a.ipdProviderPosition AS ipdProviderPosition,
                a.ipdType AS ipdType,
                a.ipdProviderName AS ipdProviderName,
                a.ipdAddress AS ipdAddress,
                a.ipdUsrLogin AS ipdUsrLogin,
                a.ipdComplaint AS ipdComplaint,
                a.ipdLab AS ipdLab,
                a.ipdDx AS ipdDx,
                a.ipdDx1 AS ipdDx1,
                a.ipdDx2 AS ipdDx2,
                a.ipdDx3 AS ipdDx3,
                a.ipdOtherDx AS ipdOtherDx,
                a.ipdOutcomeDate AS ipdOutcomeDate,
                a.ipdOutcome AS ipdOutcome,
                a.ipdRefto AS ipdRefto,
                a.ipdReftoOther AS ipdReftoOther,
                a.ipdDeathreason AS ipdDeathreason,
                a.ipdRefreason AS ipdRefreason,
                a.ipdAgeUnit AS ipdAgeUnit,
                a.ipdClnId AS ipdClnId,
                a.ipdInsert AS ipdInsert,
                a.ipdUpdate AS ipdUpdate,
                a.ipdStatus AS ipdStatus,
                a.ipdSync AS ipdSync,
                a.id AS id
        FROM
            (TBL_IPD a
        LEFT JOIN TBL_DIAGNOSIS diag ON (((a.ipdDx1 = diag.dxCode)
            OR (a.ipdDx2 = diag.dxCode)
            OR (a.ipdDx2 = diag.dxCode))))
        WHERE
            (((a.ipdDx1 >= 0)
                OR (a.ipdDx2 >= 0)
                OR (a.ipdDx3 >= 0)
                OR (a.ipdDx1 IS NULL)
                OR (a.ipdDx2 IS NULL)
                OR (a.ipdDx3 IS NULL))
                AND (a.ipdStatus < 3))) t1
        LEFT JOIN TBL_DIAGNOSIS diag1 ON ((t1.ipdDx1 = diag1.dxCode)))) t2
        LEFT JOIN TBL_DIAGNOSIS diag2 ON ((t2.ipdDx2 = diag2.dxCode)))) t3
        LEFT JOIN TBL_DIAGNOSIS diag3 ON ((t3.ipdDx3 = diag3.dxCode)))
        LEFT JOIN TBL_REG reg ON ((t3.ipdRegId = reg.regId)))
        LEFT JOIN TBL_VILLAGE v ON ((t3.ipdVillage = v.village_Code)))
        LEFT JOIN TBL_TOWNSHIP tsp ON ((t3.ipdTsp = tsp.tsp_Id)))
        LEFT JOIN TBL_CLINIC cln ON ((t3.ipdClnId = cln.cln_Id)))
        LEFT JOIN TBL_PROJECT pro ON ((t3.ipdProject = pro.project_id)))
        LEFT JOIN TBL_ORG org ON ((t3.ipdOrg = org.org_Id)))) t) tt
    GROUP BY tt.id
;
-- VIEW MEDOPD
CREATE OR REPLACE VIEW 'VIEW_MEDOPD' AS 
select max(orgName) orgName,max(tt.regid) AS REGID,MAX(PATIENTNAME) AS PATIENTNAME,MAX(CLNNAME) AS CLINICNAME,MAX(TSPNAME) AS TOWNSHIPNAME,max(VILLAGENAME) as VILLAGENAME,MAX(PROJECT_NAME) AS PROJECTNAME,
MAX(SEX) AS SEX,MAX(AGE) AS AGE,MAX(AGEUNIT) AS AGEUNIT,MAX(GMPROVIDEDDATE) AS PROVIDEDDATE,MAX(GMPLACE) AS PROVIDEDPLACE,MAX(GMPROVIDERPOSITION) AS PROVIDERPOSITION,
MAX(WT) AS WT,MAX(HT) AS HT,MAX(BP) AS BP,MAX(PR) AS PR,MAX(RR) AS RR, MAX(TEMP) AS TEMP,MAX(TEMPUNIT) AS TEMPUNIT,MAX(P) AS P , MAX(A) AS A,MAX(HE) AS HE,MAX(GMGTYPE) AS GMTYPE,
MAX(PREG) AS PREG,MAX(LAB) AS LAB,MAX(GMOTHERDX) AS OtherDiagnosis,MAX(DX1) AS Diagnosis1, MAX(DX2) AS Diagnosis2, MAX(DX3) AS Diagnosis3,MAX(gmComplaint) AS Complaint,MAX(GMPROCEDURE) AS 'PROCEDURE',
MAX(GMTX) AS TREATMENT,MAX(GMOUTCOME) AS OUTCOME,MAX(GMREFTO) AS REFERRAL,MAX(GMREFTOOTHER) AS REFERRALTOOTHER,MAX(GMREFREASON) AS REFERRALREASON,
MAX(GMDEATHREASON) AS DEATHREASON,
MAX(GMREMARK) AS ErrorCommentRemark,Max(GMMUAC) MUAC,Max(GMDXSTATUS) DXSTATUS,
Max(LactatingMother) LactatingMother,Max(MigrantWorker) MigrantWorker,Max(IDP)IDP,Max(DSee) DSee,Max(DHear) DHear,
Max(DWalk) DWalk,Max(DRemember) DRemember,Max(DWash) DWash,Max(DCommunication) DCommunication,Max(Disability) Disability,
DATE_FORMAT(MAX(GMINSERT) , '%Y-%m-%d %H:%i:%s' )  as InsertDate,
DATE_FORMAT(MAX(GMUPDATE), '%Y-%m-%d %H:%i:%s') as ModifyDate,
MAX(GMCLNID) AS CLNID,MAX(GMTSP) AS TSPID,
MAX(GMVILLAGE) AS VILLAGECODE,MAX(GMPROJECT) AS PROJID,MAX(GMORG) AS ORG,
round(max(BMI),2) BMI,Max(DxDIARRHOEA) DxDIARRHOEA,Max(DxPNEUMONIA) DxPNEUMONIA
from (
select t.orgName, t.gmRegid as RegId, t.regName as PatientName,t.clnName,t.tspName ,t.villageName, t.project_Name,
(CASE t.regSex WHEN 1 THEN 'Male' ELSE 'Female' END) AS Sex, 
(CASE WHEN (t.ageinday) >=365 THEN FORMAT((t.ageinday)/365,0)
WHEN (t.ageinday) <365 AND (t.ageinday) >=30 THEN FORMAT((t.ageinday)/30,0)
ELSE FORMAT((t.ageinday),0) END) Age, (CASE  WHEN t.ageinday>=365 THEN 'Year' WHEN t.ageinday<365 and t.ageinday>=30 THEN 'Month' 
ELSE 'Day' END) AS ageUnit, t.gmProvideddate,
(CASE t.gmType WHEN 1 THEN 'New' ELSE 'Old' END) AS GMType, 
(CASE t.gmPlace WHEN 1 THEN 'Clinic' WHEN 2 THEN 'Outreach' WHEN 3 THEN 'Volunteer' WHEN 4 THEN 'Home' WHEN 5 THEN 'Other' WHEN 6 THEN 'Secondary Care'  ELSE '' END) AS GMPLACE, 
(CASE t.gmProviderPosition WHEN 1 THEN 'EmoCW' WHEN 2 THEN 'MCHW' WHEN 3 THEN 'Medic' WHEN 4 THEN 'CHW' WHEN 5 THEN 'AMW' WHEN 6 THEN 'Nurse' WHEN 7 THEN 'Doctor'  WHEN 8 THEN 'TTBA' WHEN 9 THEN 'Others' WHEN 13 THEN 'Midwife' WHEN 16 THEN 'VHW' WHEN 18 THEN 'PA'    ELSE '' END) AS GMProviderPosition, 
(CASE WHEN t.gmwt=999 THEN '' WHEN t.gmwt=999.9 THEN '' WHEN t.gmWt=NULL THEN '' ELSE ( t.gmWt) END) as Wt,
(CASE t.gmHt WHEN 999 THEN '' WHEN 999.9 THEN '' WHEN NULL THEN '' ELSE (t.gmHt) END) AS Ht,
(CASE t.gmBP WHEN NULL THEN '' WHEN (999) THEN ''  ELSE (t.gmBP) END) AS BP, 
(CASE t.gmPR WHEN 999 THEN ''  WHEN 999.9 THEN '' WHEN NULL THEN ''  ELSE (t.gmPR) END) AS PR, 
(CASE t.gmRR WHEN 999 THEN ''  WHEN 999.9 THEN '' WHEN NULL THEN ''  ELSE (t.gmRR) END) AS RR, 
(CASE t.gmTemp WHEN 999 THEN ''  WHEN 999.9 THEN '' WHEN NULL THEN ''  ELSE (t.gmTemp) END) AS Temp,
(CASE t.gmTemp WHEN 999 THEN '' WHEN 999.9 THEN '' ELSE (CASE t.gmTempUnit WHEN 1 THEN 'Fahrenheit' WHEN 2 THEN 'Celsius' WHEN 999 THEN '' WHEN null THEN ''  ELSE (t.gmTempUnit) END)END) AS TempUnit,  
(CASE t.gmP WHEN 999 THEN '' WHEN 999.9 THEN '' WHEN null THEN ''  ELSE (t.gmP)  END) AS P, 
(CASE t.gmA WHEN 999 THEN '' WHEN 999.9 THEN '' WHEN null THEN ''  ELSE (t.gmA)  END) AS A,
(CASE t.gmHE WHEN 1 THEN 'Yes' WHEN 2 THEN 'No'  WHEN 0 THEN ''  WHEN 999 THEN '' WHEN 999.9 THEN '' WHEN null THEN '' ELSE (t.gmHE) END) AS HE,
(CASE t.gmGMType WHEN 1 THEN 'GM' WHEN 2 THEN 'Surgery' WHEN 3 THEN 'Medical-OPD'  ELSE '' END) AS gmGType, 
(CASE t.gmPreg WHEN 1 THEN 'Yes' WHEN 2 THEN 'No'  WHEN 0 THEN ''  WHEN 999 THEN '' WHEN null THEN '' ELSE '' END) AS Preg,
(CASE t.gmLab WHEN 1 THEN 'Yes' WHEN 0 THEN 'No'  ELSE '' END) AS Lab,
(CASE t.gmOtherDx WHEN NULL THEN '' WHEN 'null' THEN ''  ELSE t.gmOtherDx END) AS GMOTHERDX, 
t.Dx1,t.Dx2 , t.Dx3 ,(case when GMDIARRHOEA=1 then 'ORS' when GMDIARRHOEA=2 then 'ORS+Zinc' when GMDIARRHOEA=3 then 'No' else '' end ) DxDIARRHOEA,
(case when GMPNEUMONIA=1 then 'Yes' when GMDIARRHOEA=2 then 'No'  else '' end ) DxPNEUMONIA,
(CASE t.gmComplaint  WHEN '' THEN '' WHEN NULL THEN ''  ELSE t.gmComplaint END) AS gmComplaint,
(CASE t.gmProcedure  WHEN 'null' THEN '' WHEN NULL THEN ''  ELSE t.gmProcedure END) AS gmProcedure, 
(CASE t.gmTx WHEN 'null' THEN ''  WHEN NULL THEN '' ELSE t.gmTx  END) AS gmTx,
(CASE t.gmOutcome WHEN 1 THEN 'OPD' WHEN 2 THEN 'IPD' WHEN 3 THEN 'Referral' WHEN 4 THEN 'Death' WHEN 5 THEN 'Discharge'  WHEN 0 THEN '' WHEN 999 THEN '' ELSE '' END) AS gmOutcome,
(CASE t.gmRefto WHEN 1 THEN 'GOV Hospital' WHEN 2 THEN 'MaeTao Cinic' WHEN 3 THEN 'NGO' WHEN 4 THEN 'Thai Hospital' WHEN 5 THEN 'Other'  WHEN 0 THEN '' WHEN 999 THEN '' ELSE '' END) AS gmRefto,
(CASE t.gmReftoOther WHEN 'null' THEN ''  WHEN NULL THEN '' ELSE t.gmReftoOther END) AS gmReftoOther,
(CASE t.gmRefreason WHEN 'null' THEN ''  WHEN NULL THEN '' ELSE t.gmRefreason END) AS gmRefreason, 
(CASE t.gmDeathreason  WHEN 'null' THEN ''  WHEN NULL THEN '' ELSE t.gmDeathreason  END) AS gmDeathreason, 
(CASE t.gmSS  WHEN 'null' THEN ''  WHEN NULL THEN '' ELSE t.gmSS  END) AS gmSS, 
(CASE t.gmPE  WHEN 'null' THEN ''  WHEN NULL THEN '' ELSE t.gmPE  END) AS gmPE,
(CASE t.gmHepB WHEN 1 THEN '1st' WHEN 2 THEN '2nd'  WHEN 3 THEN '3rd' WHEN 0 THEN '' WHEN 999 THEN '' ELSE '' END) AS  gmHepB,
(CASE t.gmRemark WHEN 'null' THEN ''  WHEN NULL THEN '' ELSE t.gmRemark END) AS gmRemark,
t.gmINsert , t.gmUpdate, t.gmClnId , t.gmTsp , t.gmVillage , t.gmProject , t.gmOrg ,t.id ,
(CASE GMDXSTATUS WHEN 1 THEN 'GMService' WHEN 2 THEN 'IMCIService'  WHEN 999 THEN ''ELSE '' END ) GMDXSTATUS,
(CASE GMMUAC WHEN 999.9 THEN ''  ELSE (GMMUAC)  END ) GMMUAC,
(CASE GMLACMOTHER WHEN 1 THEN 'Yes' WHEN 2 THEN 'No'  WHEN 999 THEN '' ELSE '' END ) LactatingMother,
(CASE GMMIGRANT WHEN 1 THEN 'Yes' WHEN 2 THEN 'No' WHEN 999 THEN '' ELSE '' END ) MigrantWorker,
(CASE GMIDP WHEN 1 THEN 'Yes' WHEN 2 THEN 'No'  WHEN 999 THEN ''ELSE '' END ) IDP,
(CASE GMDSEE WHEN 1 THEN 'No difficulty' WHEN 2 THEN 'Some difficulties'  WHEN 3 THEN 'A lot of difficulties'  WHEN 4 THEN 'Cannot do it at all'  WHEN 9 THEN 'NA'  WHEN 999 THEN '' ELSE '' END ) DSee,
(CASE GMDHEAR WHEN 1 THEN 'No difficulty' WHEN 2 THEN 'Some difficulties'  WHEN 3 THEN 'A lot of difficulties'  WHEN 4 THEN 'Cannot do it at all'  WHEN 9 THEN 'NA'  WHEN 999 THEN '' ELSE '' END ) DHear,
(CASE GMDWALK WHEN 1 THEN 'No difficulty' WHEN 2 THEN 'Some difficulties'  WHEN 3 THEN 'A lot of difficulties'  WHEN 4 THEN 'Cannot do it at all'  WHEN 9 THEN 'NA'  WHEN 999 THEN '' ELSE '' END ) DWalk,
(CASE GMDREMBR WHEN 1 THEN 'No difficulty' WHEN 2 THEN 'Some difficulties'  WHEN 3 THEN 'A lot of difficulties'  WHEN 4 THEN 'Cannot do it at all'  WHEN 9 THEN 'NA' WHEN 999 THEN ''  ELSE '' END ) DRemember,
(CASE GMDWASH WHEN 1 THEN 'No difficulty' WHEN 2 THEN 'Some difficulties'  WHEN 3 THEN 'A lot of difficulties'  WHEN 4 THEN 'Cannot do it at all'  WHEN 9 THEN 'NA'  WHEN 999 THEN '' ELSE '' END ) DWash,
(CASE GMDCOMMU WHEN 1 THEN 'No difficulty' WHEN 2 THEN 'Some difficulties'  WHEN 3 THEN 'A lot of difficulties'  WHEN 4 THEN 'Cannot do it at all'  WHEN 9 THEN 'NA' WHEN 999 THEN '' ELSE '' END ) DCommunication,
(CASE GMDISABILITY WHEN 1 THEN 'Yes' WHEN 2 THEN 'No'  WHEN 999 THEN '' ELSE '' END ) Disability,
(case when gmwt=0 then 0
when gmwt=999.9 then 0
when gmwt is null then 0
when gmwt='' then 0
when gmht=0 then 0
when gmht=999.9 then 0
when gmht is null then 0
when gmht='' then 0
else (gmwt/(power(gmht/100,2))) end ) BMI
 from (
select t3.*, (CASE WHEN  t3.gmDx3=diag3.dxCode THEN  diag3.diagnosis  ELSE '' END) Dx3,DATEDIFF(t3.gmprovideddate,reg.regDate) + (reg.regAge* reg.regAgeUnit) as ageinday,
reg.regSex, reg.regName,reg.regDate,org.org_Name orgName,cln.cln_Name clnName,pro.project_Name,tsp.tsp_Name tspName,v.village_Name villageName from (
select t2.*, (CASE WHEN  t2.gmDx2=diag2.dxCode THEN  diag2.diagnosis  ELSE '' END) Dx2  from (
select t1.* , (CASE WHEN  t1.gmDx1=diag1.dxCode THEN  diag1.diagnosis  ELSE '' END) Dx1 from (
select a.* from TBL_MEDOPD a left join  TBL_DIAGNOSIS diag on a.gmDx1=diag.dxCode or a.gmDx2=diag.dxCode or a.gmDx3=diag.dxCode where a.gmGMType=3 AND a.gmStatus<3 ) t1
left join TBL_DIAGNOSIS diag1 on (t1.gmDx1=diag1.dxCode) ) t2
left join TBL_DIAGNOSIS diag2 on (t2.gmDx2=diag2.dxCode) ) t3
left join TBL_DIAGNOSIS diag3 on (t3.gmDx3=diag3.dxCode) 
LEFT JOIN TBL_REG reg on (t3.gmregId=reg.regId)
LEFT JOIN TBL_VILLAGE v on (t3.gmVillage=v.village_code)
LEFT JOIN TBL_TOWNSHIP tsp on (t3.gmTsp=tsp.tsp_Id)
LEFT JOIN TBL_CLINIC cln on (t3.gmclnId=cln.cln_Id)
LEFT JOIN TBL_PROJECT pro on (t3.gmProject=pro.project_id)
LEFT JOIN TBL_ORG org on (t3.gmOrg=org.org_Id)  ) t ) tt
GROUP BY tt.id,tt.regid
;
-- VIEW SURGOPD
CREATE OR REPLACE VIEW VIEW_SURGOPD AS
select max(orgName) orgName,max(tt.regid) AS REGID,MAX(PATIENTNAME) AS PATIENTNAME,MAX(CLNNAME) AS CLINICNAME,MAX(TSPNAME) AS TOWNSHIPNAME,max(VILLAGENAME) as VILLAGENAME,MAX(PROJECT_NAME) AS PROJECTNAME,
MAX(SEX) AS SEX,MAX(AGE) AS AGE,MAX(AGEUNIT) AS AGEUNIT,MAX(GMPROVIDEDDATE) AS PROVIDEDDATE,MAX(GMPLACE) AS PROVIDEDPLACE,MAX(GMPROVIDERPOSITION) AS PROVIDERPOSITION,
MAX(WT) AS WT,MAX(HT) AS HT,MAX(BP) AS BP,MAX(PR) AS PR,MAX(RR) AS RR, MAX(TEMP) AS TEMP,MAX(TEMPUNIT) AS TEMPUNIT,MAX(P) AS P , MAX(A) AS A,MAX(HE) AS HE,MAX(GMGTYPE) AS GMTYPE,
MAX(PREG) AS PREG,MAX(LAB) AS LAB,MAX(GMOTHERDX) AS OtherDiagnosis,MAX(DX1) AS Diagnosis1, MAX(DX2) AS Diagnosis2, MAX(DX3) AS Diagnosis3,MAX(gmComplaint) AS Complaint,MAX(GMPROCEDURE) AS 'PROCEDURE',
MAX(GMTX) AS TREATMENT,MAX(GMOUTCOME) AS OUTCOME,MAX(GMREFTO) AS REFERRAL,MAX(GMREFTOOTHER) AS REFERRALTOOTHER,MAX(GMREFREASON) AS REFERRALREASON,
MAX(GMDEATHREASON) AS DEATHREASON,

MAX(GMREMARK) AS ErrorCommentRemark,Max(GMMUAC) MUAC,Max(GMDXSTATUS) DXSTATUS,
Max(LactatingMother) LactatingMother,Max(MigrantWorker) MigrantWorker,Max(IDP)IDP,Max(DSee) DSee,Max(DHear) DHear,
Max(DWalk) DWalk,Max(DRemember) DRemember,Max(DWash) DWash,Max(DCommunication) DCommunication,Max(Disability) Disability,
DATE_FORMAT(MAX(GMINSERT) , '%Y-%m-%d %H:%i:%s' )  as InsertDate,
DATE_FORMAT(MAX(GMUPDATE) , '%Y-%m-%d %H:%i:%s' )  as ModifyDate,

MAX(GMCLNID) AS CLNID,MAX(GMTSP) AS TSPID,
MAX(GMVILLAGE) AS VILLAGECODE,MAX(GMPROJECT) AS PROJID,MAX(GMORG) AS ORG,
round(max(BMI),2) BMI,Max(DxDIARRHOEA) DxDIARRHOEA,Max(DxPNEUMONIA) DxPNEUMONIA
from (
select t.orgName, t.gmRegid as RegId, t.regName as PatientName,t.clnName,t.tspName ,t.villageName, t.project_Name,
(CASE t.regSex WHEN 1 THEN 'Male' ELSE 'Female' END) AS Sex, 
(CASE WHEN (t.ageinday) >=365 THEN FORMAT((t.ageinday)/365,0)
WHEN (t.ageinday) <365 AND (t.ageinday) >=30 THEN FORMAT((t.ageinday)/30,0)
ELSE FORMAT((t.ageinday),0) END) Age, (CASE  WHEN t.ageinday>=365 THEN 'Year' WHEN t.ageinday<365 and t.ageinday>=30 THEN 'Month' 
ELSE 'Day' END) AS ageUnit, t.gmProvideddate,
(CASE t.gmType WHEN 1 THEN 'New' ELSE 'Old' END) AS GMType, 
(CASE t.gmPlace WHEN 1 THEN 'Clinic' WHEN 2 THEN 'Outreach' WHEN 3 THEN 'Volunteer' WHEN 4 THEN 'Home' WHEN 5 THEN 'Other' WHEN 6 THEN 'Secondary Care' ELSE '' END) AS GMPLACE, 
(CASE t.gmProviderPosition WHEN 1 THEN 'EmoCW' WHEN 2 THEN 'MCHW' WHEN 3 THEN 'Medic' WHEN 4 THEN 'CHW' WHEN 5 THEN 'AMW' WHEN 6 THEN 'Nurse' WHEN 7 THEN 'Doctor'  WHEN 8 THEN 'TTBA' WHEN 9 THEN 'Others' WHEN 13 THEN 'Midwife' WHEN 16 THEN 'VHW' WHEN 18 THEN 'PA'    ELSE '' END) AS GMProviderPosition, 
(CASE WHEN t.gmwt=999 THEN '' WHEN t.gmwt=999.9 THEN '' WHEN t.gmWt=NULL THEN '' ELSE ( t.gmWt) END) as Wt,
(CASE t.gmHt WHEN 999 THEN '' WHEN 999.9 THEN '' WHEN NULL THEN '' ELSE (t.gmHt) END) AS Ht,
(CASE t.gmBP WHEN NULL THEN '' WHEN (999) THEN ''  ELSE (t.gmBP) END) AS BP, 
(CASE t.gmPR WHEN 999 THEN ''  WHEN 999.9 THEN '' WHEN NULL THEN ''  ELSE (t.gmPR) END) AS PR, 
(CASE t.gmRR WHEN 999 THEN ''  WHEN 999.9 THEN '' WHEN NULL THEN ''  ELSE (t.gmRR) END) AS RR, 
(CASE t.gmTemp WHEN 999 THEN ''  WHEN 999.9 THEN '' WHEN NULL THEN ''  ELSE (t.gmTemp) END) AS Temp,
(CASE t.gmTemp WHEN 999 THEN '' WHEN 999.9 THEN '' ELSE (CASE t.gmTempUnit WHEN 1 THEN 'Fahrenheit' WHEN 2 THEN 'Celsius' WHEN 999 THEN '' WHEN null THEN ''  ELSE (t.gmTempUnit) END)END) AS TempUnit,  
(CASE t.gmP WHEN 999 THEN '' WHEN 999.9 THEN '' WHEN null THEN ''  ELSE (t.gmP)  END) AS P, 
(CASE t.gmA WHEN 999 THEN '' WHEN 999.9 THEN '' WHEN null THEN ''  ELSE (t.gmA)  END) AS A,
(CASE t.gmHE WHEN 1 THEN 'Yes' WHEN 2 THEN 'No'  WHEN 0 THEN ''  WHEN 999 THEN '' WHEN 999.9 THEN '' WHEN null THEN '' ELSE (t.gmHE) END) AS HE,
(CASE t.gmGMType WHEN 1 THEN 'GM' WHEN 2 THEN 'Surgery' WHEN 3 THEN 'Medical-OPD'  ELSE '' END) AS gmGType, 
(CASE t.gmPreg WHEN 1 THEN 'Yes' WHEN 2 THEN 'No'  WHEN 0 THEN ''  WHEN 999 THEN '' WHEN null THEN '' ELSE '' END) AS Preg,
(CASE t.gmLab WHEN 1 THEN 'Yes' WHEN 0 THEN 'No'  ELSE '' END) AS Lab,
(CASE t.gmOtherDx WHEN NULL THEN '' WHEN 'null' THEN ''  ELSE t.gmOtherDx END) AS GMOTHERDX, 
t.Dx1,t.Dx2 , t.Dx3 ,(case when GMDIARRHOEA=1 then 'ORS' when GMDIARRHOEA=2 then 'ORS+Zinc' when GMDIARRHOEA=3 then 'No' else '' end ) DxDIARRHOEA,
(case when GMPNEUMONIA=1 then 'Yes' when GMDIARRHOEA=2 then 'No'  else '' end ) DxPNEUMONIA,
(CASE t.gmComplaint  WHEN '' THEN '' WHEN NULL THEN ''  ELSE t.gmComplaint END) AS gmComplaint,
(CASE t.gmProcedure  WHEN 'null' THEN '' WHEN NULL THEN ''  ELSE t.gmProcedure END) AS gmProcedure, 
(CASE t.gmTx WHEN 'null' THEN ''  WHEN NULL THEN '' ELSE t.gmTx  END) AS gmTx,
(CASE t.gmOutcome WHEN 1 THEN 'OPD' WHEN 2 THEN 'IPD' WHEN 3 THEN 'Referral' WHEN 4 THEN 'Death' WHEN 5 THEN 'Discharge'  WHEN 0 THEN '' WHEN 999 THEN '' ELSE '' END) AS gmOutcome,
(CASE t.gmRefto WHEN 1 THEN 'GOV Hospital' WHEN 2 THEN 'MaeTao Cinic' WHEN 3 THEN 'NGO' WHEN 4 THEN 'Thai Hospital' WHEN 5 THEN 'Other'  WHEN 0 THEN '' WHEN 999 THEN '' ELSE '' END) AS gmRefto,
(CASE t.gmReftoOther WHEN 'null' THEN ''  WHEN NULL THEN '' ELSE t.gmReftoOther END) AS gmReftoOther,
(CASE t.gmRefreason WHEN 'null' THEN ''  WHEN NULL THEN '' ELSE t.gmRefreason END) AS gmRefreason, 
(CASE t.gmDeathreason  WHEN 'null' THEN ''  WHEN NULL THEN '' ELSE t.gmDeathreason  END) AS gmDeathreason, 
(CASE t.gmSS  WHEN 'null' THEN ''  WHEN NULL THEN '' ELSE t.gmSS  END) AS gmSS, 
(CASE t.gmPE  WHEN 'null' THEN ''  WHEN NULL THEN '' ELSE t.gmPE  END) AS gmPE,
(CASE t.gmHepB WHEN 1 THEN '1st' WHEN 2 THEN '2nd'  WHEN 3 THEN '3rd' WHEN 0 THEN '' WHEN 999 THEN '' ELSE '' END) AS  gmHepB,
(CASE t.gmRemark WHEN 'null' THEN ''  WHEN NULL THEN '' ELSE t.gmRemark END) AS gmRemark,
t.gmINsert , t.gmUpdate, t.gmClnId , t.gmTsp , t.gmVillage , t.gmProject , t.gmOrg ,t.id ,
(CASE GMDXSTATUS WHEN 1 THEN 'GMService' WHEN 2 THEN 'IMCIService'  WHEN 999 THEN ''ELSE '' END ) GMDXSTATUS,
(CASE GMMUAC WHEN 999.9 THEN ''  ELSE (GMMUAC)  END ) GMMUAC,
(CASE GMLACMOTHER WHEN 1 THEN 'Yes' WHEN 2 THEN 'No'  WHEN 999 THEN '' ELSE '' END ) LactatingMother,
(CASE GMMIGRANT WHEN 1 THEN 'Yes' WHEN 2 THEN 'No' WHEN 999 THEN '' ELSE '' END ) MigrantWorker,
(CASE GMIDP WHEN 1 THEN 'Yes' WHEN 2 THEN 'No'  WHEN 999 THEN ''ELSE '' END ) IDP,
(CASE GMDSEE WHEN 1 THEN 'No difficulty' WHEN 2 THEN 'Some difficulties'  WHEN 3 THEN 'A lot of difficulties'  WHEN 4 THEN 'Cannot do it at all'  WHEN 9 THEN 'NA'  WHEN 999 THEN '' ELSE '' END ) DSee,
(CASE GMDHEAR WHEN 1 THEN 'No difficulty' WHEN 2 THEN 'Some difficulties'  WHEN 3 THEN 'A lot of difficulties'  WHEN 4 THEN 'Cannot do it at all'  WHEN 9 THEN 'NA'  WHEN 999 THEN '' ELSE '' END ) DHear,
(CASE GMDWALK WHEN 1 THEN 'No difficulty' WHEN 2 THEN 'Some difficulties'  WHEN 3 THEN 'A lot of difficulties'  WHEN 4 THEN 'Cannot do it at all'  WHEN 9 THEN 'NA'  WHEN 999 THEN '' ELSE '' END ) DWalk,
(CASE GMDREMBR WHEN 1 THEN 'No difficulty' WHEN 2 THEN 'Some difficulties'  WHEN 3 THEN 'A lot of difficulties'  WHEN 4 THEN 'Cannot do it at all'  WHEN 9 THEN 'NA' WHEN 999 THEN ''  ELSE '' END ) DRemember,
(CASE GMDWASH WHEN 1 THEN 'No difficulty' WHEN 2 THEN 'Some difficulties'  WHEN 3 THEN 'A lot of difficulties'  WHEN 4 THEN 'Cannot do it at all'  WHEN 9 THEN 'NA'  WHEN 999 THEN '' ELSE '' END ) DWash,
(CASE GMDCOMMU WHEN 1 THEN 'No difficulty' WHEN 2 THEN 'Some difficulties'  WHEN 3 THEN 'A lot of difficulties'  WHEN 4 THEN 'Cannot do it at all'  WHEN 9 THEN 'NA' WHEN 999 THEN '' ELSE '' END ) DCommunication,
(CASE GMDISABILITY WHEN 1 THEN 'Yes' WHEN 2 THEN 'No'  WHEN 999 THEN '' ELSE '' END ) Disability,

(case when gmwt=0 then 0
when gmwt=999.9 then 0
when gmwt is null then 0
when gmwt='' then 0
when gmht=0 then 0
when gmht=999.9 then 0
when gmht is null then 0
when gmht='' then 0
else (gmwt/(power(gmht/100,2))) end ) BMI
 from (
select t3.*, (CASE WHEN  t3.gmDx3=diag3.dxCode THEN  diag3.diagnosis  ELSE '' END) Dx3,DATEDIFF(t3.gmprovideddate,reg.regDate) + (reg.regAge* reg.regAgeUnit) as ageinday,
reg.regSex, reg.regName,reg.regDate,org.org_Name orgName,cln.cln_Name clnName,pro.project_Name,tsp.tsp_Name tspName,v.village_Name villageName from (
select t2.*, (CASE WHEN  t2.gmDx2=diag2.dxCode THEN  diag2.diagnosis  ELSE '' END) Dx2  from (
select t1.* , (CASE WHEN  t1.gmDx1=diag1.dxCode THEN  diag1.diagnosis  ELSE '' END) Dx1 from (
select a.* from TBL_SURGOPD a left join  TBL_DIAGNOSIS diag on a.gmDx1=diag.dxCode or a.gmDx2=diag.dxCode or a.gmDx3=diag.dxCode where a.gmGMType=2 AND a.gmStatus<3 ) t1
left join TBL_DIAGNOSIS diag1 on (t1.gmDx1=diag1.dxCode) ) t2
left join TBL_DIAGNOSIS diag2 on (t2.gmDx2=diag2.dxCode) ) t3
left join TBL_DIAGNOSIS diag3 on (t3.gmDx3=diag3.dxCode) 
LEFT JOIN TBL_REG reg on (t3.gmregId=reg.regId)
LEFT JOIN TBL_VILLAGE v on (t3.gmVillage=v.village_code)
LEFT JOIN TBL_TOWNSHIP tsp on (t3.gmTsp=tsp.tsp_Id)
LEFT JOIN TBL_CLINIC cln on (t3.gmclnId=cln.cln_Id)
LEFT JOIN TBL_PROJECT pro on (t3.gmProject=pro.project_id)
LEFT JOIN TBL_ORG org on (t3.gmOrg=org.org_Id)  ) t ) tt
GROUP BY tt.id,tt.regid
;

-- 
WITH ANC_CTE AS (
    SELECT 
        ANREGID,
        ANPROVIDEDDATE,
        ANG,
        ANGP,
        ANPROVIDERPOSITION,
        
        -- Increment ANVISIT within each ANREGID and ANG
        ROW_NUMBER() OVER (PARTITION BY ANREGID, ANG ORDER BY ANPROVIDEDDATE) AS ANVISIT,

        -- Increment ANVISITSKILL if ANPROVIDERPOSITION is <= 6, otherwise set to 0
        CASE 
            WHEN ANPROVIDERPOSITION <= 6 
            THEN ROW_NUMBER() OVER (PARTITION BY ANREGID, ANG ORDER BY ANPROVIDEDDATE) 
            ELSE 0 
        END AS ANVISITSKILL,

        -- Increment ANVISITTIMINGSKILL count when ANPROVIDERPOSITION <= 6
        SUM(CASE WHEN ANPROVIDERPOSITION <= 6 THEN 1 ELSE 0 END) OVER 
            (PARTITION BY ANREGID, ANG ORDER BY ANPROVIDEDDATE) AS ANVISITTIMINGSKILL,

        -- Calculate ANVISITTIMING based on ANGP using custom timing logic
        CASE 
            WHEN ANGP < 15 THEN 1
            WHEN ANGP < 29 THEN 2
            WHEN ANGP < 35 THEN 3
            ELSE 4
        END AS ANVISITTIMING

    FROM 
        TBL_ANC
)
SELECT * 
FROM ANC_CTE
-- WHERE ANG IN (1,2)
ORDER BY ANREGID,ANG, ANPROVIDEDDATE,  ANGP, ANPROVIDERPOSITION DESC;


-- 
-- INFOMXDB.VIEW_REGSERVICE1 source
CREATE OR REPLACE VIEW `VIEW_REGSERVICE1` AS
SELECT
	org.org_Name ORGNAME,
	b.regid,
	reg.regName AS PatientName,
	reg.regDate,
	b.provideddate,
	tsp.tsp_Name TSPNAME,
	v.village_Name VILLAGENAME,
	(
		CASE
			WHEN reg.regSex = 1 THEN 'Male'
			ELSE 'Female '
		END
	) AS Sex,
    (CASE WHEN (DATEDIFF(current_date,reg.regDate) + (reg.regAge * regAgeUnit)) >=365 THEN FORMAT((DATEDIFF(current_date,reg.regDate) + (reg.regAge * regAgeUnit))/365,0)
WHEN (DATEDIFF(current_date,reg.regDate) + (reg.regAge * regAgeUnit)) <365 AND (DATEDIFF(current_date,reg.regDate) + (reg.regAge * regAgeUnit)) >=30 THEN FORMAT((DATEDIFF(current_date,reg.regDate) + (reg.regAge * regAgeUnit))/30,0)
ELSE FORMAT(DATEDIFF(current_date,reg.regDate) + (reg.regAge * regAgeUnit),0)
END) Age,
	-- (
	-- 	CASE
	-- 		WHEN ((b.provideddate - reg.regDate) + (reg.regAge * regAgeUnit)) >= 365 THEN FORMAT(((b.provideddate - reg.regDate) + (reg.regAge * regAgeUnit)) / 365, 0)
	-- 		WHEN ((b.provideddate - reg.regDate) + (reg.regAge * regAgeUnit)) < 365
	-- 		AND ((b.provideddate - reg.regDate) + (reg.regAge * regAgeUnit)) >= 30 THEN FORMAT(((b.provideddate - reg.regDate) + (reg.regAge * regAgeUnit)) / 30, 0)
	-- 		ELSE FORMAT((b.provideddate - reg.regDate) + (reg.regAge * regAgeUnit), 0)
	-- 	END
	-- ) Age,
	(
		CASE
			WHEN ((b.provideddate - reg.regDate) + (reg.regAge * regAgeUnit)) >= 365 THEN 'Year'
			WHEN ((b.provideddate - reg.regDate) + (reg.regAge * regAgeUnit)) < 365
			AND ((b.provideddate - reg.regDate) + (reg.regAge * regAgeUnit)) >= 30 THEN 'Month'
			ELSE 'Day'
		END
	) AgeUnit,
	(
		CASE reg.regPlace
			WHEN 1 THEN 'Clinic'
			WHEN 2 THEN 'Outreach'
			WHEN 3 THEN 'Volunteer'
			ELSE ''
		END
	) Place,
	(
		CASE
			WHEN reg.regJob IS NULL THEN ''
			ELSE reg.regJob
		END
	) Job,
	(
		CASE reg.regEdu
			WHEN 1 THEN 'illitreate'
			WHEN 2 THEN 'Primary'
			WHEN 3 THEN 'Middle'
			WHEN 4 THEN 'High School'
			WHEN 5 THEN 'Graduated'
			WHEN 6 THEN 'Post Graduated'
			WHEN 0 THEN ''
			WHEN 999 THEN ''
			WHEN NULL THEN ''
			ELSE ''
		END
	) Education,
	(
		CASE reg.regType
			WHEN 1 THEN 'New'
			WHEN 2 THEN 'Old'
			ELSE ''
		END
	) Type,
	(
		CASE reg.regMarital
			WHEN 1 THEN 'Single'
			WHEN 2 THEN 'Married'
			WHEN 3 THEN 'Separated'
			WHEN 4 THEN 'Divoced'
			WHEN 5 THEN 'Widow/Widower'
			WHEN 6 THEN 'Other'
			WHEN 0 THEN ''
			WHEN 999 THEN ''
			WHEN NULL THEN ''
			ELSE ''
		END
	) MaritalStatus,
	(
		CASE
			WHEN reg.regSpouse IS NULL THEN ''
			ELSE reg.regSpouse
		END
	) SpouseName,
	(
		CASE
			WHEN reg.regFather IS NULL THEN ''
			ELSE reg.regFather
		END
	) FatherName,
	(
		CASE
			WHEN reg.regMother IS NULL THEN ''
			ELSE reg.regMother
		END
	) MotherName,
	(
		CASE
			WHEN reg.regAddress IS NULL THEN ''
			ELSE reg.regAddress
		END
	) Address,
	(
		CASE
			WHEN reg.regPh IS NULL THEN ''
			ELSE reg.regPh
		END
	) Phone,
	(
		CASE
			WHEN reg.regEthnic IS NULL THEN ''
			ELSE reg.regEthnic
		END
	) Ethnic,
	(
		CASE
			WHEN reg.regReffrom IS NULL THEN ''
			ELSE reg.regReffrom
		END
	) Referfrom,
	(
		CASE
			WHEN reg.regRemark IS NULL THEN ''
			ELSE reg.regRemark
		END
	) Remark,
	reg.REGETHNICO EthnicOther,
	(
		CASE reg.REGMIGRANT
			WHEN 1 THEN 'Yes'
			WHEN 2 THEN 'No'
			WHEN NULL THEN ''
			ELSE ''
		END
	) MIGRANT,
	(
		CASE reg.REGIDP
			WHEN 1 THEN 'Yes'
			WHEN 2 THEN 'No'
			WHEN NULL THEN ''
			ELSE ''
		END
	) IDP,
	(
		CASE reg.REGDSEE
			WHEN 1 THEN 'No difficulty'
			WHEN 2 THEN 'Some difficulties'
			WHEN 3 THEN 'A lot of difficulties'
			WHEN 4 THEN 'Cannot do it at all'
			WHEN 9 THEN 'NA'
			WHEN 999 THEN 'NA'
			WHEN NULL THEN ''
			ELSE ''
		END
	) SEE,
	(
		CASE reg.REGDHEAR
			WHEN 1 THEN 'No difficulty'
			WHEN 2 THEN 'Some difficulties'
			WHEN 3 THEN 'A lot of difficulties'
			WHEN 4 THEN 'Cannot do it at all'
			WHEN 9 THEN 'NA'
			WHEN 999 THEN 'NA'
			WHEN NULL THEN ''
			ELSE ''
		END
	) HEAR,
	(
		CASE reg.REGDWALK
			WHEN 1 THEN 'No difficulty'
			WHEN 2 THEN 'Some difficulties'
			WHEN 3 THEN 'A lot of difficulties'
			WHEN 4 THEN 'Cannot do it at all'
			WHEN 9 THEN 'NA'
			WHEN 999 THEN 'NA'
			WHEN NULL THEN ''
			ELSE ''
		END
	) WALK,
	(
		CASE reg.REGDREMBR
			WHEN 1 THEN 'No difficulty'
			WHEN 2 THEN 'Some difficulties'
			WHEN 3 THEN 'A lot of difficulties'
			WHEN 4 THEN 'Cannot do it at all'
			WHEN 9 THEN 'NA'
			WHEN 999 THEN 'NA'
			WHEN NULL THEN ''
			ELSE ''
		END
	) REMEMBER,
	(
		CASE reg.REGDWASH
			WHEN 1 THEN 'No difficulty'
			WHEN 2 THEN 'Some difficulties'
			WHEN 3 THEN 'A lot of difficulties'
			WHEN 4 THEN 'Cannot do it at all'
			WHEN 9 THEN 'NA'
			WHEN 999 THEN 'NA'
			WHEN NULL THEN ''
			ELSE ''
		END
	) WASH,
	(
		CASE reg.REGDCOMMU
			WHEN 1 THEN 'No difficulty'
			WHEN 2 THEN 'Some difficulties'
			WHEN 3 THEN 'A lot of difficulties'
			WHEN 4 THEN 'Cannot do it at all'
			WHEN 9 THEN 'NA'
			WHEN 999 THEN 'NA'
			WHEN NULL THEN ''
			ELSE ''
		END
	) COMMUNICATE,
	(
		CASE reg.REGDISABILITY
			WHEN 1 THEN 'Yes'
			WHEN 2 THEN 'No'
			WHEN NULL THEN ''
			ELSE ''
		END
	) DISABILITY,
	reg.regInsert AS InsertDate,
	reg.regUpdate AS ModifyDate,
	b.org,
	b.tspId,
	b.clnid,
	b.villagecode,
	(
		CASE reg.regOrg
			WHEN 'CPI-01' THEN 'BTSDN'
			WHEN 'CPI-02' THEN 'KcBC'
			WHEN 'CPI-03' THEN 'KrBC'
			WHEN 'CPPI-04' THEN 'KnMHC'
			WHEN 'CPI-05' THEN 'KDHW'
			WHEN 'CPI-06' THEN 'BMA'
			WHEN 'CPI-07' THEN 'BPHWT'
			WHEN 'CPI-08' THEN 'MNHC'
			WHEN 'CPI-09' THEN 'ALF'
			WHEN 'CPI-10' THEN 'HSN'
			WHEN 'CPI-11' THEN 'YMCA'
			WHEN 'CPI-12' THEN 'CHDN'
			WHEN 'CPI-13' THEN 'MAM'
			WHEN 'CPI-14' THEN 'ENDO'
			WHEN 'CPI-15' THEN 'YSDA'
			WHEN 'CPI-16' THEN 'TNTH'
			WHEN 'CPI-17' THEN 'SSDF'
			WHEN 'CPI-18' THEN 'LTLHC'
			WHEN 'CPI-19' THEN 'THC'
			WHEN 'CPI-63' THEN 'SBPHWT'
			WHEN 'CPI-86' THEN 'NK'
			WHEN 'CPI-99' THEN 'CPI'
			ELSE ''
		END
	) AS regOrg,
	b.project projid,
    reg.REGUSRLOGIN as username
FROM
	(
		-- SELECT DISTINCT(REGID) regid,MAX(provideddate) as provideddate,MAX(ORG) as org,MAX(PROJECT) as project,MAX(DONOR) as donor,MAX(TSPID) as tspid,MAX(CLNID) as clnid,MAX(VILLAGECODE) as villagecode,MAX(PLACE) as place,MAX(SERV) as serv
		SELECT
			REGID,
			provideddate,
			org,
			project,
			DONOR,
			TSPID,
			CLNID,
			VILLAGECODE,
			PLACE,
			SERV
		FROM
			(
				SELECT
					gmRegId AS regid,
					gmProvidedDate AS provideddate,
					gmOrg AS org,
					gmProject AS project,
					gmDonor AS donor,
					gmTsp AS tspid,
					gmClnId AS clnid,
					gmVillage AS villagecode,
					gmPlace AS place,
					'gm' AS serv
				FROM
					TBL_GM
				WHERE
					gmStatus < 3
				UNION ALL
				SELECT
					fpRegId AS regid,
					fpProvidedDate AS provideddate,
					fpOrg AS org,
					fpProject AS project,
					fpDonor AS donor,
					fpTsp AS tspid,
					fpClnId AS clnid,
					fpVillage AS villagecode,
					fpPlace AS place,
					'fp' AS serv
				FROM
					TBL_FP
				WHERE
					fpStatus < 3
				UNION ALL
				SELECT
					rhRegId AS regid,
					rhProvidedDate AS provideddate,
					rhOrg AS org,
					rhProject AS project,
					rhDonor AS donor,
					rhTsp AS tspid,
					rhClnId AS clnid,
					rhVillage AS villagecode,
					rhPlace AS place,
					'rh' AS serv
				FROM
					TBL_RH
				WHERE
					rhStatus < 3
				UNION ALL
				SELECT
					anRegId AS regid,
					anProvidedDate AS provideddate,
					anOrg AS org,
					anProject AS project,
					anDonor AS donor,
					anTsp AS tspid,
					anClnId AS clnid,
					anVillage AS villagecode,
					anPlace AS place,
					'an' AS serv
				FROM
					TBL_ANC
				WHERE
					anStatus < 3
				UNION ALL
				SELECT
					pnRegId AS regid,
					pnProvidedDate AS provideddate,
					pnOrg AS org,
					pnProject AS project,
					pnDonor AS donor,
					pnTsp AS tspid,
					pnClnId AS clnid,
					pnVillage AS villagecode,
					pnPlace AS place,
					'pn' AS serv
				FROM
					TBL_PNC
				WHERE
					pnStatus < 3
				UNION ALL
				SELECT
					deliRegId AS regid,
					deliProvidedDate AS provideddate,
					deliOrg AS org,
					deliProject AS project,
					deliDonor AS donor,
					deliTsp AS tspid,
					deliClnId AS clnid,
					deliVillage AS villagecode,
					deliPlace AS place,
					'deli' AS serv
				FROM
					TBL_DELIVERY
				WHERE
					deliStatus < 3
				UNION ALL
				SELECT
					c1RegId AS regid,
					c1ProvidedDate AS provideddate,
					c1Org AS org,
					c1Project AS project,
					c1Donor AS donor,
					c1Tsp AS tspid,
					c1ClnId AS clnid,
					c1Village AS villagecode,
					c1Place AS place,
					'c1' AS serv
				FROM
					TBL_IMCI1
				WHERE
					c1Status < 3
				UNION ALL
				SELECT
					c2RegId AS regid,
					c2ProvidedDate AS provideddate,
					c2Org AS org,
					c2Project AS project,
					c2Donor AS donor,
					c2Tsp AS tspid,
					c2ClnId AS clnid,
					c2Village AS villagecode,
					c2Place AS place,
					'c2' AS serv
				FROM
					TBL_IMCI2
				WHERE
					c2Status < 3
				UNION ALL
				SELECT
					IPDRegId AS regid,
					IPDProvidedDate AS provideddate,
					IPDOrg AS org,
					IPDproject AS projID,
					IPDDonor AS donor,
					IPDTsp AS tspId,
					IPDClnId AS clnid,
					IPDVillage AS village,
					IPDPlace AS place,
					'ipd' AS serv
				FROM
					TBL_IPD
				WHERE
					ipdStatus < 3
					AND ipdLab = 1
			) a
			-- group by regid
	) b
	JOIN TBL_REG reg ON b.regid = reg.regid
	JOIN TBL_VILLAGE v ON b.villageCode = v.village_Code
	JOIN TBL_TOWNSHIP tsp ON b.tspid = tsp.tsp_id
	JOIN TBL_ORG org ON b.org = org.org_id
WHERE
	reg.REGSTATUS < 3;


-- ANC COUNT 

WITH ANC_CTE AS (
    SELECT 
        ANREGID,
        ANPROVIDEDDATE,
        ANG,
        ANGP,
        ANPROVIDERPOSITION,
        
        -- Increment ANVISIT within each ANREGID and ANG
        ROW_NUMBER() OVER (PARTITION BY ANREGID, ANG ORDER BY ANPROVIDEDDATE) AS ANVISIT,

        -- Increment ANVISITSKILL if ANPROVIDERPOSITION is <= 6, otherwise set to 0
        CASE 
            WHEN ANPROVIDERPOSITION <= 6 
            THEN ROW_NUMBER() OVER (PARTITION BY ANREGID, ANG ORDER BY ANPROVIDEDDATE) 
            ELSE 0 
        END AS ANVISITSKILL,

        -- Increment ANVISITTIMINGSKILL count when ANPROVIDERPOSITION <= 6
        SUM(CASE WHEN ANPROVIDERPOSITION <= 6 THEN 1 ELSE 0 END) OVER 
            (PARTITION BY ANREGID, ANG ORDER BY ANPROVIDEDDATE) AS ANVISITTIMINGSKILL,

        -- Calculate ANVISITTIMING based on ANGP using custom timing logic
        CASE 
            WHEN ANGP < 15 THEN 1
            WHEN ANGP < 29 THEN 2
            WHEN ANGP < 35 THEN 3
            ELSE 4
        END AS ANVISITTIMING

    FROM 
        TBL_ANC
)
SELECT * 
FROM ANC_CTE
--WHERE ANREGID = 'A25100997'
ORDER BY ANREGID, ANPROVIDEDDATE, ANG, ANGP, ANPROVIDERPOSITION DESC;

CREATE OR REPLACE VIEW `VIEW_REGNEW` (`ORGNAME`, `REGID`, `PATIENTNAME`, `REGDATE`, `PROVIDEDDATE`, `TSPNAME`, `VILLAGENAME`, `SEX`, `AGE`, `AGEUNIT`, `PLACE`, `JOB`, `REGEDU`, `REGTYPE`, `REGMARITAL`, `REGSPOUSE`, `REGFATHER`, `REGMOTHER`, `REGADDRESS`, `REGPH`, `REGETHNIC`, `REGREFFROM`, `REGREMARK`, `ETHNICOTHER`, `MIGRANT`, `IDP`, `SEE`, `HEAR`, `WALK`, `REMEMBER`, `WASH`, `COMMUNICATE`, `DISABILITY`, `REGINSERT`, `REGUPDATE`, `ORG`, `TSPID`, `CLNID`, `VILLAGECODE`, `REGORG`, `PROJID`) AS 
  select VIEW_REG.`ORGNAME`,VIEW_REG.`REGID`,VIEW_REG.`PATIENTNAME`,VIEW_REG.`REGDATE`,VIEW_REG.`PROVIDEDDATE`,VIEW_REG.`TSPNAME`,VIEW_REG.`VILLAGENAME`,VIEW_REG.`SEX`,VIEW_REG.`AGE`,VIEW_REG.`AGEUNIT`,VIEW_REG.`PLACE`,VIEW_REG.`JOB`,VIEW_REG.`REGEDU`,VIEW_REG.`REGTYPE`,VIEW_REG.`REGMARITAL`,VIEW_REG.`REGSPOUSE`,VIEW_REG.`REGFATHER`,VIEW_REG.`REGMOTHER`,VIEW_REG.`REGADDRESS`,VIEW_REG.`REGPH`,VIEW_REG.`REGETHNIC`,VIEW_REG.`REGREFFROM`,VIEW_REG.`REGREMARK`,VIEW_REG.`ETHNICOTHER`,VIEW_REG.`MIGRANT`,VIEW_REG.`IDP`,VIEW_REG.`SEE`,VIEW_REG.`HEAR`,VIEW_REG.`WALK`,VIEW_REG.`REMEMBER`,VIEW_REG.`WASH`,VIEW_REG.`COMMUNICATE`,VIEW_REG.`DISABILITY`,VIEW_REG.`REGINSERT`,VIEW_REG.`REGUPDATE`,VIEW_REG.`ORG`,VIEW_REG.`TSPID`,VIEW_REG.`CLNID`,VIEW_REG.`VILLAGECODE`,VIEW_REG.`REGORG`,VIEW_REG.`JOB` projId from
VIEW_REG
;






---- VIEW LAB
CREATE OR REPLACE VIEW  `VIEW_LAB` (`ORGNAME`, `REGID`, `PATIENTNAME`, `CLINICNAME`, `TOWNSHIPNAME`, `VILLAGENAME`, `SEX`, `AGE`, `AGEUNIT`, `PROVIDEDDATE`, `PROVIDEDPLACE`, `RDT`, `MICROSCOPIC`, `HB`, `BG`, `RH`, `UCG`, `URINESUGAR`, `URINEPROTEIN`, `GONORRHOEA`, `TRICHOMONUS`, `CANDIDA`, `REAGINTEST`, `TPHA`, `VDRL`, `HIV`, `HBV`, `HCV`, `SERVICESOURCE`, `OTHERREMARK`, `RBS`, `INSERTDATE`, `MODIFYDATE`, `LABTEST`, `ORG`, `CLNID`, `TSPID`, `PROJID`) AS 
select
  tt.orgName,
  tt.RegId,
  tt.regName as PatientName,
  tt.clnName as ClinicName,
  tt.tspName as TownshipName,
  tt.villageName,
  tt.Sex,
(CASE WHEN (tt.ageinday) >=365 THEN FORMAT((tt.ageinday)/365,0)
WHEN (tt.ageinday) <365 AND (tt.ageinday) >=30 THEN FORMAT((tt.ageinday)/30,0) ELSE FORMAT((tt.ageinday),0) END) Age,
  (
    CASE
      WHEN tt.ageinday >= 365 THEN 'Year'
      WHEN tt.ageinday < 365
      and tt.ageinday >= 30 THEN 'Month'
      ELSE 'Day'
    END
  ) AS AgeUnit,
  tt.ProvidedDate,
  tt.ProvidedPlace,
  tt.labRDT as RDT,
  tt.labMicroscopic as Microscopic,
  tt.labHb as Hb,
  tt.labBG as BG,
  tt.labRh as Rh,
  tt.labUCG as UCG,
  tt.labUSugar as UrineSugar,
  tt.labUProtein as UrineProtein,
  tt.labGono as Gonorrhoea,
  tt.labTricho as Trichomonus,
  tt.labCandida as Candida,
  tt.labRPR as ReaginTest,
  tt.labTPHA as TPHA,
  tt.labVDRL as VDRL,
  tt.labHIV as HIV,
  tt.labHBV as HBV,
  tt.labHCV as HCV,
  tt.labSSource as ServiceSource,
  tt.labOther as OtherRemark,
  tt.labRBS as RBS,
  tt.labInsert as InsertDate,
  tt.labUpdate as ModifyDate,
  tt.labTest as LabTest,
  tt.org,
  tt.clnId,
  tt.tspId,
  tt.projId
from
  (
    select
      org.org_Name orgName,
      c.regid,
      c.regName,
      cln.cln_Name clnName,
      tsp.tsp_Name tspName,
      v.village_Name villageName,
      (
        CASE c.regSex
          WHEN 1 THEN 'Male'
          ELSE 'Female'
        END
      ) AS Sex,
      c.regAge,
      c.regAgeUnit,
      c.regDate,
      DATEDIFF(t1.provideddate,c.regDate) + (c.regAge * c.regAgeUnit) as ageinday,
      t1.providedDate,
      t1.providedPlace,
      t1.labRDT,
      t1.labMicroscopic,
      t1.labHb,
      t1.labBG,
      t1.labRh,
      t1.labUCG,
      t1.labUSugar,
      t1.labUProtein,
      t1.labGono,
      t1.labTricho,
      t1.labCandida,
      t1.labRPR,
      t1.labTPHA,
      t1.labVDRL,
      t1.labHIV,
      t1.labHBV,
      t1.labHCV,
      t1.labSSource,
      t1.labOther,
      t1.labRBS,
      t1.labInsert,
      t1.labUpdate,
      t1.labTest,
      t1.org,
      t1.clnId,
      t1.tspId,
      t1.projId,
      t1.id
    from
      (
        select
          a.regid,
          a.providedDate,
          b.labvillage,
          a.org,
          a.clnId,
          a.tspId,
          a.projId,
          a.id,
          (
            CASE b.labPlace
              WHEN 1 THEN 'Clinic'
              WHEN 2 THEN 'Outreach'
              WHEN 3 THEN 'Volunteer'
              ELSE ''
            END
          ) AS ProvidedPlace,
          (
            CASE b.labRDT
              WHEN 1 THEN 'PF'
              WHEN 2 THEN 'PV'
              WHEN 3 THEN 'Mixed'
              WHEN 4 THEN 'Negative'
              WHEN 0 THEN ('')
              WHEN 999 THEN ('')
              ELSE ('')
            END
          ) labRDT,
          (
            CASE b.labMicroscopic
              WHEN 1 THEN 'Not Seen'
              WHEN 2 THEN 'Pf'
              WHEN 3 THEN 'Pf+'
              WHEN 4 THEN 'Pf++'
              WHEN 5 THEN 'Pf+++'
              WHEN 6 THEN 'Pv'
              WHEN 7 THEN 'Pv+'
              WHEN 8 THEN 'Pv++'
              WHEN 9 THEN 'Pv+++ '
              WHEN 10 THEN 'Mxied'
              WHEN 0 THEN ('')
              WHEN 999 THEN ('')
              ELSE ('')
            END
          ) labMicroscopic,
          (
            CASE b.labBG
              WHEN 1 THEN 'A'
              WHEN 2 THEN 'B'
              WHEN 3 THEN 'O'
              WHEN 4 THEN 'AB'
              WHEN 0 THEN ('')
              WHEN 999 THEN ('')
              ELSE ('')
            END
          ) labBG,
          (
            CASE b.labRh
              WHEN 1 THEN 'Rh+'
              WHEN 2 THEN 'Rh-'
              WHEN 0 THEN ('')
              WHEN 999 THEN ('')
              ELSE ('')
            END
          ) labRh,
          (
            CASE b.labUCG
              WHEN 1 THEN 'Positive'
              WHEN 2 THEN 'Negative'
              WHEN 0 THEN ('')
              WHEN 999 THEN ('')
              ELSE ('')
            END
          ) labUCG,
          (
            CASE b.labUSugar
              WHEN 1 THEN 'None'
              WHEN 2 THEN 'Trace'
              WHEN 3 THEN '+'
              WHEN 4 THEN '++'
              WHEN 5 THEN '+++'
              WHEN 0 THEN ('')
              WHEN 999 THEN ('')
              ELSE ('')
            END
          ) labUSugar,
          (
            CASE b.labUProtein
              WHEN 1 THEN 'None'
              WHEN 2 THEN 'Trace'
              WHEN 3 THEN '+'
              WHEN 4 THEN '++'
              WHEN 5 THEN '+++'
              WHEN 0 THEN ('')
              WHEN 999 THEN ('')
              ELSE ('')
            END
          ) labUProtein,
          (
            CASE b.labGono
              WHEN 1 THEN 'Seen'
              WHEN 2 THEN 'Not Seen'
              WHEN 0 THEN ('')
              WHEN 999 THEN ('')
              ELSE ('')
            END
          ) labGono,
          (
            CASE b.labTricho
              WHEN 1 THEN 'Seen'
              WHEN 2 THEN 'Not Seen'
              WHEN 0 THEN ('')
              WHEN 999 THEN ('')
              ELSE ('')
            END
          ) labTricho,
          (
            CASE b.labCandida
              WHEN 1 THEN 'Seen'
              WHEN 2 THEN 'Not Seen'
              WHEN 0 THEN ('')
              WHEN 999 THEN ('')
              ELSE ('')
            END
          ) labCandida,
          (
            CASE b.labRPR
              WHEN 1 THEN 'Reactive'
              WHEN 2 THEN 'Non Reactive'
              WHEN 0 THEN ('')
              WHEN 999 THEN ('')
              ELSE ('')
            END
          ) labRPR,
          (
            CASE b.labTPHA
              WHEN 1 THEN 'Reactive'
              WHEN 2 THEN 'Non Reactive'
              WHEN 0 THEN ('')
              WHEN 999 THEN ('')
              ELSE ('')
            END
          ) labTPHA,
          (
            CASE b.labVDRL
              WHEN 1 THEN 'Reactive'
              WHEN 2 THEN 'Non Reactive'
              WHEN 0 THEN ('')
              WHEN 999 THEN ('')
              ELSE ('')
            END
          ) labVDRL,
          (
            CASE b.labHIV
              WHEN 1 THEN 'Reactive'
              WHEN 2 THEN 'Non Reactive'
              WHEN 0 THEN ('')
              WHEN 999 THEN ('')
              ELSE ('')
            END
          ) labHIV,
          (
            CASE b.labHBV
              WHEN 1 THEN 'Reactive'
              WHEN 2 THEN 'Non Reactive'
              WHEN 0 THEN ('')
              WHEN 999 THEN ('')
              ELSE ('')
            END
          ) labHBV,
          (
            CASE b.labHCV
              WHEN 1 THEN 'Reactive'
              WHEN 2 THEN 'Non Reactive'
              WHEN 0 THEN ('')
              WHEN 999 THEN ('')
              ELSE ('')
            END
          ) labHCV,
          (
            CASE
              WHEN b.labHb = 999 THEN ('')
              WHEN b.labHb = NULL THEN ('')
              ELSE (b.labHb)
            END
          ) as labHb,
          (
            CASE
              WHEN b.labRBS = 999 THEN ('')
              WHEN b.labHb = NULL THEN ('')
              ELSE (b.labRBS)
            END
          ) as labRBS,
          (
            CASE
              WHEN b.labSSource = NULL THEN ('')
              ELSE (b.labSSource)
            END
          ) as labSSource,
          (
            CASE
              WHEN b.labOther = NULL THEN ('')
              ELSE (b.labOther)
            END
          ) as labOther,
          (
            CASE b.labTest
              WHEN 1 THEN 'Yes'
              WHEN 0 THEN 'No'
              ELSE ''
            END
          ) AS labTest,
          b.labInsert,
          b.labUpdate
        from
          (
            SELECT
              gmRegId AS regid,
              gmProvidedDate AS provideddate,
              gmOrg AS org,
              gmproject AS projID,
              gmDonor AS donor,
              gmTsp AS tspId,
              gmClnId AS clnid,
              gmVillage AS village,
              gmPlace AS place,
              'gm' AS serv,
              gmLab as labTest,
              id
            FROM
              TBL_GM
            WHERE
              gmStatus < 3
              and gmLab = 1
              AND gmGMtype = 1
            union all
            SELECT
              fpRegId AS regid,
              fpProvidedDate AS provideddate,
              fpOrg AS org,
              fpproject AS projID,
              fpDonor AS donor,
              fpTsp AS tspId,
              fpClnId AS clnid,
              fpVillage AS village,
              fpPlace AS place,
              'fp' AS serv,
              fpLab as labTest,
              id
            FROM
              TBL_FP
            WHERE
              fpStatus < 3
              and fpLab = 1
            UNION ALL
            SELECT
              rhRegId AS regid,
              rhProvidedDate AS provideddate,
              rhOrg AS org,
              rhproject AS projID,
              rhDonor AS donor,
              rhTsp AS tspId,
              rhClnId AS clnid,
              rhVillage AS village,
              rhPlace AS place,
              'rh' AS serv,
              rhLab as labTest,
              id
            FROM
              TBL_RH
            WHERE
              rhStatus < 3
              and rhLab = 1
            UNION ALL
            SELECT
              anRegId AS regid,
              anProvidedDate AS provideddate,
              anOrg AS org,
              anproject AS projID,
              anDonor AS donor,
              anTsp AS tspId,
              anClnId AS clnid,
              anVillage AS village,
              anPlace AS place,
              'an' AS serv,
              anLab as labTest,
              id
            FROM
              TBL_ANC
            WHERE
              anStatus < 3
              and anLab = 1
            UNION ALL
            SELECT
              pnRegId AS regid,
              pnProvidedDate AS provideddate,
              pnOrg AS org,
              pnproject AS projID,
              pnDonor AS donor,
              pnTsp AS tspId,
              pnClnId AS clnid,
              pnVillage AS village,
              pnPlace AS place,
              'pn' AS serv,
              pnLab as labTest,
              id
            FROM
              TBL_PNC
            WHERE
              pnStatus < 3
              and pnLab = 1
            UNION ALL
            SELECT
              deliRegId AS regid,
              deliProvidedDate AS provideddate,
              deliOrg AS org,
              deliproject AS projID,
              deliDonor AS donor,
              deliTsp AS tspId,
              deliClnId AS clnid,
              deliVillage AS village,
              deliPlace AS place,
              'deli' AS serv,
              deliLab as labTest,
              id
            FROM
              TBL_DELIVERY
            WHERE
              deliStatus < 3
              and deliLab = 1
            UNION ALL
            SELECT
              c1RegId AS regid,
              c1ProvidedDate AS provideddate,
              c1Org AS org,
              c1project AS projID,
              c1Donor AS donor,
              c1Tsp AS tspId,
              c1ClnId AS clnid,
              c1Village AS village,
              c1Place AS place,
              'c1' AS serv,
              c1Lab as labTest,
              id
            FROM
              TBL_IMCI1
            WHERE
              c1Status < 3
              and c1Lab = 1
            UNION ALL
            SELECT
              c2RegId AS regid,
              c2ProvidedDate AS provideddate,
              c2Org AS org,
              c2project AS projID,
              c2Donor AS donor,
              c2Tsp AS tspId,
              c2ClnId AS clnid,
              c2Village AS village,
              c2Place AS place,
              'c2' AS serv,
              c2Lab as labTest,
              id
            FROM
              TBL_IMCI2
            WHERE
              c2Status < 3
              and c2Lab = 1
            UNION ALL
            SELECT
              IPDRegId AS regid,
              IPDProvidedDate AS provideddate,
              IPDOrg AS org,
              IPDproject AS projID,
              IPDDonor AS donor,
              IPDTsp AS tspId,
              IPDClnId AS clnid,
              IPDVillage AS village,
              IPDPlace AS place,
              'ipd' AS serv,
              ipdLab as labTest,
              id
            FROM
              TBL_IPD
            WHERE
              ipdStatus < 3
              and ipdLab = 1
          ) a
          join TBL_LAB b on a.regid = b.labregid
          and a.id = b.id
        where
          b.labtest = 1
          and b.labStatus < 3
      ) t1
      join TBL_REG c on t1.regid = c.regid
      join TBL_VILLAGE v on t1.labvillage = v.village_code
      join TBL_TOWNSHIP tsp on t1.tspid = tsp.tsp_Id
      join TBL_CLINIC cln on t1.clnid = cln.cln_Id
      join TBL_ORG org on t1.org = org.org_Id
  ) tt;