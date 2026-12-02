CREATE OR REPLACE VIEW `VIEW_RH` AS
select
  `t`.`orgName` AS `ORGNAME`,
  `t`.`RHREGID` AS `RegId`,
  `t`.`regName` AS `PatientName`,
  `t`.`clnname` AS `ClinicName`,
  `t`.`tspName` AS `TownshipName`,
  `t`.`villageName` AS `villageName`,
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
  `t`.`RHPROVIDEDDATE` AS `ProvidedDate`,(case when (ifnull(`t`.`RHLATE`,0) = 1) then 'Yes' else 'No' end) AS `Late`,
  (
    case `t`.`RHPLACE`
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
    case `t`.`RHPROVIDERPOSITION`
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
  ) AS `ProviderPosition`,
  (
    case
      when (`t`.`RHWT` = 999) then ''
      when (`t`.`RHWT` = 999.9) then ''
      when (`t`.`RHWT` = NULL) then ''
      else `t`.`RHWT`
    end
  ) AS `Wt`,
  (
    case
      when (`t`.`RHWT` = 999) then ''
      when (`t`.`RHWT` = 999.9) then ''
      when (`t`.`RHHT` = NULL) then ''
      else `t`.`RHHT`
    end
  ) AS `Ht`,
  (
    case `t`.`RHBP`
      when NULL then ''
      when 999 then ''
      else `t`.`RHBP`
    end
  ) AS `BP`,
  (
    case `t`.`RHPR`
      when 999 then ''
      when 999.9 then ''
      when NULL then ''
      else `t`.`RHPR`
    end
  ) AS `PR`,
  (
    case `t`.`RHRR`
      when 999 then ''
      when 999.9 then ''
      when NULL then ''
      else `t`.`RHRR`
    end
  ) AS `RR`,
  (
    case `t`.`RHTEMP`
      when 999 then ''
      when 999.9 then ''
      when NULL then ''
      else `t`.`RHTEMP`
    end
  ) AS `Temp`,
  (
    case `t`.`RHTEMP`
      when 999 then ''
      when 999.9 then ''
      else (
        case `t`.`RHTEMPUNIT`
          when 1 then 'Fahrenheit'
          when 2 then 'Celsius'
          when 999 then ''
          when NULL then ''
          else `t`.`RHTEMPUNIT`
        end
      )
    end
  ) AS `TempUnit`,
  (
    case `t`.`RHP`
      when 1 then 'Yes'
      when 2 then 'No'
      else ''
    end
  ) AS `Pregnancy`,
  (
    case `t`.`RHP`
      when 999 then ''
      when 999.9 then ''
      when NULL then ''
      else `t`.`RHP`
    end
  ) AS `P`,
  (
    case `t`.`RHA`
      when 999 then ''
      when 999.9 then ''
      when NULL then ''
      else `t`.`RHA`
    end
  ) AS `A`,
  (
    case `t`.`RHPAC`
      when 1 then 'Complete'
      when 2 then 'Incomplete'
      when 3 then 'Threaten'
      when 4 then 'Missed'
      when 5 then 'Inevitable'
      when 999 then ''
      when NULL then ''
      else ''
    end
  ) AS `PAC`,
  (
    case `t`.`RHDXOTHER`
      when 'null' then ''
      when NULL then ''
      else `t`.`RHDXOTHER`
    end
  ) AS `OtherDiagnosis`,
  (
    case `t`.`RHPROCEDURE`
      when 'null' then ''
      when NULL then ''
      else `t`.`RHPROCEDURE`
    end
  ) AS `PROCEDURE`,
  (
    case `t`.`RHTX`
      when 'null' then ''
      when NULL then ''
      else `t`.`RHTX`
    end
  ) AS `Treatment`,
  (
    case `t`.`RHLAB`
      when 1 then 'Yes'
      when 0 then 'No'
      else ''
    end
  ) AS `Lab`,
  (
    case `t`.`RHOUTCOME`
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
    case `t`.`RHREFTO`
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
  ) AS `Refto`,
  (
    case `t`.`RHREFREASON`
      when 'null' then ''
      when NULL then ''
      else `t`.`RHREFREASON`
    end
  ) AS `Refreason`,
  (
    case `t`.`RHREFTOOTHER`
      when 'null' then ''
      when NULL then ''
      else `t`.`RHREFTOOTHER`
    end
  ) AS `ReferraltoOther`,
  (
    case `t`.`RHDEATHREASON`
      when 'null' then ''
      when NULL then ''
      else `t`.`RHDEATHREASON`
    end
  ) AS `Deathreason`,
  (
    case `t`.`RHREMARK`
      when 'null' then ''
      when NULL then ''
      else `t`.`RHREMARK`
    end
  ) AS `ErrorCommentRemark`,
  (
    case `t`.`RHLACMOTHER`
      when 1 then 'Yes'
      when 2 then 'No'
      when 999 then ''
      else ''
    end
  ) AS `LactatingMother`,
  (
    case `t`.`RHMIGRANT`
      when 1 then 'Yes'
      when 2 then 'No'
      when 999 then ''
      else ''
    end
  ) AS `MigrantWorker`,
  (
    case `t`.`RHIDP`
      when 1 then 'Yes'
      when 2 then 'No'
      when 999 then ''
      else ''
    end
  ) AS `IDP`,
  (
    case `t`.`RHDSEE`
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
    case `t`.`RHDHEAR`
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
    case `t`.`RHDWALK`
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
    case `t`.`RHDREMBR`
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
    case `t`.`RHDWASH`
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
    case `t`.`RHDCOMMU`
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
    case `t`.`RHDISABILITY`
      when 1 then 'Yes'
      when 2 then 'No'
      when 999 then ''
      else ''
    end
  ) AS `Disability`,
  (
    case `t`.`RHVIAR`
      when 1 then 'Positive'
      when 2 then 'Negative'
      when 999 then ''
      else ''
    end
  ) AS `VIAResult`,
  date_format(`t`.`RHINSERT`, '%Y-%m-%d %H:%i:%s') AS `InsertDate`,
  date_format(`t`.`RHUPDATE`, '%Y-%m-%d %H:%i:%s') AS `ModifyDate`,
  `t`.`RHCLNID` AS `clnId`,
  `t`.`RHTSP` AS `tspId`,
  `t`.`RHVILLAGE` AS `Villagecode`,
  `t`.`RHPROJECT` AS `ProjID`,
  `t`.`RHORG` AS `org`,
  `t`.`RHUSRLOGIN` AS `username`
