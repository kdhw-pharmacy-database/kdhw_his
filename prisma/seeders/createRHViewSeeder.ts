import prisma from '../client';

export async function createRHViewSeeder() {
    // Your database operations go here
    await prisma.$queryRaw`
CREATE OR REPLACE VIEW VIEW_RH AS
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
    t.rhProvidedDate as ProvidedDate,(CASE WHEN IFNULL(t.RHLATE,0)=1 THEN 'Yes' ELSE 'No' END) AS Late,(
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
    ) AS 'PROCEDURE',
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
    t.rhorg as org,
    rhUsrLogin as username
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
                    TBL_RH a
                where
                    a.rhstatus < 3
            ) tt
            left join TBL_REG b on tt.rhregid = b.regid
            left join TBL_VILLAGE v on tt.rhvillage = v.village_code
            left join TBL_TOWNSHIP tsp on tt.rhtsp = tsp.tsp_id
            left join TBL_CLINIC cln on tt.rhclnid = cln.cln_id
            left join TBL_PROJECT pro on tt.rhproject = pro.project_id
            left join TBL_ORG org on tt.rhorg = org.org_id
    ) t;
  `;
    //console.log('Create RH View Finished.');
}
