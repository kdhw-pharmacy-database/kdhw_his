import prisma from '../client';

export async function createFpViewSeeder() {
    // Your database operations go here
    await prisma.$queryRaw`
CREATE OR REPLACE VIEW VIEW_FP AS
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
    t.fpprovidedDate as ProvidedDate,(CASE WHEN IFNULL(t.FPLATE,0)=1 THEN 'Yes' ELSE 'No' END) AS Late,(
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
    t.fporg as org,
    t.fpUsrLogin as username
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
                    TBL_FP a
                where
                    a.fpstatus < 3
            ) tt
            left join TBL_REG b on tt.fpregid = b.regid
            left join TBL_VILLAGE v on tt.fpvillage = v.village_code
            left join TBL_TOWNSHIP tsp on tt.fptsp = tsp.tsp_id
            left join TBL_CLINIC cln on tt.fpclnid = cln.cln_id
            left join TBL_PROJECT pro on tt.fpproject = pro.project_id
            left join TBL_ORG org on tt.fporg = org.org_id
    ) t;
    `;

    //console.log('create Delivery view seeded successfully.');
}