from
  (
    select
      `tt`.`id` AS `id`,
      `tt`.`RHREGID` AS `RHREGID`,
      `tt`.`RHPROVIDEDDATE` AS `RHPROVIDEDDATE`,
      `tt`.`RHTYPE` AS `RHTYPE`,
      `tt`.`RHDONOR` AS `RHDONOR`,
      `tt`.`RHORG` AS `RHORG`,
      `tt`.`RHPROJECT` AS `RHPROJECT`,
      `tt`.`RHTSP` AS `RHTSP`,
      `tt`.`RHPLACE` AS `RHPLACE`,
      `tt`.`RHVILLAGE` AS `RHVILLAGE`,
      `tt`.`RHPROVIDERNAME` AS `RHPROVIDERNAME`,
      `tt`.`RHPROVIDERPOSITION` AS `RHPROVIDERPOSITION`,
      `tt`.`RHWT` AS `RHWT`,
      `tt`.`RHHT` AS `RHHT`,
      `tt`.`RHBP` AS `RHBP`,
      `tt`.`RHPR` AS `RHPR`,
      `tt`.`RHRR` AS `RHRR`,
      `tt`.`RHTEMP` AS `RHTEMP`,
      `tt`.`RHPREG` AS `RHPREG`,
      `tt`.`RHLAB` AS `RHLAB`,
      `tt`.`RHPAC` AS `RHPAC`,
      `tt`.`RHGVB` AS `RHGVB`,
      `tt`.`RHDXOTHER` AS `RHDXOTHER`,
      `tt`.`RHPROCEDURE` AS `RHPROCEDURE`,
      `tt`.`RHTX` AS `RHTX`,
      `tt`.`RHOUTCOME` AS `RHOUTCOME`,
      `tt`.`RHDEATHREASON` AS `RHDEATHREASON`,
      `tt`.`RHREFTO` AS `RHREFTO`,
      `tt`.`RHINSERT` AS `RHINSERT`,
      `tt`.`RHP` AS `RHP`,
      `tt`.`RHA` AS `RHA`,
      `tt`.`RHHE` AS `RHHE`,
      `tt`.`RHAGE` AS `RHAGE`,
      `tt`.`RHAGEUNIT` AS `RHAGEUNIT`,
      `tt`.`RHTEMPUNIT` AS `RHTEMPUNIT`,
      `tt`.`RHCLNID` AS `RHCLNID`,
      `tt`.`RHREFREASON` AS `RHREFREASON`,
      `tt`.`RHUSRLOGIN` AS `RHUSRLOGIN`,
      `tt`.`RHUPDATE` AS `RHUPDATE`,
      `tt`.`RHSTATUS` AS `RHSTATUS`,`tt`.`RHLATE` AS `RHLATE`,
      `tt`.`RHSYNC` AS `RHSYNC`,
      `tt`.`RHREMARK` AS `RHREMARK`,
      `tt`.`RHCHEIFCOMPLAIN` AS `RHCHEIFCOMPLAIN`,
      `tt`.`RHREFTOOTHER` AS `RHREFTOOTHER`,
      `tt`.`RHMIGRANT` AS `RHMIGRANT`,
      `tt`.`RHIDP` AS `RHIDP`,
      `tt`.`RHDSEE` AS `RHDSEE`,
      `tt`.`RHDHEAR` AS `RHDHEAR`,
      `tt`.`RHDWALK` AS `RHDWALK`,
      `tt`.`RHDREMBR` AS `RHDREMBR`,
      `tt`.`RHDWASH` AS `RHDWASH`,
      `tt`.`RHDCOMMU` AS `RHDCOMMU`,
      `tt`.`RHLACMOTHER` AS `RHLACMOTHER`,
      `tt`.`RHDISABILITY` AS `RHDISABILITY`,
      `tt`.`RHVIAR` AS `RHVIAR`,
      `b`.`REGAGE` AS `regAge`,
      `b`.`REGAGEUNIT` AS `regAgeUnit`,
      `b`.`REGDATE` AS `regDate`,
      (
        (
          to_days(`tt`.`RHPROVIDEDDATE`) - to_days(`b`.`REGDATE`)
        ) + (`b`.`REGAGE` * `b`.`REGAGEUNIT`)
      ) AS `ageinday`,
      `b`.`REGSEX` AS `regSex`,
      `b`.`REGNAME` AS `regName`,
      `org`.`ORG_NAME` AS `orgName`,
      `cln`.`CLN_NAME` AS `clnname`,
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
                    select
                      `a`.`id` AS `id`,
                      `a`.`RHREGID` AS `RHREGID`,
                      `a`.`RHPROVIDEDDATE` AS `RHPROVIDEDDATE`,
                      `a`.`RHTYPE` AS `RHTYPE`,
                      `a`.`RHDONOR` AS `RHDONOR`,
                      `a`.`RHORG` AS `RHORG`,
                      `a`.`RHPROJECT` AS `RHPROJECT`,
                      `a`.`RHTSP` AS `RHTSP`,
                      `a`.`RHPLACE` AS `RHPLACE`,
                      `a`.`RHVILLAGE` AS `RHVILLAGE`,
                      `a`.`RHPROVIDERNAME` AS `RHPROVIDERNAME`,
                      `a`.`RHPROVIDERPOSITION` AS `RHPROVIDERPOSITION`,
                      `a`.`RHWT` AS `RHWT`,
                      `a`.`RHHT` AS `RHHT`,
                      `a`.`RHBP` AS `RHBP`,
                      `a`.`RHPR` AS `RHPR`,
                      `a`.`RHRR` AS `RHRR`,
                      `a`.`RHTEMP` AS `RHTEMP`,
                      `a`.`RHPREG` AS `RHPREG`,
                      `a`.`RHLAB` AS `RHLAB`,
                      `a`.`RHPAC` AS `RHPAC`,
                      `a`.`RHGVB` AS `RHGVB`,
                      `a`.`RHDXOTHER` AS `RHDXOTHER`,
                      `a`.`RHPROCEDURE` AS `RHPROCEDURE`,
                      `a`.`RHTX` AS `RHTX`,
                      `a`.`RHOUTCOME` AS `RHOUTCOME`,
                      `a`.`RHDEATHREASON` AS `RHDEATHREASON`,
                      `a`.`RHREFTO` AS `RHREFTO`,
                      `a`.`RHINSERT` AS `RHINSERT`,
                      `a`.`RHP` AS `RHP`,
                      `a`.`RHA` AS `RHA`,
                      `a`.`RHHE` AS `RHHE`,
                      `a`.`RHAGE` AS `RHAGE`,
                      `a`.`RHAGEUNIT` AS `RHAGEUNIT`,
                      `a`.`RHTEMPUNIT` AS `RHTEMPUNIT`,
                      `a`.`RHCLNID` AS `RHCLNID`,
                      `a`.`RHREFREASON` AS `RHREFREASON`,
                      `a`.`RHUSRLOGIN` AS `RHUSRLOGIN`,
                      `a`.`RHUPDATE` AS `RHUPDATE`,
                      `a`.`RHSTATUS` AS `RHSTATUS`,`a`.`RHLATE` AS `RHLATE`,
                      `a`.`RHSYNC` AS `RHSYNC`,
                      `a`.`RHREMARK` AS `RHREMARK`,
                      `a`.`RHCHEIFCOMPLAIN` AS `RHCHEIFCOMPLAIN`,
                      `a`.`RHREFTOOTHER` AS `RHREFTOOTHER`,
                      `a`.`RHMIGRANT` AS `RHMIGRANT`,
                      `a`.`RHIDP` AS `RHIDP`,
                      `a`.`RHDSEE` AS `RHDSEE`,
                      `a`.`RHDHEAR` AS `RHDHEAR`,
                      `a`.`RHDWALK` AS `RHDWALK`,
                      `a`.`RHDREMBR` AS `RHDREMBR`,
                      `a`.`RHDWASH` AS `RHDWASH`,
                      `a`.`RHDCOMMU` AS `RHDCOMMU`,
                      `a`.`RHLACMOTHER` AS `RHLACMOTHER`,
                      `a`.`RHDISABILITY` AS `RHDISABILITY`,
                      `a`.`RHVIAR` AS `RHVIAR`
                    from
                      `devfacility`.`TBL_RH` `a`
                    where
                      (`a`.`RHSTATUS` < 3)
                  ) `tt`
                  left join `devfacility`.`TBL_REG` `b` on ((`tt`.`RHREGID` = `b`.`REGID`))
                )
                left join `devfacility`.`TBL_VILLAGE` `v` on ((`tt`.`RHVILLAGE` = `v`.`VILLAGE_CODE`))
              )
              left join `devfacility`.`TBL_TOWNSHIP` `tsp` on ((`tt`.`RHTSP` = `tsp`.`TSP_ID`))
            )
            left join `devfacility`.`TBL_CLINIC` `cln` on ((`tt`.`RHCLNID` = `cln`.`CLN_ID`))
          )
          left join `devfacility`.`TBL_PROJECT` `pro` on ((`tt`.`RHPROJECT` = `pro`.`PROJECT_ID`))
        )
        left join `devfacility`.`TBL_ORG` `org` on ((`tt`.`RHORG` = `org`.`ORG_ID`))
      )
  ) `t`