import prisma from '../client';

export async function createGMViewSeeder() {
    // Your database operations go here
    await prisma.$queryRaw`
  CREATE OR REPLACE VIEW VIEW_GM AS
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
    (CASE WHEN IFNULL(MAX(gmLate),0)=1 THEN 'Yes' ELSE 'No' END) AS Late,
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
    MAX(GMPROCEDURE) AS 'PROCEDURE',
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
    Max(DxPNEUMONIA) DxPNEUMONIA,
    username
from
    (
        select
        t.GMUSRLOGIN AS username,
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
            t.gmLate,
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
                                            TBL_GM a
                                            left join TBL_DIAGNOSIS diag on a.gmDx1 = diag.dxCode
                                            or a.gmDx2 = diag.dxCode
                                            or a.gmDx3 = diag.dxCode
                                        where
                                            a.gmStatus < 3
                                    ) t1
                                    left join TBL_DIAGNOSIS diag1 on (t1.gmDx1 = diag1.dxCode)
                            ) t2
                            left join TBL_DIAGNOSIS diag2 on (t2.gmDx2 = diag2.dxCode)
                    ) t3
                    left join TBL_DIAGNOSIS diag3 on (t3.gmDx3 = diag3.dxCode)
                    LEFT JOIN TBL_REG reg on (t3.gmregId = reg.regId)
                    LEFT JOIN TBL_VILLAGE v on (t3.gmVillage = v.village_code)
                    LEFT JOIN TBL_TOWNSHIP tsp on (t3.gmTsp = tsp.tsp_Id)
                    LEFT JOIN TBL_CLINIC cln on (t3.gmclnId = cln.cln_Id)
                    LEFT JOIN TBL_PROJECT pro on (t3.gmProject = pro.project_id)
                    LEFT JOIN TBL_ORG org on (t3.gmOrg = org.org_Id)
            ) t
    ) tt
GROUP BY
    tt.id,
    tt.regid;
  `;
    //console.log('GM View Create successful');
}
