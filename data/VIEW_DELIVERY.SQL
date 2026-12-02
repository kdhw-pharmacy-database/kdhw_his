CREATE OR REPLACE VIEW `VIEW_DELIVERY` AS 
select
  `t`.`orgName` AS `orgName`,
  `t`.`DELIREGID` AS `RegId`,
  `t`.`regName` AS `PatientName`,
  `t`.`clnName` AS `ClinicName`,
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
      when (`t`.`ageinday` >= 30) then 'Month'
      else 'Day'
    end
  ) AS `AgeUnit`,
  `t`.`DELIPROVIDEDDATE` AS `ProvidedDate`,(case when (ifnull(`t`.`DELILATE`,0) = 1) then 'Yes' else 'No' end) AS `Late`,
  (
    case `t`.`DELIPLACE`
      when 1 then 'Clinic'
      when 2 then 'Outreach'
      when 5 then 'Other'
      when 6 then 'Secondary Care'
      when 7 then 'Hospital'
      else 'Outreach'
    end
  ) AS `ProvidedPlace`,
  (
    case `t`.`DELIPROVIDERPOSITION`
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
      when (`t`.`DELIMCOMPLICATION` is null) then ''
      else `t`.`DELIMCOMPLICATION`
    end
  ) AS `MComplication`,
  (
    case
      when (`t`.`DELIMPROCEDURE` is null) then ''
      else `t`.`DELIMPROCEDURE`
    end
  ) AS `MProcedure`,
  (
    case `t`.`DELIMTX`
      when 'null' then ''
      when NULL then ''
      else `t`.`DELIMTX`
    end
  ) AS `MaternalTreatment`,
  (
    case `t`.`DELIDELITYPE`
      when 1 then 'NSVD'
      when 2 then 'Breech'
      when 3 then 'Vacuum'
      when 4 then 'LSCS'
      when 5 then 'Forcep'
      else ''
    end
  ) AS `TypeofDelivery`,
  - (
    - (
      (
        case `t`.`DELIGP`
          when 999 then ''
          when 999.9 then ''
          when NULL then ''
          else `t`.`DELIGP`
        end
      )
    )
  ) AS `GP`,
  (
    case `t`.`DELIG`
      when 999 then ''
      when 999.9 then ''
      when NULL then ''
      else `t`.`DELIG`
    end
  ) AS `G`,
  (
    case `t`.`DELIP`
      when 999 then ''
      when 999.9 then ''
      when NULL then ''
      else `t`.`DELIP`
    end
  ) AS `P`,
  (
    case `t`.`DELIA`
      when 999 then ''
      when 999.9 then ''
      when NULL then ''
      else `t`.`DELIA`
    end
  ) AS `A`,
  - (
    - (
      (
        case `t`.`DELIEPI`
          when 1 then 'Yes'
          when 2 then 'No'
          when 999 then ''
          when NULL then ''
          when 0 then ''
          else ''
        end
      )
    )
  ) AS `Epi`,
  - (
    - (
      (
        case `t`.`DELIDEFECT`
          when 1 then 'Yes'
          when 2 then 'No'
          when 999 then ''
          when NULL then ''
          when 0 then ''
          else ''
        end
      )
    )
  ) AS `DeliDefect`,
  (
    case `t`.`DELILAB`
      when 1 then 'Yes'
      when 0 then 'No'
      else ''
    end
  ) AS `Lab`,
  (
    case `t`.`DELIMOUTCOME`
      when 1 then 'OPD'
      when 2 then 'IPD'
      when 3 then 'Referral'
      when 4 then 'Death'
      when 5 then 'Discharge'
      when 0 then ''
      when 999 then ''
      else ''
    end
  ) AS `MotherOutcome`,
  (
    case `t`.`DELIMREFTO`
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
  ) AS `MRefto`,
  (
    case `t`.`DELIMREFREASON`
      when 'null' then ''
      when NULL then ''
      else `t`.`DELIMREFREASON`
    end
  ) AS `MRefreason`,
  (
    case `t`.`DELIMDEATHREASON`
      when 'null' then ''
      when NULL then ''
      else `t`.`DELIMDEATHREASON`
    end
  ) AS `MDeathreason`,
  (
    case `t`.`DELIANSELFREP`
      when 999 then ''
      when 999.9 then ''
      when NULL then ''
      else `t`.`DELIANSELFREP`
    end
  ) AS `ANSelfRep`,
  (
    case `t`.`DELIBOUTCOME`
      when 1 then 'OPD'
      when 2 then 'IPD'
      when 3 then 'Referral'
      when 4 then 'Death'
      when 5 then 'Discharge'
      when 0 then ''
      when 999 then ''
      else ''
    end
  ) AS `BabyOutcome`,
  (
    case `t`.`DELIBDELIOUTCOME`
      when 1 then 'StillBirth'
      when 2 then 'LiveBirth'
      when 3 then 'Preterm'
      when 4 then 'IUGR'
      when 0 then ''
      when 999 then ''
      else ''
    end
  ) AS `BDeliOutcome`,
  (
    case `t`.`DELIBREFTO`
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
  ) AS `BRefto`,
  (
    case `t`.`DELIBREFREASON`
      when 'null' then ''
      when NULL then ''
      else `t`.`DELIBREFREASON`
    end
  ) AS `BRefreason`,
  (
    case `t`.`DELIBDEATHREASON`
      when 'null' then ''
      when NULL then ''
      else `t`.`DELIBDEATHREASON`
    end
  ) AS `BDeathreason`,
  - (
    - (
      (
        case
          when (`t`.`DELITEMP` = 999) then ''
          when (`t`.`DELITEMP` = 999.9) then ''
          when (`t`.`DELITEMP` = NULL) then ''
          else `t`.`DELITEMP`
        end
      )
    )
  ) AS `Temp`,
  - (
    - (
      (
        case `t`.`DELITEMP`
          when 999.9 then ''
          else (
            case `t`.`DELITEMPUNIT`
              when 1 then 'Fahrenheit'
              when 2 then 'Celsius'
              when 999 then ''
              when NULL then ''
              else `t`.`DELITEMPUNIT`
            end
          )
        end
      )
    )
  ) AS `TempUnit`,
  (
    case
      when (`t`.`DELIBSEX1` = 999) then ''
      when (`t`.`DELIBSEX1` = 999.9) then ''
      when (`t`.`DELIBSEX1` = NULL) then ''
      when (`t`.`DELIBSEX1` = 1) then 'Male'
      when (`t`.`DELIBSEX1` = 2) then 'Female'
      else ''
    end
  ) AS `BSex1`,
  (
    case
      when (`t`.`DELIBSEX2` = 999) then ''
      when (`t`.`DELIBSEX2` = 999.9) then ''
      when (`t`.`DELIBSEX2` = NULL) then ''
      when (`t`.`DELIBSEX2` = 1) then 'Male'
      when (`t`.`DELIBSEX2` = 2) then 'Female'
      else ''
    end
  ) AS `BSex2`,
  (
    case
      when (`t`.`DELIBSEX3` = 999) then ''
      when (`t`.`DELIBSEX3` = 999.9) then ''
      when (`t`.`DELIBSEX3` = NULL) then ''
      when (`t`.`DELIBSEX3` = 1) then 'Male'
      when (`t`.`DELIBSEX3` = 2) then 'Female'
      else ''
    end
  ) AS `BSex3`,
  (
    case
      when (`t`.`DELIBWT1` = 999) then ''
      when (`t`.`DELIBWT1` = 999.9) then ''
      when (`t`.`DELIBWT1` = NULL) then ''
      else `t`.`DELIBWT1`
    end
  ) AS `BWt1`,
  (
    case
      when (`t`.`DELIBWT2` = 999) then ''
      when (`t`.`DELIBWT2` = 999.9) then ''
      when (`t`.`DELIBWT2` = NULL) then ''
      else `t`.`DELIBWT2`
    end
  ) AS `BWt2`,
  (
    case
      when (`t`.`DELIBWT3` = 999) then ''
      when (`t`.`DELIBWT3` = 999.9) then ''
      when (`t`.`DELIBWT3` = NULL) then ''
      else `t`.`DELIBWT3`
    end
  ) AS `BWt3`,
  (
    case `t`.`DELIBBF1`
      when 1 then 'Yes'
      when 2 then 'No'
      when 999 then ''
      when 999.9 then ''
      when NULL then ''
      when 0 then ''
      else ''
    end
  ) AS `BBF1`,
  (
    case `t`.`DELIBBF2`
      when 1 then 'Yes'
      when 2 then 'No'
      when 999 then ''
      when 999.9 then ''
      when NULL then ''
      when 0 then ''
      else ''
    end
  ) AS `BBF2`,
  (
    case `t`.`DELIBBF3`
      when 1 then 'Yes'
      when 2 then 'No'
      when 999 then ''
      when 999.9 then ''
      when NULL then ''
      when 0 then ''
      else ''
    end
  ) AS `BBF3`,
  - (
    - (
      (
        case `t`.`DELIBCCUT2`
          when 1 then 'Yes'
          when 2 then 'No'
          when 999 then ''
          when 999.9 then ''
          when NULL then ''
          when 0 then ''
          else ''
        end
      )
    )
  ) AS `BCCut2`,
  - (
    - (
      (
        case `t`.`DELIBCCUT3`
          when 1 then 'Yes'
          when 2 then 'No'
          when 999 then ''
          when 999.9 then ''
          when NULL then ''
          when 0 then ''
          else ''
        end
      )
    )
  ) AS `BCCut3`,
  (
    case `t`.`DELIREMARK`
      when 'null' then ''
      when NULL then ''
      else `t`.`DELIREMARK`
    end
  ) AS `ErrorCommentRemark`,
  (
    case `t`.`DELIMIGRANT`
      when 1 then 'Yes'
      when 2 then 'No'
      else ''
    end
  ) AS `MigrantWorker`,
  (
    case `t`.`DELIIDP`
      when 1 then 'Yes'
      when 2 then 'No'
      else ''
    end
  ) AS `IDP`,
  (
    case `t`.`DELIDSEE`
      when 1 then 'No difficulty'
      when 2 then 'Some difficulties'
      when 3 then 'A lot of difficulties'
      when 4 then 'Cannot do it at all'
      when 9 then 'NA'
      else ''
    end
  ) AS `DSee`,
  (
    case `t`.`DELIDHEAR`
      when 1 then 'No difficulty'
      when 2 then 'Some difficulties'
      when 3 then 'A lot of difficulties'
      when 4 then 'Cannot do it at all'
      when 9 then 'NA'
      else ''
    end
  ) AS `DHear`,
  (
    case `t`.`DELIDWALK`
      when 1 then 'No difficulty'
      when 2 then 'Some difficulties'
      when 3 then 'A lot of difficulties'
      when 4 then 'Cannot do it at all'
      when 9 then 'NA'
      else ''
    end
  ) AS `DWalk`,
  (
    case `t`.`DELIDREMBR`
      when 1 then 'No difficulty'
      when 2 then 'Some difficulties'
      when 3 then 'A lot of difficulties'
      when 4 then 'Cannot do it at all'
      when 9 then 'NA'
      else ''
    end
  ) AS `DRemember`,
  (
    case `t`.`DELIDWASH`
      when 1 then 'No difficulty'
      when 2 then 'Some difficulties'
      when 3 then 'A lot of difficulties'
      when 4 then 'Cannot do it at all'
      when 9 then 'NA'
      else ''
    end
  ) AS `DWash`,
  (
    case `t`.`DELIDCOMMU`
      when 1 then 'No difficulty'
      when 2 then 'Some difficulties'
      when 3 then 'A lot of difficulties'
      when 4 then 'Cannot do it at all'
      when 9 then 'NA'
      else ''
    end
  ) AS `DCommunication`,
  (
    case `t`.`DELIDISABILITY`
      when 1 then 'Yes'
      when 2 then 'No'
      else ''
    end
  ) AS `Disability`,
  date_format(`t`.`DELIINSERT`, '%Y-%m-%d %H:%i:%s') AS `InsertDate`,
  date_format(`t`.`DELIUPDATE`, '%Y-%m-%d %H:%i:%s') AS `ModifyDate`,
  `t`.`DELICLNID` AS `clnId`,
  `t`.`DELITSP` AS `tspId`,
  `t`.`DELIVILLAGE` AS `Villagecode`,
  `t`.`DELIPROJECT` AS `ProjID`,
  `t`.`DELIORG` AS `org`,
  `t`.`DELIUSRLOGIN` AS `username`
