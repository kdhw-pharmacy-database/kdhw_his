import prisma from '../client';

export async function createPNCViewSeeder() {
    // Your database operations go here
    await prisma.$queryRaw`
CREATE OR REPLACE VIEW VIEW_PNC AS
select
    t.orgName,
    t.pnregid as RegId,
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
    t.pnProvidedDate as ProvidedDate,(CASE WHEN IFNULL(t.PNLATE,0)=1 THEN 'Yes' ELSE 'No' END) AS Late,(
        CASE
            t.pnPlace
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
            t.pnProviderPosition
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
            WHEN t.pnANSelfRep = 999 THEN ''
            WHEN t.pnANSelfRep = NULL THEN ''
            ELSE (t.pnANSelfRep)
        END
    ) as ANSelfRep,
    (
        CASE
            t.pnP
            WHEN 999 THEN ''
            WHEN null THEN ''
            ELSE (t.pnP)
        END
    ) AS P,
    (
        CASE
            t.pnA
            WHEN 999 THEN ''
            WHEN null THEN ''
            ELSE (t.pnA)
        END
    ) AS A,
    (
        CASE
            t.pnBP
            WHEN NULL THEN ''
            ELSE (t.pnBP)
        END
    ) AS BP,
    (
        CASE
            t.pnTemp
            WHEN 999 THEN ''
            WHEN NULL THEN ''
            ELSE (t.pnTemp)
        END
    ) AS Temp,
    (
        CASE
            t.pnTempUnit
            WHEN 999 THEN ''
            WHEN 999.9 THEN ''
            ELSE (
                CASE
                    t.pnTempUnit
                    WHEN 1 THEN 'Fahrenheit'
                    WHEN 2 THEN 'Celsius'
                    WHEN 999 THEN ''
                    WHEN null THEN ''
                    ELSE (t.pnTempUnit)
                END
            )
        END
    ) AS TempUnit,
    (
        CASE
            WHEN t.pnPR = 999 THEN ''
            WHEN t.pnPR = NULL THEN ''
            ELSE (t.pnPR)
        END
    ) as PR,
    (
        CASE
            WHEN t.pnRR = 999 THEN ''
            WHEN t.pnRR = NULL THEN ''
            ELSE (t.pnRR)
        END
    ) as RR,
    (
        CASE
            t.pnLab
            WHEN 1 THEN 'Yes'
            WHEN 0 THEN 'No'
            ELSE ''
        END
    ) AS Lab,
    (
        CASE
            t.pnB1
            WHEN 999 THEN ''
            WHEN null THEN ''
            ELSE (t.pnB1)
        END
    ) AS B1,
    (
        CASE
            t.pnB1Unit
            WHEN 999 THEN ''
            WHEN 999.9 THEN ''
            WHEN null THEN ''
            WHEN 1 THEN '10mg'
            WHEN 2 THEN '50mg'
            WHEN 3 THEN '100mg'
            ELSE ''
        END
    ) AS B1Unit,
    (
        CASE
            t.pnVitA
            WHEN 999 THEN ''
            WHEN null THEN ''
            ELSE (t.pnVitA)
        END
    ) AS VitA,
    (
        CASE
            t.pnVitAUnit
            WHEN 999 THEN ''
            WHEN 999.9 THEN ''
            WHEN null THEN ''
            WHEN 1 THEN '0.25ml'
            WHEN 2 THEN '0.2ml'
            ELSE ''
        END
    ) AS VitAUnit,
    (
        CASE
            t.pnFeSo4
            WHEN 999 THEN ''
            WHEN null THEN ''
            ELSE (t.pnFeSo4)
        END
    ) AS FeSo4,
    (
        CASE
            t.pnHE
            WHEN 1 THEN 'Yes'
            WHEN 999 THEN ''
            WHEN NULL THEN ''
            WHEN 0 THEN ''
            ELSE ''
        END
    ) AS HE,
    (
        CASE
            t.pnOutcome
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
            t.pnRefto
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
            (t.pnRefToOther)
            WHEN 'null' THEN ''
            WHEN NULL THEN ''
            ELSE (t.pnRefToOther)
        END
    ) AS ReferraltoOther,
    (
        CASE
            (t.pnRefreason)
            WHEN 'null' THEN ''
            WHEN NULL THEN ''
            ELSE (t.pnRefreason)
        END
    ) AS Refreason,
    (
        CASE
            t.pnDeathreason
            WHEN 'null' THEN ''
            WHEN NULL THEN ''
            ELSE t.pnDeathreason
        END
    ) AS Deathreason,
    t.pnDDeli as DeliveryDate,
    (
        NULLIF(
            CONCAT_WS(
                ', ',
                IF(t.pnOxytocin = 1, 'IV/IM Oxytocin', NULL),
                IF(t.pnAntibioticInj = 1, 'Antibiotic (IV/IM)', NULL),
                IF(t.pnMiso = 1, 'Misoprostol Info', NULL),
                IF(t.pnAnticonvulsant = 1, 'V Anticonvulsant Info', NULL),
                IF(t.pnMalariaTx = 1, 'Malaria Treatment', NULL)
            ),
            ''
        )
    ) AS Treatment,
    (
        CASE
            t.pnTxOther
            WHEN 'null' THEN ''
            WHEN NULL THEN ''
            ELSE t.pnTxOther
        END
    ) AS OtherTreatment,
    (
        CASE
            t.pnDx
            WHEN 1 THEN 'Yes'
            WHEN 999 THEN ''
            WHEN NULL THEN ''
            WHEN 0 THEN ''
            ELSE ''
        END
    ) AS Diagnosis,
    (
        CASE
            t.pnRemark
            WHEN 'null' THEN ''
            WHEN NULL THEN ''
            ELSE t.pnRemark
        END
    ) AS ErrorCommentRemark,
    DATE_FORMAT(t.pnInsert, '%Y-%m-%d %H:%i:%s') as InsertDate,
    DATE_FORMAT(t.pnUpdate, '%Y-%m-%d %H:%i:%s') as ModifyDate,
    t.pnClnid as clnId,
    t.pntsp as tspId,
    t.pnVillage as Villagecode,
    t.pnproject as ProjID,
    t.pnorg as org,
    (
        CASE
            t.pnFP
            WHEN 1 THEN 'Yes'
            WHEN 999 THEN ''
            WHEN NULL THEN ''
            WHEN 0 THEN ''
            ELSE ''
        END
    ) AS pnFP,
    (
        CASE
            t.pnNBC
            WHEN 1 THEN 'Yes'
            WHEN 2 THEN 'No'
            WHEN 999 THEN ''
            WHEN NULL THEN ''
            WHEN 0 THEN ''
            ELSE ''
        END
    ) AS pnNBC,
    (
        CASE
            pnMigrant
            WHEN 1 THEN 'Yes'
            WHEN 2 THEN 'No'
            ELSE ''
        END
    ) MigrantWorker,
    (
        CASE
            pnIDP
            WHEN 1 THEN 'Yes'
            WHEN 2 THEN 'No'
            ELSE ''
        END
    ) IDP,
    (
        CASE
            pnDSee
            WHEN 1 THEN 'No difficulty'
            WHEN 2 THEN 'Some difficulties'
            WHEN 3 THEN 'A lot of difficulties'
            WHEN 4 THEN 'Cannot do it at all'
            WHEN 9 THEN 'NA'
            ELSE ''
        END
    ) DSee,
    (
        CASE
            pnDHear
            WHEN 1 THEN 'No difficulty'
            WHEN 2 THEN 'Some difficulties'
            WHEN 3 THEN 'A lot of difficulties'
            WHEN 4 THEN 'Cannot do it at all'
            WHEN 9 THEN 'NA'
            ELSE ''
        END
    ) DHear,
    (
        CASE
            pnDWalk
            WHEN 1 THEN 'No difficulty'
            WHEN 2 THEN 'Some difficulties'
            WHEN 3 THEN 'A lot of difficulties'
            WHEN 4 THEN 'Cannot do it at all'
            WHEN 9 THEN 'NA'
            ELSE ''
        END
    ) DWalk,
    (
        CASE
            pnDRembr
            WHEN 1 THEN 'No difficulty'
            WHEN 2 THEN 'Some difficulties'
            WHEN 3 THEN 'A lot of difficulties'
            WHEN 4 THEN 'Cannot do it at all'
            WHEN 9 THEN 'NA'
            ELSE ''
        END
    ) DRemember,
    (
        CASE
            pnDWash
            WHEN 1 THEN 'No difficulty'
            WHEN 2 THEN 'Some difficulties'
            WHEN 3 THEN 'A lot of difficulties'
            WHEN 4 THEN 'Cannot do it at all'
            WHEN 9 THEN 'NA'
            ELSE ''
        END
    ) DWash,
    (
        CASE
            pnDCommu
            WHEN 1 THEN 'No difficulty'
            WHEN 2 THEN 'Some difficulties'
            WHEN 3 THEN 'A lot of difficulties'
            WHEN 4 THEN 'Cannot do it at all'
            WHEN 9 THEN 'NA'
            ELSE ''
        END
    ) DCommunication,
    (
        CASE
            pnDisability
            WHEN 1 THEN 'Yes'
            WHEN 2 THEN 'No'
            ELSE ''
        END
    ) Disability,
    t.pnUsrLogin as username

from
    (
        select
            tt.*,
            b.regAge,
            b.regAgeUnit,
            b.regDate,DATEDIFF(tt.pnprovideddate , b.regDate) + (b.regAge * b.regAgeUnit) as ageinday,
            b.regSex,
            b.regName,
            org.org_Name ORGNAME,
            cln.cln_Name CLNNAME,
            pro.project_Name,
            tsp.tsp_Name TSPNAME,
            v.village_Name VILLAGENAME
        from
            (
                SELECT
                    a.*
                FROM
                    TBL_PNC a
                where
                    a.pnstatus < 3
            ) tt
            LEFT JOIN TBL_REG b ON tt.pnregid = b.regid
            LEFT JOIN TBL_VILLAGE v ON tt.pnvillage = v.village_code
            LEFT JOIN TBL_TOWNSHIP tsp ON tt.pntsp = tsp.tsp_id
            LEFT JOIN TBL_CLINIC cln ON tt.pnclnid = cln.cln_id
            LEFT JOIN TBL_PROJECT pro ON tt.pnproject = pro.project_id
            LEFT JOIN TBL_ORG org ON tt.pnorg = org.org_id
        ) t;
`;

    //console.log('create PNC views seeded successfully.');
}
