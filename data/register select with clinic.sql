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
a.EthnicOther,a.MIGRANT,a.IDP,a.SEE,a.HEAR,a.WALK,a.REMEMBER,a.WASH,a.COMMUNICATE,a.DISABILITY,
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
END) clnId ,a.villagecode,(CASE a.regOrg WHEN 'CPI-01' THEN 'BTSDN' WHEN 'CPI-02' THEN 'KcBC' WHEN 'CPI-03' THEN 'KrBC' WHEN 'CPPI-04' THEN 'KnMHC' WHEN 'CPI-05' THEN 'KDHW' WHEN 'CPI-06' THEN 'BMA' WHEN 'CPI-07' THEN 'BPHWT' WHEN 'CPI-08' THEN 'MNHC' WHEN 'CPI-09' THEN 'ALF' WHEN 'CPI-10' THEN 'HSN' WHEN 'CPI-11' THEN 'YMCA' WHEN 'CPI-12' THEN 'CHDN' WHEN 'CPI-13' THEN 'MAM' WHEN 'CPI-14' THEN 'ENDO' WHEN 'CPI-15' THEN 'YSDA' WHEN 'CPI-16' THEN 'TNTH' WHEN 'CPI-17' THEN 'SSDF' WHEN 'CPI-18' THEN 'LTLHC' WHEN 'CPI-19' THEN 'THC' WHEN 'CPI-63' THEN 'SBPHWT' WHEN 'CPI-86' THEN 'NK' WHEN 'CPI-99' THEN 'CPI' ELSE '' END) as regOrg,projId, username, c.CLN_NAME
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
from TBL_REG b join TBL_VILLAGE_ORG_PROJ v on b.regVillage=v.village_code
join TBL_VILLAGE v1 on v1.village_code=v.village_code
join TBL_TOWNSHIP tsp on v.tsp_code=tsp.tsp_id
join TBL_ORG org on b.regorg=org.org_id ) a
join TBL_CLINIC c on (CASE a.regOrg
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
END)  = c.CLN_ID
WHERE a.regStatus<3