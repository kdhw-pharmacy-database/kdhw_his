import prisma from '../client';

export async function createIPDViewSeeder() {
    // Your database operations go here
    await prisma.$queryRaw` 
  CREATE OR REPLACE VIEW VIEW_IPD AS
  select max(orgName) orgName,max(tt.regid) AS REGID,MAX(PATIENTNAME) AS PATIENTNAME,MAX(ClinicName) AS ClinicName,MAX(TSPNAME) AS TOWNSHIPNAME,max(VILLAGENAME) as VILLAGENAME,MAX(ProjecName) AS ProjecName,
MAX(SEX) AS SEX,MAX(AGE) AS AGE,MAX(AGEUNIT) AS AGEUNIT,MAX(providedDate) AS PROVIDEDDATE,(CASE WHEN IFNULL(MAX(ipdLate),0)=1 THEN 'Yes' ELSE 'No' END) AS Late,MAX(ProvidedPlace) AS PROVIDEDPLACE,MAX(ProviderPosition) AS PROVIDERPOSITION,
MAX(BedNumber) AS BedNumber,MAX(LAB) AS LAB,MAX(OtherDiagnosis) AS OtherDiagnosis,MAX(Diagnosis1) AS Diagnosis1, MAX(Diagnosis2) AS Diagnosis2, MAX(Diagnosis3) AS Diagnosis3,MAX(Complaint) AS Complaint,MAX(FinalDiagnosis) AS FinalDiagnosis,
MAX(PAddress) AS PAddress,MAX(Outcome) AS OUTCOME,MAX(Referral) AS REFERRAL,MAX(ReferraltoOther) AS REFERRALTOOTHER,MAX(ReferralReason) AS REFERRALREASON,
MAX(Deathreason) AS DEATHREASON,MAX(InsertDate) AS INSERTDATE,MAX(ModifyDate) AS MODIFYDATE,MAX(ClnId) AS CLNID,MAX(tspID) AS TSPID,
MAX(villageCode) AS VILLAGECODE,MAX(projID) AS PROJID,MAX(org) AS ORG,username
    FROM
        (SELECT 
       		t.ipdUsrLogin as username,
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
                t.ipdProvidedDate AS providedDate, t.ipdLate AS ipdLate,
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
                t3.ipdStatus AS ipdStatus, t3.ipdLate AS ipdLate,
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
                v.village_Name AS villageName,
                t3.ipdUsrLogin AS username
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
                t2.ipdStatus AS ipdStatus, t2.ipdLate AS ipdLate,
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
                t1.ipdStatus AS ipdStatus, t1.ipdLate AS ipdLate,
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
                a.ipdStatus AS ipdStatus, a.ipdLate AS ipdLate,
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
  `;
    //console.log('Create IPD view Successful.');
}
