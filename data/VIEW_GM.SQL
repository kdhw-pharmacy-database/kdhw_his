CREATE
OR REPLACE VIEW `VIEW_GM` AS
select
  max(`tt`.`orgName`) AS `orgName`,
  max(`tt`.`RegId`) AS `REGID`,
  max(`tt`.`PatientName`) AS `PATIENTNAME`,
  max(`tt`.`clnName`) AS `CLINICNAME`,
  max(`tt`.`tspName`) AS `TOWNSHIPNAME`,
  max(`tt`.`villageName`) AS `VILLAGENAME`,
  max(`tt`.`project_Name`) AS `PROJECTNAME`,
  max(`tt`.`Sex`) AS `SEX`,
  max(`tt`.`Age`) AS `AGE`,
  max(`tt`.`ageUnit`) AS `AGEUNIT`,
  max(`tt`.`gmProvideddate`) AS `PROVIDEDDATE`,(case when (ifnull(max(`tt`.`GMLATE`),0) = 1) then 'Yes' else 'No' end) AS `Late`,
  max(`tt`.`GMPLACE`) AS `PROVIDEDPLACE`,
  max(`tt`.`GMProviderPosition`) AS `PROVIDERPOSITION`,
  max(`tt`.`Wt`) AS `WT`,
  max(`tt`.`Ht`) AS `HT`,
  max(`tt`.`BP`) AS `BP`,
  max(`tt`.`PR`) AS `PR`,
  max(`tt`.`RR`) AS `RR`,
  max(`tt`.`Temp`) AS `TEMP`,
  max(`tt`.`TempUnit`) AS `TEMPUNIT`,
  max(`tt`.`P`) AS `P`,
  max(`tt`.`A`) AS `A`,
  max(`tt`.`HE`) AS `HE`,
  max(`tt`.`gmGType`) AS `GMTYPE`,
  max(`tt`.`Preg`) AS `PREG`,
  max(`tt`.`Lab`) AS `LAB`,
  max(`tt`.`GMOTHERDX`) AS `OtherDiagnosis`,
  max(`tt`.`Dx1`) AS `Diagnosis1`,
  max(`tt`.`Dx2`) AS `Diagnosis2`,
  max(`tt`.`Dx3`) AS `Diagnosis3`,
  max(`tt`.`gmComplaint`) AS `Complaint`,
  max(`tt`.`gmProcedure`) AS `PROCEDURE`,
  max(`tt`.`gmTx`) AS `TREATMENT`,
  max(`tt`.`gmOutcome`) AS `OUTCOME`,
  max(`tt`.`gmRefto`) AS `REFERRAL`,
  max(`tt`.`gmReftoOther`) AS `REFERRALTOOTHER`,
  max(`tt`.`gmRefreason`) AS `REFERRALREASON`,
  max(`tt`.`gmDeathreason`) AS `DEATHREASON`,
  max(`tt`.`gmRemark`) AS `ErrorCommentRemark`,
  max(`tt`.`GMMUAC`) AS `MUAC`,
  max(`tt`.`GMZSCORE`) AS `ZSCORE`,
  max(`tt`.`GMDXSTATUS`) AS `DXSTATUS`,
  max(`tt`.`LactatingMother`) AS `LactatingMother`,
  max(`tt`.`MigrantWorker`) AS `MigrantWorker`,
  max(`tt`.`IDP`) AS `IDP`,
  max(`tt`.`DSee`) AS `DSee`,
  max(`tt`.`DHear`) AS `DHear`,
  max(`tt`.`DWalk`) AS `DWalk`,
  max(`tt`.`DRemember`) AS `DRemember`,
  max(`tt`.`DWash`) AS `DWash`,
  max(`tt`.`DCommunication`) AS `DCommunication`,
  max(`tt`.`Disability`) AS `Disability`,
  date_format(`tt`.`gmINsert`, '%Y-%m-%d %H:%i:%s') AS `InsertDate`,
  date_format(`tt`.`gmUpdate`, '%Y-%m-%d %H:%i:%s') AS `ModifyDate`,
  max(`tt`.`gmClnId`) AS `CLNID`,
  max(`tt`.`gmTsp`) AS `TSPID`,
  max(`tt`.`gmVillage`) AS `VILLAGECODE`,
  max(`tt`.`gmProject`) AS `PROJID`,
  max(`tt`.`gmOrg`) AS `ORG`,
  round(max(`tt`.`BMI`), 2) AS `BMI`,
  max(`tt`.`DxDIARRHOEA`) AS `DxDIARRHOEA`,
  max(`tt`.`DxPNEUMONIA`) AS `DxPNEUMONIA`,
  `tt`.`username` AS `username`