from
  (
    select
      `tt`.`id` AS `id`,
      `tt`.`DELIREGID` AS `DELIREGID`,
      `tt`.`DELIPROVIDEDDATE` AS `DELIPROVIDEDDATE`,
      `tt`.`DELIDONOR` AS `DELIDONOR`,
      `tt`.`DELIORG` AS `DELIORG`,
      `tt`.`DELIPROJECT` AS `DELIPROJECT`,
      `tt`.`DELITSP` AS `DELITSP`,
      `tt`.`DELIVILLAGE` AS `DELIVILLAGE`,
      `tt`.`DELIPROVIDERNAME` AS `DELIPROVIDERNAME`,
      `tt`.`DELIPROVIDERPOSITION` AS `DELIPROVIDERPOSITION`,
      `tt`.`DELIUSRLOGIN` AS `DELIUSRLOGIN`,
      `tt`.`DELIDEFECTOTHER` AS `DELIDEFECTOTHER`,
      `tt`.`DELIMCOMPLICATION` AS `DELIMCOMPLICATION`,
      `tt`.`DELIMPROCEDURE` AS `DELIMPROCEDURE`,
      `tt`.`DELIMTX` AS `DELIMTX`,
      `tt`.`DELIMREFREASON` AS `DELIMREFREASON`,
      `tt`.`DELIMDEATHREASON` AS `DELIMDEATHREASON`,
      `tt`.`DELIBREFREASON` AS `DELIBREFREASON`,
      `tt`.`DELIBDEATHREASON` AS `DELIBDEATHREASON`,
      `tt`.`DELIAGE` AS `DELIAGE`,
      `tt`.`DELITYPE` AS `DELITYPE`,
      `tt`.`DELIPLACE` AS `DELIPLACE`,
      `tt`.`DELIDELITYPE` AS `DELIDELITYPE`,
      `tt`.`DELIGP` AS `DELIGP`,
      `tt`.`DELIG` AS `DELIG`,
      `tt`.`DELIP` AS `DELIP`,
      `tt`.`DELIA` AS `DELIA`,
      `tt`.`DELIEPI` AS `DELIEPI`,
      `tt`.`DELIDEFECT` AS `DELIDEFECT`,
      `tt`.`DELIPN6` AS `DELIPN6`,
      `tt`.`DELILAB` AS `DELILAB`,
      `tt`.`DELIMOUTCOME` AS `DELIMOUTCOME`,
      `tt`.`DELIMREFTO` AS `DELIMREFTO`,
      `tt`.`DELIBOUTCOME` AS `DELIBOUTCOME`,
      `tt`.`DELIBDELIOUTCOME` AS `DELIBDELIOUTCOME`,
      `tt`.`DELIBSEX1` AS `DELIBSEX1`,
      `tt`.`DELIBAPGAR1` AS `DELIBAPGAR1`,
      `tt`.`DELRESTOWEL` AS `DELRESTOWEL`,
      `tt`.`DELIRESMASK` AS `DELIRESMASK`,
      `tt`.`DELIRESSUCTION` AS `DELIRESSUCTION`,
      `tt`.`DELIRESCOMPRESSION` AS `DELIRESCOMPRESSION`,
      `tt`.`DELIRESSTIMULATION` AS `DELIRESSTIMULATION`,
      `tt`.`DELIBCCUT1` AS `DELIBCCUT1`,
      `tt`.`DELIBBF1` AS `DELIBBF1`,
      `tt`.`DELIBREFTO` AS `DELIBREFTO`,
      `tt`.`DELIBWT1` AS `DELIBWT1`,
      `tt`.`DELIANSELFREP` AS `DELIANSELFREP`,
      `tt`.`DELIPOFDELIVERY` AS `DELIPOFDELIVERY`,
      `tt`.`DELITEMP` AS `DELITEMP`,
      `tt`.`DELIPR` AS `DELIPR`,
      `tt`.`DELIBP` AS `DELIBP`,
      `tt`.`DELIBSEX2` AS `DELIBSEX2`,
      `tt`.`DELIBWT2` AS `DELIBWT2`,
      `tt`.`DELIBBF2` AS `DELIBBF2`,
      `tt`.`DELIBBF3` AS `DELIBBF3`,
      `tt`.`DELIAGEUNIT` AS `DELIAGEUNIT`,
      `tt`.`DELITEMPUNIT` AS `DELITEMPUNIT`,
      `tt`.`DELICLNID` AS `DELICLNID`,
      `tt`.`DELIBAPGAR2` AS `DELIBAPGAR2`,
      `tt`.`DELIBAPGAR3` AS `DELIBAPGAR3`,
      `tt`.`DELIBSEX3` AS `DELIBSEX3`,
      `tt`.`DELIBWT3` AS `DELIBWT3`,
      `tt`.`DELIBCCUT2` AS `DELIBCCUT2`,
      `tt`.`DELIBCCUT3` AS `DELIBCCUT3`,
      `tt`.`DELIADMISSIONDATE` AS `DELIADMISSIONDATE`,
      `tt`.`DELIINSERT` AS `DELIINSERT`,
      `tt`.`DELIUPDATE` AS `DELIUPDATE`,
      `tt`.`DELISTATUS` AS `DELISTATUS`,`tt`.`DELILATE` AS `DELILATE`,
      `tt`.`DELISYNC` AS `DELISYNC`,
      `tt`.`DELIREMARK` AS `DELIREMARK`,
      `tt`.`DELITIME` AS `DELITIME`,
      `tt`.`DELIMIGRANT` AS `DELIMIGRANT`,
      `tt`.`DELIIDP` AS `DELIIDP`,
      `tt`.`DELIDSEE` AS `DELIDSEE`,
      `tt`.`DELIDHEAR` AS `DELIDHEAR`,
      `tt`.`DELIDWALK` AS `DELIDWALK`,
      `tt`.`DELIDREMBR` AS `DELIDREMBR`,
      `tt`.`DELIDWASH` AS `DELIDWASH`,
      `tt`.`DELIDCOMMU` AS `DELIDCOMMU`,
      `tt`.`DELIDISABILITY` AS `DELIDISABILITY`,
      `b`.`REGAGE` AS `regAge`,
      `b`.`REGAGEUNIT` AS `regAgeUnit`,
      `b`.`REGDATE` AS `regDate`,
      (
        (
          to_days(`tt`.`DELIPROVIDEDDATE`) - to_days(`b`.`REGDATE`)
        ) + (`b`.`REGAGE` * `b`.`REGAGEUNIT`)
      ) AS `ageinday`,
      `b`.`REGSEX` AS `regSex`,
      `b`.`REGNAME` AS `regName`,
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
                  (SELECT `a`.* FROM `devfacility`.`TBL_DELIVERY` `a` WHERE `a`.DELISTATUS < 3) `tt`
                  left join `devfacility`.`TBL_REG` `b` on ((`tt`.`DELIREGID` = `b`.`REGID`))
                )
                left join `devfacility`.`TBL_VILLAGE` `v` on ((`tt`.`DELIVILLAGE` = `v`.`VILLAGE_CODE`))
              )
              left join `devfacility`.`TBL_TOWNSHIP` `tsp` on ((`tt`.`DELITSP` = `tsp`.`TSP_ID`))
            )
            left join `devfacility`.`TBL_CLINIC` `cln` on ((`tt`.`DELICLNID` = `cln`.`CLN_ID`))
          )
          left join `devfacility`.`TBL_PROJECT` `pro` on ((`tt`.`DELIPROJECT` = `pro`.`PROJECT_ID`))
        )
        left join `devfacility`.`TBL_ORG` `org` on ((`tt`.`DELIORG` = `org`.`ORG_ID`))
      )
  ) `t`