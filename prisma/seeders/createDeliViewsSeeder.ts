import prisma from '../client';

export async function createDeliveryViewSeeder() {
    // Your database operations go here
    await prisma.$queryRaw`
CREATE OR REPLACE VIEW VIEW_DELIVERY AS 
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
       (CASE WHEN IFNULL(t.DELILATE,0)=1 THEN 'Yes' ELSE 'No' END) AS Late,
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
t.DELIClnid as clnId,t.DELItsp as tspId,t.DELIVillage as Villagecode, t.DELIproject as ProjID, t.DELIorg as org,t.deliUsrLogin as username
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
    FROM TBL_DELIVERY tt
    LEFT JOIN TBL_REG b ON tt.DELIregid = b.regid
    LEFT JOIN TBL_VILLAGE v ON tt.DELIvillage = v.village_code
    LEFT JOIN TBL_TOWNSHIP tsp ON tt.DELItsp = tsp.tsp_id
    LEFT JOIN TBL_CLINIC cln ON tt.DELIclnid = cln.cln_id
    LEFT JOIN TBL_PROJECT pro ON tt.DELIproject = pro.project_id
    LEFT JOIN TBL_ORG org ON tt.DELIorg = org.org_id
) t;
`;

    //console.log('create Delivery view seeded successfully.');
}