from
  (
    select
      `t`.`GMUSRLOGIN` AS `username`,
      `t`.`orgName` AS `orgName`,
      `t`.`GMREGID` AS `RegId`,
      `t`.`regName` AS `PatientName`,
      `t`.`clnName` AS `clnName`,
      `t`.`tspName` AS `tspName`,
      `t`.`villageName` AS `villageName`,
      `t`.`project_Name` AS `project_Name`,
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
      ) AS `ageUnit`,
      `t`.`GMPROVIDEDDATE` AS `gmProvideddate`,`t`.`GMLATE` AS `GMLATE`,
      (
        case `t`.`GMTYPE`
          when 1 then 'New'
          else 'Old'
        end
      ) AS `GMType`,
      (
        case `t`.`GMPLACE`
          when 1 then 'Clinic'
          when 2 then 'Outreach'
          when 3 then 'Volunteer'
          when 4 then 'Home'
          when 5 then 'Other'
          when 6 then 'Secondary Care'
          else ''
        end
      ) AS `GMPLACE`,
      (
        case `t`.`GMPROVIDERPOSITION`
          when 1 then 'EmoCW'
      when 2 then 'MCHW'
      when 3 then 'Medic'
      when 4 then 'CHW'
      when 5 then 'AMW'
      when 6 then 'Nurse'
      when 7 then 'Doctor'
      when 8 then 'TTBA'
      when 9 then 'VHW'
      when 10 then 'Other'
      when 11 then 'PA'
      when 12 then 'Midwife'
      when 13 then 'HA'
      else ''
        end
      ) AS `GMProviderPosition`,
      (
        case
          when (`t`.`GMWT` = 999) then ''
          when (`t`.`GMWT` = 999.9) then ''
          when (`t`.`GMWT` = NULL) then ''
          else `t`.`GMWT`
        end
      ) AS `Wt`,
      (
        case `t`.`GMHT`
          when 999 then ''
          when 999.9 then ''
          when NULL then ''
          else `t`.`GMHT`
        end
      ) AS `Ht`,
      (
        case `t`.`GMBP`
          when NULL then ''
          when 999 then ''
          else `t`.`GMBP`
        end
      ) AS `BP`,
      (
        case `t`.`GMPR`
          when 999 then ''
          when 999.9 then ''
          when NULL then ''
          else `t`.`GMPR`
        end
      ) AS `PR`,
      (
        case `t`.`GMRR`
          when 999 then ''
          when 999.9 then ''
          when NULL then ''
          else `t`.`GMRR`
        end
      ) AS `RR`,
      (
        case `t`.`GMTEMP`
          when 999 then ''
          when 999.9 then ''
          when NULL then ''
          else `t`.`GMTEMP`
        end
      ) AS `Temp`,
      (
        case `t`.`GMTEMP`
          when 999 then ''
          when 999.9 then ''
          else (
            case `t`.`GMTEMPUNIT`
              when 1 then 'Fahrenheit'
              when 2 then 'Celsius'
              when 999 then ''
              when NULL then ''
              else `t`.`GMTEMPUNIT`
            end
          )
        end
      ) AS `TempUnit`,
      (
        case `t`.`GMP`
          when 999 then ''
          when 999.9 then ''
          when NULL then ''
          else `t`.`GMP`
        end
      ) AS `P`,
      (
        case `t`.`GMA`
          when 999 then ''
          when 999.9 then ''
          when NULL then ''
          else `t`.`GMA`
        end
      ) AS `A`,
      (
        case `t`.`GMHE`
          when 1 then 'Yes'
          when 2 then 'No'
          when 0 then ''
          when 999 then ''
          when 999.9 then ''
          when NULL then ''
          else `t`.`GMHE`
        end
      ) AS `HE`,
      (
        case `t`.`GMGMTYPE`
          when 1 then 'GM'
          when 2 then 'Surgery'
          when 3 then 'Medical-OPD'
          else ''
        end
      ) AS `gmGType`,
      (
        case `t`.`GMPREG`
          when 1 then 'Yes'
          when 2 then 'No'
          when 0 then ''
          when 999 then ''
          when NULL then ''
          else ''
        end
      ) AS `Preg`,
      (
        case `t`.`GMLAB`
          when 1 then 'Yes'
          when 0 then 'No'
          else ''
        end
      ) AS `Lab`,
      (
        case `t`.`GMOTHERDX`
          when NULL then ''
          when 'null' then ''
          else `t`.`GMOTHERDX`
        end
      ) AS `GMOTHERDX`,
      `t`.`Dx1` AS `Dx1`,
      `t`.`Dx2` AS `Dx2`,
      `t`.`Dx3` AS `Dx3`,
      (
        case
          when (`t`.`GMDIARRHOEA` = 1) then 'ORS'
          when (`t`.`GMDIARRHOEA` = 2) then 'ORS+Zinc'
          when (`t`.`GMDIARRHOEA` = 3) then 'No'
          else ''
        end
      ) AS `DxDIARRHOEA`,
      (
        case
          when (`t`.`GMPNEUMONIA` = 1) then 'Yes'
          when (`t`.`GMDIARRHOEA` = 2) then 'No'
          else ''
        end
      ) AS `DxPNEUMONIA`,
      (
        case `t`.`GMCOMPLAINT`
          when '' then ''
          when NULL then ''
          else `t`.`GMCOMPLAINT`
        end
      ) AS `gmComplaint`,
      (
        case `t`.`GMPROCEDURE`
          when 'null' then ''
          when NULL then ''
          else `t`.`GMPROCEDURE`
        end
      ) AS `gmProcedure`,
      (
        case `t`.`GMTX`
          when 'null' then ''
          when NULL then ''
          else `t`.`GMTX`
        end
      ) AS `gmTx`,
      (
        case `t`.`GMOUTCOME`
          when 1 then 'OPD'
          when 2 then 'IPD'
          when 3 then 'Referral'
          when 4 then 'Death'
          when 5 then 'Discharge'
          when 0 then ''
          when 999 then ''
          else ''
        end
      ) AS `gmOutcome`,
      (
        case `t`.`GMREFTO`
          when 1 then 'KDHW Secondary Care'
      when 2 then 'GOV Hospital'
      when 3 then 'MaeTao Cinic'
      when 4 then 'NGO'
      when 5 then 'Thai Hospital'
      when 6 then 'Other'
          when 0 then ''
          when 999 then ''
          else ''
        end
      ) AS `gmRefto`,
      (
        case `t`.`GMREFTOOTHER`
          when 'null' then ''
          when NULL then ''
          else `t`.`GMREFTOOTHER`
        end
      ) AS `gmReftoOther`,
      (
        case `t`.`GMREFREASON`
          when 'null' then ''
          when NULL then ''
          else `t`.`GMREFREASON`
        end
      ) AS `gmRefreason`,
      (
        case `t`.`GMDEATHREASON`
          when 'null' then ''
          when NULL then ''
          else `t`.`GMDEATHREASON`
        end
      ) AS `gmDeathreason`,
      (
        case `t`.`GMSS`
          when 'null' then ''
          when NULL then ''
          else `t`.`GMSS`
        end
      ) AS `gmSS`,
      (
        case `t`.`GMPE`
          when 'null' then ''
          when NULL then ''
          else `t`.`GMPE`
        end
      ) AS `gmPE`,
      (
        case `t`.`GMHEPB`
          when 1 then '1st'
          when 2 then '2nd'
          when 3 then '3rd'
          when 0 then ''
          when 999 then ''
          else ''
        end
      ) AS `gmHepB`,
      (
        case `t`.`GMREMARK`
          when 'null' then ''
          when NULL then ''
          else `t`.`GMREMARK`
        end
      ) AS `gmRemark`,
      `t`.`GMINSERT` AS `gmINsert`,
      `t`.`GMUPDATE` AS `gmUpdate`,
      `t`.`GMCLNID` AS `gmClnId`,
      `t`.`GMTSP` AS `gmTsp`,
      `t`.`GMVILLAGE` AS `gmVillage`,
      `t`.`GMPROJECT` AS `gmProject`,
      `t`.`GMORG` AS `gmOrg`,
      `t`.`id` AS `id`,
      (
        case `t`.`GMDXSTATUS`
          when 1 then 'GMService'
          when 2 then 'IMCIService'
          when 999 then ''
          else ''
        end
      ) AS `GMDXSTATUS`,
      (
        case `t`.`GMMUAC`
          when 999.9 then ''
          else `t`.`GMMUAC`
        end
      ) AS `GMMUAC`,
      (
        case
          when (`t`.`GMZSCORE` = 999.9) then ''
          when (`t`.`GMZSCORE` is null) then ''
          else round(`t`.`GMZSCORE`, 2)
        end
      ) AS `GMZSCORE`,
      (
        case `t`.`GMLACMOTHER`
          when 1 then 'Yes'
          when 2 then 'No'
          when 999 then ''
          else ''
        end
      ) AS `LactatingMother`,
      (
        case `t`.`GMMIGRANT`
          when 1 then 'Yes'
          when 2 then 'No'
          when 999 then ''
          else ''
        end
      ) AS `MigrantWorker`,
      (
        case `t`.`GMIDP`
          when 1 then 'Yes'
          when 2 then 'No'
          when 999 then ''
          else ''
        end
      ) AS `IDP`,
      (
        case `t`.`GMDSEE`
          when 1 then 'No difficulty'
          when 2 then 'Some difficulties'
          when 3 then 'A lot of difficulties'
          when 4 then 'Cannot do it at all'
          when 9 then 'NA'
          when 999 then ''
          else ''
        end
      ) AS `DSee`,
      (
        case `t`.`GMDHEAR`
          when 1 then 'No difficulty'
          when 2 then 'Some difficulties'
          when 3 then 'A lot of difficulties'
          when 4 then 'Cannot do it at all'
          when 9 then 'NA'
          when 999 then ''
          else ''
        end
      ) AS `DHear`,
      (
        case `t`.`GMDWALK`
          when 1 then 'No difficulty'
          when 2 then 'Some difficulties'
          when 3 then 'A lot of difficulties'
          when 4 then 'Cannot do it at all'
          when 9 then 'NA'
          when 999 then ''
          else ''
        end
      ) AS `DWalk`,
      (
        case `t`.`GMDREMBR`
          when 1 then 'No difficulty'
          when 2 then 'Some difficulties'
          when 3 then 'A lot of difficulties'
          when 4 then 'Cannot do it at all'
          when 9 then 'NA'
          when 999 then ''
          else ''
        end
      ) AS `DRemember`,
      (
        case `t`.`GMDWASH`
          when 1 then 'No difficulty'
          when 2 then 'Some difficulties'
          when 3 then 'A lot of difficulties'
          when 4 then 'Cannot do it at all'
          when 9 then 'NA'
          when 999 then ''
          else ''
        end
      ) AS `DWash`,
      (
        case `t`.`GMDCOMMU`
          when 1 then 'No difficulty'
          when 2 then 'Some difficulties'
          when 3 then 'A lot of difficulties'
          when 4 then 'Cannot do it at all'
          when 9 then 'NA'
          when 999 then ''
          else ''
        end
      ) AS `DCommunication`,
      (
        case `t`.`GMDISABILITY`
          when 1 then 'Yes'
          when 2 then 'No'
          when 999 then ''
          else ''
        end
      ) AS `Disability`,
      (
        case
          when (`t`.`GMWT` = 0) then 0
          when (`t`.`GMWT` = 999.9) then 0
          when (`t`.`GMWT` is null) then 0
          when (`t`.`GMWT` = '') then 0
          when (`t`.`GMHT` = 0) then 0
          when (`t`.`GMHT` = 999.9) then 0
          when (`t`.`GMHT` is null) then 0
          when (`t`.`GMHT` = '') then 0
          else (`t`.`GMWT` / pow((`t`.`GMHT` / 100), 2))
        end
      ) AS `BMI`
    from
      (
        select
          `t3`.`id` AS `id`,
          `t3`.`GMREGID` AS `GMREGID`,
          `t3`.`GMAGE` AS `GMAGE`,
          `t3`.`GMPROVIDEDDATE` AS `GMPROVIDEDDATE`,
          `t3`.`GMTYPE` AS `GMTYPE`,
          `t3`.`GMDONOR` AS `GMDONOR`,
          `t3`.`GMORG` AS `GMORG`,
          `t3`.`GMPROJECT` AS `GMPROJECT`,
          `t3`.`GMTSP` AS `GMTSP`,
          `t3`.`GMPLACE` AS `GMPLACE`,
          `t3`.`GMVILLAGE` AS `GMVILLAGE`,
          `t3`.`GMPROVIDERNAME` AS `GMPROVIDERNAME`,
          `t3`.`GMPROVIDERPOSITION` AS `GMPROVIDERPOSITION`,
          `t3`.`GMUSRLOGIN` AS `GMUSRLOGIN`,
          `t3`.`GMWT` AS `GMWT`,
          `t3`.`GMHT` AS `GMHT`,
          `t3`.`GMBP` AS `GMBP`,
          `t3`.`GMPR` AS `GMPR`,
          `t3`.`GMRR` AS `GMRR`,
          `t3`.`GMTEMP` AS `GMTEMP`,
          `t3`.`GMP` AS `GMP`,
          `t3`.`GMA` AS `GMA`,
          `t3`.`GMHE` AS `GMHE`,
          `t3`.`GMGMTYPE` AS `GMGMTYPE`,
          `t3`.`GMPREG` AS `GMPREG`,
          `t3`.`GMLAB` AS `GMLAB`,
          `t3`.`GMOTHERDX` AS `GMOTHERDX`,
          `t3`.`GMDX1` AS `GMDX1`,
          `t3`.`GMDX2` AS `GMDX2`,
          `t3`.`GMDX3` AS `GMDX3`,
          `t3`.`GMCOMPLAINT` AS `GMCOMPLAINT`,
          `t3`.`GMPROCEDURE` AS `GMPROCEDURE`,
          `t3`.`GMTX` AS `GMTX`,
          `t3`.`GMOUTCOME` AS `GMOUTCOME`,
          `t3`.`GMREFTO` AS `GMREFTO`,
          `t3`.`GMREFTOOTHER` AS `GMREFTOOTHER`,
          `t3`.`GMREFREASON` AS `GMREFREASON`,
          `t3`.`GMDEATHREASON` AS `GMDEATHREASON`,
          `t3`.`GMAGEUNIT` AS `GMAGEUNIT`,
          `t3`.`GMSS` AS `GMSS`,
          `t3`.`GMPE` AS `GMPE`,
          `t3`.`GMTEMPUNIT` AS `GMTEMPUNIT`,
          `t3`.`GMHEPB` AS `GMHEPB`,
          `t3`.`GMCLNID` AS `GMCLNID`,
          `t3`.`GMINSERT` AS `GMINSERT`,
          `t3`.`GMUPDATE` AS `GMUPDATE`,
          `t3`.`GMSTATUS` AS `GMSTATUS`,`t3`.`GMLATE` AS `GMLATE`,
          `t3`.`GMSYNC` AS `GMSYNC`,
          `t3`.`GMREMARK` AS `GMREMARK`,
          `t3`.`GMMUAC` AS `GMMUAC`,
          `t3`.`GMZSCORE` AS `GMZSCORE`,
          `t3`.`GMDXSTATUS` AS `GMDXSTATUS`,
          `t3`.`GMMIGRANT` AS `GMMIGRANT`,
          `t3`.`GMIDP` AS `GMIDP`,
          `t3`.`GMDSEE` AS `GMDSEE`,
          `t3`.`GMDHEAR` AS `GMDHEAR`,
          `t3`.`GMDWALK` AS `GMDWALK`,
          `t3`.`GMDREMBR` AS `GMDREMBR`,
          `t3`.`GMDWASH` AS `GMDWASH`,
          `t3`.`GMDCOMMU` AS `GMDCOMMU`,
          `t3`.`GMLACMOTHER` AS `GMLACMOTHER`,
          `t3`.`GMDISABILITY` AS `GMDISABILITY`,
          `t3`.`GMDIARRHOEA` AS `GMDIARRHOEA`,
          `t3`.`GMPNEUMONIA` AS `GMPNEUMONIA`,
          `t3`.`Dx1` AS `Dx1`,
          `t3`.`Dx2` AS `Dx2`,
          (
            case
              when (`t3`.`GMDX3` = `diag3`.`DXCODE`) then `diag3`.`DIAGNOSIS`
              else ''
            end
          ) AS `Dx3`,
          (
            (
              to_days(`t3`.`GMPROVIDEDDATE`) - to_days(`reg`.`REGDATE`)
            ) + (`reg`.`REGAGE` * `reg`.`REGAGEUNIT`)
          ) AS `ageinday`,
          `reg`.`REGSEX` AS `regSex`,
          `reg`.`REGNAME` AS `regName`,
          `reg`.`REGDATE` AS `regDate`,
          `org`.`ORG_NAME` AS `orgName`,
          `cln`.`CLN_NAME` AS `clnName`,
          `pro`.`PROJECT_NAME` AS `project_Name`,
          `tsp`.`TSP_NAME` AS `tspName`,
          `v`.`VILLAGE_NAME` AS `villageName`
        from
          (
            (
              (
                (
                  (
                    (
                      (
                        (
                          select
                            `t2`.`id` AS `id`,
                            `t2`.`GMREGID` AS `GMREGID`,
                            `t2`.`GMAGE` AS `GMAGE`,
                            `t2`.`GMPROVIDEDDATE` AS `GMPROVIDEDDATE`,
                            `t2`.`GMTYPE` AS `GMTYPE`,
                            `t2`.`GMDONOR` AS `GMDONOR`,
                            `t2`.`GMORG` AS `GMORG`,
                            `t2`.`GMPROJECT` AS `GMPROJECT`,
                            `t2`.`GMTSP` AS `GMTSP`,
                            `t2`.`GMPLACE` AS `GMPLACE`,
                            `t2`.`GMVILLAGE` AS `GMVILLAGE`,
                            `t2`.`GMPROVIDERNAME` AS `GMPROVIDERNAME`,
                            `t2`.`GMPROVIDERPOSITION` AS `GMPROVIDERPOSITION`,
                            `t2`.`GMUSRLOGIN` AS `GMUSRLOGIN`,
                            `t2`.`GMWT` AS `GMWT`,
                            `t2`.`GMHT` AS `GMHT`,
                            `t2`.`GMBP` AS `GMBP`,
                            `t2`.`GMPR` AS `GMPR`,
                            `t2`.`GMRR` AS `GMRR`,
                            `t2`.`GMTEMP` AS `GMTEMP`,
                            `t2`.`GMP` AS `GMP`,
                            `t2`.`GMA` AS `GMA`,
                            `t2`.`GMHE` AS `GMHE`,
                            `t2`.`GMGMTYPE` AS `GMGMTYPE`,
                            `t2`.`GMPREG` AS `GMPREG`,
                            `t2`.`GMLAB` AS `GMLAB`,
                            `t2`.`GMOTHERDX` AS `GMOTHERDX`,
                            `t2`.`GMDX1` AS `GMDX1`,
                            `t2`.`GMDX2` AS `GMDX2`,
                            `t2`.`GMDX3` AS `GMDX3`,
                            `t2`.`GMCOMPLAINT` AS `GMCOMPLAINT`,
                            `t2`.`GMPROCEDURE` AS `GMPROCEDURE`,
                            `t2`.`GMTX` AS `GMTX`,
                            `t2`.`GMOUTCOME` AS `GMOUTCOME`,
                            `t2`.`GMREFTO` AS `GMREFTO`,
                            `t2`.`GMREFTOOTHER` AS `GMREFTOOTHER`,
                            `t2`.`GMREFREASON` AS `GMREFREASON`,
                            `t2`.`GMDEATHREASON` AS `GMDEATHREASON`,
                            `t2`.`GMAGEUNIT` AS `GMAGEUNIT`,
                            `t2`.`GMSS` AS `GMSS`,
                            `t2`.`GMPE` AS `GMPE`,
                            `t2`.`GMTEMPUNIT` AS `GMTEMPUNIT`,
                            `t2`.`GMHEPB` AS `GMHEPB`,
                            `t2`.`GMCLNID` AS `GMCLNID`,
                            `t2`.`GMINSERT` AS `GMINSERT`,
                            `t2`.`GMUPDATE` AS `GMUPDATE`,
                            `t2`.`GMSTATUS` AS `GMSTATUS`,`t2`.`GMLATE` AS `GMLATE`,
                            `t2`.`GMSYNC` AS `GMSYNC`,
                            `t2`.`GMREMARK` AS `GMREMARK`,
                            `t2`.`GMMUAC` AS `GMMUAC`,
                            `t2`.`GMZSCORE` AS `GMZSCORE`,
                            `t2`.`GMDXSTATUS` AS `GMDXSTATUS`,
                            `t2`.`GMMIGRANT` AS `GMMIGRANT`,
                            `t2`.`GMIDP` AS `GMIDP`,
                            `t2`.`GMDSEE` AS `GMDSEE`,
                            `t2`.`GMDHEAR` AS `GMDHEAR`,
                            `t2`.`GMDWALK` AS `GMDWALK`,
                            `t2`.`GMDREMBR` AS `GMDREMBR`,
                            `t2`.`GMDWASH` AS `GMDWASH`,
                            `t2`.`GMDCOMMU` AS `GMDCOMMU`,
                            `t2`.`GMLACMOTHER` AS `GMLACMOTHER`,
                            `t2`.`GMDISABILITY` AS `GMDISABILITY`,
                            `t2`.`GMDIARRHOEA` AS `GMDIARRHOEA`,
                            `t2`.`GMPNEUMONIA` AS `GMPNEUMONIA`,
                            `t2`.`Dx1` AS `Dx1`,
                            (
                              case
                                when (`t2`.`GMDX2` = `diag2`.`DXCODE`) then `diag2`.`DIAGNOSIS`
                                else ''
                              end
                            ) AS `Dx2`
                          from
                            (
                              (
                                select
                                  `t1`.`id` AS `id`,
                                  `t1`.`GMREGID` AS `GMREGID`,
                                  `t1`.`GMAGE` AS `GMAGE`,
                                  `t1`.`GMPROVIDEDDATE` AS `GMPROVIDEDDATE`,
                                  `t1`.`GMTYPE` AS `GMTYPE`,
                                  `t1`.`GMDONOR` AS `GMDONOR`,
                                  `t1`.`GMORG` AS `GMORG`,
                                  `t1`.`GMPROJECT` AS `GMPROJECT`,
                                  `t1`.`GMTSP` AS `GMTSP`,
                                  `t1`.`GMPLACE` AS `GMPLACE`,
                                  `t1`.`GMVILLAGE` AS `GMVILLAGE`,
                                  `t1`.`GMPROVIDERNAME` AS `GMPROVIDERNAME`,
                                  `t1`.`GMPROVIDERPOSITION` AS `GMPROVIDERPOSITION`,
                                  `t1`.`GMUSRLOGIN` AS `GMUSRLOGIN`,
                                  `t1`.`GMWT` AS `GMWT`,
                                  `t1`.`GMHT` AS `GMHT`,
                                  `t1`.`GMBP` AS `GMBP`,
                                  `t1`.`GMPR` AS `GMPR`,
                                  `t1`.`GMRR` AS `GMRR`,
                                  `t1`.`GMTEMP` AS `GMTEMP`,
                                  `t1`.`GMP` AS `GMP`,
                                  `t1`.`GMA` AS `GMA`,
                                  `t1`.`GMHE` AS `GMHE`,
                                  `t1`.`GMGMTYPE` AS `GMGMTYPE`,
                                  `t1`.`GMPREG` AS `GMPREG`,
                                  `t1`.`GMLAB` AS `GMLAB`,
                                  `t1`.`GMOTHERDX` AS `GMOTHERDX`,
                                  `t1`.`GMDX1` AS `GMDX1`,
                                  `t1`.`GMDX2` AS `GMDX2`,
                                  `t1`.`GMDX3` AS `GMDX3`,
                                  `t1`.`GMCOMPLAINT` AS `GMCOMPLAINT`,
                                  `t1`.`GMPROCEDURE` AS `GMPROCEDURE`,
                                  `t1`.`GMTX` AS `GMTX`,
                                  `t1`.`GMOUTCOME` AS `GMOUTCOME`,
                                  `t1`.`GMREFTO` AS `GMREFTO`,
                                  `t1`.`GMREFTOOTHER` AS `GMREFTOOTHER`,
                                  `t1`.`GMREFREASON` AS `GMREFREASON`,
                                  `t1`.`GMDEATHREASON` AS `GMDEATHREASON`,
                                  `t1`.`GMAGEUNIT` AS `GMAGEUNIT`,
                                  `t1`.`GMSS` AS `GMSS`,
                                  `t1`.`GMPE` AS `GMPE`,
                                  `t1`.`GMTEMPUNIT` AS `GMTEMPUNIT`,
                                  `t1`.`GMHEPB` AS `GMHEPB`,
                                  `t1`.`GMCLNID` AS `GMCLNID`,
                                  `t1`.`GMINSERT` AS `GMINSERT`,
                                  `t1`.`GMUPDATE` AS `GMUPDATE`,
                                  `t1`.`GMSTATUS` AS `GMSTATUS`,`t1`.`GMLATE` AS `GMLATE`,
                                  `t1`.`GMSYNC` AS `GMSYNC`,
                                  `t1`.`GMREMARK` AS `GMREMARK`,
                                  `t1`.`GMMUAC` AS `GMMUAC`,
                                  `t1`.`GMZSCORE` AS `GMZSCORE`,
                                  `t1`.`GMDXSTATUS` AS `GMDXSTATUS`,
                                  `t1`.`GMMIGRANT` AS `GMMIGRANT`,
                                  `t1`.`GMIDP` AS `GMIDP`,
                                  `t1`.`GMDSEE` AS `GMDSEE`,
                                  `t1`.`GMDHEAR` AS `GMDHEAR`,
                                  `t1`.`GMDWALK` AS `GMDWALK`,
                                  `t1`.`GMDREMBR` AS `GMDREMBR`,
                                  `t1`.`GMDWASH` AS `GMDWASH`,
                                  `t1`.`GMDCOMMU` AS `GMDCOMMU`,
                                  `t1`.`GMLACMOTHER` AS `GMLACMOTHER`,
                                  `t1`.`GMDISABILITY` AS `GMDISABILITY`,
                                  `t1`.`GMDIARRHOEA` AS `GMDIARRHOEA`,
                                  `t1`.`GMPNEUMONIA` AS `GMPNEUMONIA`,
                                  (
                                    case
                                      when (`t1`.`GMDX1` = `diag1`.`DXCODE`) then `diag1`.`DIAGNOSIS`
                                      else ''
                                    end
                                  ) AS `Dx1`
                                from
                                  (
                                    (
                                      select
                                        `a`.`id` AS `id`,
                                        `a`.`GMREGID` AS `GMREGID`,
                                        `a`.`GMAGE` AS `GMAGE`,
                                        `a`.`GMPROVIDEDDATE` AS `GMPROVIDEDDATE`,
                                        `a`.`GMTYPE` AS `GMTYPE`,
                                        `a`.`GMDONOR` AS `GMDONOR`,
                                        `a`.`GMORG` AS `GMORG`,
                                        `a`.`GMPROJECT` AS `GMPROJECT`,
                                        `a`.`GMTSP` AS `GMTSP`,
                                        `a`.`GMPLACE` AS `GMPLACE`,
                                        `a`.`GMVILLAGE` AS `GMVILLAGE`,
                                        `a`.`GMPROVIDERNAME` AS `GMPROVIDERNAME`,
                                        `a`.`GMPROVIDERPOSITION` AS `GMPROVIDERPOSITION`,
                                        `a`.`GMUSRLOGIN` AS `GMUSRLOGIN`,
                                        `a`.`GMWT` AS `GMWT`,
                                        `a`.`GMHT` AS `GMHT`,
                                        `a`.`GMBP` AS `GMBP`,
                                        `a`.`GMPR` AS `GMPR`,
                                        `a`.`GMRR` AS `GMRR`,
                                        `a`.`GMTEMP` AS `GMTEMP`,
                                        `a`.`GMP` AS `GMP`,
                                        `a`.`GMA` AS `GMA`,
                                        `a`.`GMHE` AS `GMHE`,
                                        `a`.`GMGMTYPE` AS `GMGMTYPE`,
                                        `a`.`GMPREG` AS `GMPREG`,
                                        `a`.`GMLAB` AS `GMLAB`,
                                        `a`.`GMOTHERDX` AS `GMOTHERDX`,
                                        `a`.`GMDX1` AS `GMDX1`,
                                        `a`.`GMDX2` AS `GMDX2`,
                                        `a`.`GMDX3` AS `GMDX3`,
                                        `a`.`GMCOMPLAINT` AS `GMCOMPLAINT`,
                                        `a`.`GMPROCEDURE` AS `GMPROCEDURE`,
                                        `a`.`GMTX` AS `GMTX`,
                                        `a`.`GMOUTCOME` AS `GMOUTCOME`,
                                        `a`.`GMREFTO` AS `GMREFTO`,
                                        `a`.`GMREFTOOTHER` AS `GMREFTOOTHER`,
                                        `a`.`GMREFREASON` AS `GMREFREASON`,
                                        `a`.`GMDEATHREASON` AS `GMDEATHREASON`,
                                        `a`.`GMAGEUNIT` AS `GMAGEUNIT`,
                                        `a`.`GMSS` AS `GMSS`,
                                        `a`.`GMPE` AS `GMPE`,
                                        `a`.`GMTEMPUNIT` AS `GMTEMPUNIT`,
                                        `a`.`GMHEPB` AS `GMHEPB`,
                                        `a`.`GMCLNID` AS `GMCLNID`,
                                        `a`.`GMINSERT` AS `GMINSERT`,
                                        `a`.`GMUPDATE` AS `GMUPDATE`,
                                        `a`.`GMSTATUS` AS `GMSTATUS`,`a`.`GMLATE` AS `GMLATE`,
                                        `a`.`GMSYNC` AS `GMSYNC`,
                                        `a`.`GMREMARK` AS `GMREMARK`,
                                        `a`.`GMMUAC` AS `GMMUAC`,
                                        `a`.`GMZSCORE` AS `GMZSCORE`,
                                        `a`.`GMDXSTATUS` AS `GMDXSTATUS`,
                                        `a`.`GMMIGRANT` AS `GMMIGRANT`,
                                        `a`.`GMIDP` AS `GMIDP`,
                                        `a`.`GMDSEE` AS `GMDSEE`,
                                        `a`.`GMDHEAR` AS `GMDHEAR`,
                                        `a`.`GMDWALK` AS `GMDWALK`,
                                        `a`.`GMDREMBR` AS `GMDREMBR`,
                                        `a`.`GMDWASH` AS `GMDWASH`,
                                        `a`.`GMDCOMMU` AS `GMDCOMMU`,
                                        `a`.`GMLACMOTHER` AS `GMLACMOTHER`,
                                        `a`.`GMDISABILITY` AS `GMDISABILITY`,
                                        `a`.`GMDIARRHOEA` AS `GMDIARRHOEA`,
                                        `a`.`GMPNEUMONIA` AS `GMPNEUMONIA`
                                      from
                                        (
                                          `devfacility`.`TBL_GM` `a`
                                          left join `devfacility`.`TBL_DIAGNOSIS` `diag` on (
                                            (
                                              (`a`.`GMDX1` = `diag`.`DXCODE`)
                                              or (`a`.`GMDX2` = `diag`.`DXCODE`)
                                              or (`a`.`GMDX3` = `diag`.`DXCODE`)
                                            )
                                          )
                                        )
                                      where
                                        (`a`.`GMSTATUS` < 3)
                                    ) `t1`
                                    left join `devfacility`.`TBL_DIAGNOSIS` `diag1` on ((`t1`.`GMDX1` = `diag1`.`DXCODE`))
                                  )
                              ) `t2`
                              left join `devfacility`.`TBL_DIAGNOSIS` `diag2` on ((`t2`.`GMDX2` = `diag2`.`DXCODE`))
                            )
                        ) `t3`
                        left join `devfacility`.`TBL_DIAGNOSIS` `diag3` on ((`t3`.`GMDX3` = `diag3`.`DXCODE`))
                      )
                      left join `devfacility`.`TBL_REG` `reg` on ((`t3`.`GMREGID` = `reg`.`REGID`))
                    )
                    left join `devfacility`.`TBL_VILLAGE` `v` on ((`t3`.`GMVILLAGE` = `v`.`VILLAGE_CODE`))
                  )
                  left join `devfacility`.`TBL_TOWNSHIP` `tsp` on ((`t3`.`GMTSP` = `tsp`.`TSP_ID`))
                )
                left join `devfacility`.`TBL_CLINIC` `cln` on ((`t3`.`GMCLNID` = `cln`.`CLN_ID`))
              )
              left join `devfacility`.`TBL_PROJECT` `pro` on ((`t3`.`GMPROJECT` = `pro`.`PROJECT_ID`))
            )
            left join `devfacility`.`TBL_ORG` `org` on ((`t3`.`GMORG` = `org`.`ORG_ID`))
          )
      ) `t`
  ) `tt`
group by
  `tt`.`id`,
  `tt`.`RegId`