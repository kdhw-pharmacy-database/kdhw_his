CREATE OR REPLACE VIEW `VIEW_FP` AS
select
  `t`.`orgName` AS `orgName`,
  `t`.`FPREGID` AS `Regid`,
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
      when (
        (`t`.`ageinday` < 365)
        and (`t`.`ageinday` >= 30)
      ) then 'Month'
      else 'Day'
    end
  ) AS `AgeUnit`,
  `t`.`FPPROVIDEDDATE` AS `ProvidedDate`,(case when (ifnull(`t`.`FPLATE`,0) = 1) then 'Yes' else 'No' end) AS `Late`,
  (
    case `t`.`FPPLACE`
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
    case `t`.`FPPROVIDERPOSITION`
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
      when (`t`.`FPWT` = 999) then ''
      when (`t`.`FPWT` = 999.9) then ''
      when (`t`.`FPWT` = NULL) then ''
      else `t`.`FPWT`
    end
  ) AS `Wt`,
  (
    case
      when (`t`.`FPHT` = 999) then ''
      when (`t`.`FPHT` = 999.9) then ''
      when (`t`.`FPHT` = NULL) then ''
      else `t`.`FPHT`
    end
  ) AS `Ht`,
  (
    case `t`.`FPBP`
      when NULL then ''
      when 999 then ''
      else `t`.`FPBP`
    end
  ) AS `BP`,
  (
    case `t`.`FPPR`
      when 999 then ''
      when 999.9 then ''
      when NULL then ''
      else `t`.`FPPR`
    end
  ) AS `PR`,
  (
    case `t`.`FPRR`
      when 999 then ''
      when 999.9 then ''
      when NULL then ''
      else `t`.`FPRR`
    end
  ) AS `RR`,
  (
    case `t`.`FPTEMP`
      when 999 then ''
      when 999.9 then ''
      when NULL then ''
      else `t`.`FPTEMP`
    end
  ) AS `Temp`,
  (
    case `t`.`FPTEMP`
      when 999 then ''
      when 999.9 then ''
      else (
        case `t`.`FPTEMPUNIT`
          when 1 then 'Fahrenheit'
          when 2 then 'Celsius'
          when 999 then ''
          when NULL then ''
          else `t`.`FPTEMPUNIT`
        end
      )
    end
  ) AS `TempUnit`,
  (
    case `t`.`FPP`
      when 999 then ''
      when 999.9 then ''
      when NULL then ''
      else `t`.`FPP`
    end
  ) AS `P`,
  (
    case `t`.`FPA`
      when 999 then ''
      when 999.9 then ''
      when NULL then ''
      else `t`.`FPA`
    end
  ) AS `A`,
  (
    case
      when (`t`.`FPCONDOMM` = 999) then ''
      when (`t`.`FPCONDOMM` = 999.9) then ''
      when (`t`.`FPCONDOMM` = NULL) then ''
      else `t`.`FPCONDOMM`
    end
  ) AS `MaleCondom`,
  (
    case
      when (`t`.`FPCONDOMF` = 999) then ''
      when (`t`.`FPCONDOMF` = 999.9) then ''
      when (`t`.`FPCONDOMF` = NULL) then ''
      else `t`.`FPCONDOMF`
    end
  ) AS `FemaleCondom`,
  (
    case
      when (`t`.`FPDEPO` = 999) then ''
      when (`t`.`FPDEPO` = 999.9) then ''
      when (`t`.`FPDEPO` = NULL) then ''
      else `t`.`FPDEPO`
    end
  ) AS `Depo`,
  (
    case
      when (`t`.`FPCOC` = 999) then ''
      when (`t`.`FPCOC` = 999.9) then ''
      when (`t`.`FPCOC` = NULL) then ''
      else `t`.`FPCOC`
    end
  ) AS `COC`,
  (
    case
      when (`t`.`FPPOP` = 999) then ''
      when (`t`.`FPPOP` = 999.9) then ''
      when (`t`.`FPPOP` = NULL) then ''
      else `t`.`FPPOP`
    end
  ) AS `POP`,
  (
    case
      when (`t`.`FPEC` = 999) then ''
      when (`t`.`FPEC` = 999.9) then ''
      when (`t`.`FPEC` = NULL) then ''
      else `t`.`FPEC`
    end
  ) AS `EC`,
  (
    case
      when (`t`.`FPIMP3` = 999) then ''
      when (`t`.`FPIMP3` = 999.9) then ''
      when (`t`.`FPIMP3` = 1) then 'Yes'
      when (`t`.`FPIMP3` = 2) then 'No'
      else ''
    end
  ) AS `Year3Implant`,
  (
    case
      when (`t`.`FPIMP4` = 999) then ''
      when (`t`.`FPIMP4` = 999.9) then ''
      when (`t`.`FPIMP4` = 1) then 'Yes'
      when (`t`.`FPIMP4` = 2) then 'No'
      else ''
    end
  ) AS `year4Implant`,
  (
    case
      when (`t`.`FPIMP5` = 999) then ''
      when (`t`.`FPIMP5` = 999.9) then ''
      when (`t`.`FPIMP5` = 1) then 'Yes'
      when (`t`.`FPIMP5` = 2) then 'No'
      else ''
    end
  ) AS `Year5Implant`,
  (
    case `t`.`FPNA`
      when 1 then 'Yes'
      when 2 then 'No'
      when 0 then ''
      when 999 then ''
      when NULL then ''
      else ''
    end
  ) AS `NewAcceptor`,
  (
    case `t`.`FPIUDCU`
      when 1 then 'Yes'
      when 0 then ''
      when 999 then ''
      when NULL then ''
      else ''
    end
  ) AS `IUDCu`,
  (
    case `t`.`FPIUDMULTI`
      when 1 then 'Yes'
      when 0 then ''
      when 999 then ''
      when NULL then ''
      else ''
    end
  ) AS `IUDMulti`,
  (
    case `t`.`FPREFIMP`
      when 1 then 'Yes'
      when 0 then ''
      when 999 then ''
      when NULL then ''
      else ''
    end
  ) AS `RefImp`,
  (
    case `t`.`FPREFIUD`
      when 1 then 'Yes'
      when 0 then ''
      when 999 then ''
      when NULL then ''
      else ''
    end
  ) AS `RefIUD`,
  (
    case `t`.`FPREFTL`
      when 1 then 'Yes'
      when 0 then ''
      when 999 then ''
      when NULL then ''
      else ''
    end
  ) AS `RefTL`,
  (
    case `t`.`FPREFVT`
      when 1 then 'Yes'
      when 0 then ''
      when 999 then ''
      when NULL then ''
      else ''
    end
  ) AS `RefVt`,
  (
    case `t`.`FPCSLFP`
      when 1 then 'Yes'
      when 0 then ''
      when 999 then ''
      when NULL then ''
      else ''
    end
  ) AS `CSLFP`,
  (
    case `t`.`FPCSLFER`
      when 1 then 'Yes'
      when 0 then ''
      when 999 then ''
      when NULL then ''
      else ''
    end
  ) AS `CSLFer`,
  (
    case
      when (`t`.`FPCONDOMMBK` = 999) then ''
      when (`t`.`FPCONDOMMBK` = 999.9) then ''
      when (`t`.`FPCONDOMMBK` = NULL) then ''
      else `t`.`FPCONDOMMBK`
    end
  ) AS `MaleCondomBk`,
  (
    case
      when (`t`.`FPCONDOMFBK` = 999) then ''
      when (`t`.`FPCONDOMFBK` = 999.9) then ''
      when (`t`.`FPCONDOMFBK` = NULL) then ''
      else `t`.`FPCONDOMFBK`
    end
  ) AS `FemaleCondomBk`,
  (
    case
      when (`t`.`FPECBK` = 999) then ''
      when (`t`.`FPECBK` = 999.9) then ''
      when (`t`.`FPECBK` = NULL) then ''
      else `t`.`FPECBK`
    end
  ) AS `ECBk`,
  (
    case `t`.`FPLAB`
      when 1 then 'Yes'
      when 0 then 'No'
      else ''
    end
  ) AS `Lab`,
  (
    case `t`.`FPOUTCOME`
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
    case `t`.`FPREFTO`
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
    case `t`.`FPREFREASON`
      when 'null' then ''
      when NULL then ''
      else `t`.`FPREFREASON`
    end
  ) AS `Refreason`,
  (
    case `t`.`FPREFTOOTHER`
      when 'null' then ''
      when NULL then ''
      else `t`.`FPREFTOOTHER`
    end
  ) AS `ReferraltoOther`,
  (
    case `t`.`FPDEATHREASON`
      when 'null' then ''
      when NULL then ''
      else `t`.`FPDEATHREASON`
    end
  ) AS `Deathreason`,
  (
    case
      when (`t`.`FPDEPOSC` = 999) then ''
      when (`t`.`FPDEPOSC` = 999.9) then ''
      when (`t`.`FPDEPO` = NULL) then ''
      else `t`.`FPDEPOSC`
    end
  ) AS `DepoSc`,
  (
    case `t`.`FPREMARK`
      when 'null' then ''
      when NULL then ''
      else `t`.`FPREMARK`
    end
  ) AS `ErrorCommentRemark`,
  (
    case `t`.`FPREMOVAL`
      when 1 then 'Imp'
      when 2 then 'IUD'
      when 999 then ''
      else ''
    end
  ) AS `Removal`,
  (
    case `t`.`FPPREG`
      when 1 then 'Yes'
      when 2 then 'No'
      when 999 then ''
      else ''
    end
  ) AS `PregnantWomen`,
  (
    case `t`.`FPLACMOTHER`
      when 1 then 'Yes'
      when 2 then 'No'
      when 999 then ''
      else ''
    end
  ) AS `LactatingMother`,
  (
    case `t`.`FPMIGRANT`
      when 1 then 'Yes'
      when 2 then 'No'
      when 999 then ''
      else ''
    end
  ) AS `MigrantWorker`,
  (
    case `t`.`FPIDP`
      when 1 then 'Yes'
      when 2 then 'No'
      when 999 then ''
      else ''
    end
  ) AS `IDP`,
  (
    case `t`.`FPDSEE`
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
    case `t`.`FPDHEAR`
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
    case `t`.`FPDWALK`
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
    case `t`.`FPDREMBR`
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
    case `t`.`FPDWASH`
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
    case `t`.`FPDCOMMU`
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
    case `t`.`FPDISABILITY`
      when 1 then 'Yes'
      when 2 then 'No'
      when 999 then ''
      else ''
    end
  ) AS `Disability`,
  date_format(`t`.`FPINSERT`, '%Y-%m-%d %H:%i:%s') AS `InsertDate`,
  date_format(`t`.`FPUPDATE`, '%Y-%m-%d %H:%i:%s') AS `ModifyDate`,
  `t`.`FPCLNID` AS `clnId`,
  `t`.`FPTSP` AS `tspId`,
  `t`.`FPVILLAGE` AS `Villagecode`,
  `t`.`FPPROJECT` AS `ProjID`,
  `t`.`FPORG` AS `org`,
  `t`.`FPUSRLOGIN` AS `username`
from
  (
    select
      `tt`.`id` AS `id`,
      `tt`.`FPREGID` AS `FPREGID`,
      `tt`.`FPPROVIDEDDATE` AS `FPPROVIDEDDATE`,
      `tt`.`FPTYPE` AS `FPTYPE`,
      `tt`.`FPDONOR` AS `FPDONOR`,
      `tt`.`FPORG` AS `FPORG`,
      `tt`.`FPPROJECT` AS `FPPROJECT`,
      `tt`.`FPTSP` AS `FPTSP`,
      `tt`.`FPPLACE` AS `FPPLACE`,
      `tt`.`FPVILLAGE` AS `FPVILLAGE`,
      `tt`.`FPPROVIDERNAME` AS `FPPROVIDERNAME`,
      `tt`.`FPPROVIDERPOSITION` AS `FPPROVIDERPOSITION`,
      `tt`.`FPWT` AS `FPWT`,
      `tt`.`FPHT` AS `FPHT`,
      `tt`.`FPBP` AS `FPBP`,
      `tt`.`FPPR` AS `FPPR`,
      `tt`.`FPRR` AS `FPRR`,
      `tt`.`FPTEMP` AS `FPTEMP`,
      `tt`.`FPFIRSTMENS` AS `FPFIRSTMENS`,
      `tt`.`FPMARRIAGE` AS `FPMARRIAGE`,
      `tt`.`FPYOUNGESTCHILD` AS `FPYOUNGESTCHILD`,
      `tt`.`FPYOUNGESTCHILDUNIT` AS `FPYOUNGESTCHILDUNIT`,
      `tt`.`FPP` AS `FPP`,
      `tt`.`FPA` AS `FPA`,
      `tt`.`FPREASON` AS `FPREASON`,
      `tt`.`FPMENSCYCLE` AS `FPMENSCYCLE`,
      `tt`.`FPMENSPAIN` AS `FPMENSPAIN`,
      `tt`.`FPVAGBLEEDING` AS `FPVAGBLEEDING`,
      `tt`.`FPPREFERENCE` AS `FPPREFERENCE`,
      `tt`.`FPLMP` AS `FPLMP`,
      `tt`.`FPHISA` AS `FPHISA`,
      `tt`.`FPSEXUALCONTACT` AS `FPSEXUALCONTACT`,
      `tt`.`FPCURRENTMETHOD` AS `FPCURRENTMETHOD`,
      `tt`.`FPCURRENTMETHODDUR` AS `FPCURRENTMETHODDUR`,
      `tt`.`FPCONDOMM` AS `FPCONDOMM`,
      `tt`.`FPCONDOMF` AS `FPCONDOMF`,
      `tt`.`FPDEPO` AS `FPDEPO`,
      `tt`.`FPCOC` AS `FPCOC`,
      `tt`.`FPPOP` AS `FPPOP`,
      `tt`.`FPEC` AS `FPEC`,
      `tt`.`FPIMP3` AS `FPIMP3`,
      `tt`.`FPIMP4` AS `FPIMP4`,
      `tt`.`FPIMP5` AS `FPIMP5`,
      `tt`.`FPIUDCU` AS `FPIUDCU`,
      `tt`.`FPIUDMULTI` AS `FPIUDMULTI`,
      `tt`.`FPNA` AS `FPNA`,
      `tt`.`FPFUDATE` AS `FPFUDATE`,
      `tt`.`FPREFIMP` AS `FPREFIMP`,
      `tt`.`FPREFIUD` AS `FPREFIUD`,
      `tt`.`FPREFTL` AS `FPREFTL`,
      `tt`.`FPREFVT` AS `FPREFVT`,
      `tt`.`FPCSLFP` AS `FPCSLFP`,
      `tt`.`FPCSLFER` AS `FPCSLFER`,
      `tt`.`FPCONDOMMBK` AS `FPCONDOMMBK`,
      `tt`.`FPCONDOMFBK` AS `FPCONDOMFBK`,
      `tt`.`FPECBK` AS `FPECBK`,
      `tt`.`FPOUTCOME` AS `FPOUTCOME`,
      `tt`.`FPREFTO` AS `FPREFTO`,
      `tt`.`FPDEATHREASON` AS `FPDEATHREASON`,
      `tt`.`FPUSRLOGIN` AS `FPUSRLOGIN`,
      `tt`.`FPLAB` AS `FPLAB`,
      `tt`.`FPINSERT` AS `FPINSERT`,
      `tt`.`FPOFFMETHOD` AS `FPOFFMETHOD`,
      `tt`.`FPREMARK` AS `FPREMARK`,
      `tt`.`FPAGE` AS `FPAGE`,
      `tt`.`FPAGEUNIT` AS `FPAGEUNIT`,
      `tt`.`FPTEMPUNIT` AS `FPTEMPUNIT`,
      `tt`.`FPCLNID` AS `FPCLNID`,
      `tt`.`FPDEPOSC` AS `FPDEPOSC`,
      `tt`.`FPUPDATE` AS `FPUPDATE`,
      `tt`.`FPSTATUS` AS `FPSTATUS`,`tt`.`FPLATE` AS `FPLATE`,
      `tt`.`FPSYNC` AS `FPSYNC`,
      `tt`.`FPREMOVAL` AS `FPREMOVAL`,
      `tt`.`FPREFREASON` AS `FPREFREASON`,
      `tt`.`FPREFTOOTHER` AS `FPREFTOOTHER`,
      `tt`.`FPIMSC` AS `FPIMSC`,
      `tt`.`FPMIGRANT` AS `FPMIGRANT`,
      `tt`.`FPIDP` AS `FPIDP`,
      `tt`.`FPDSEE` AS `FPDSEE`,
      `tt`.`FPDHEAR` AS `FPDHEAR`,
      `tt`.`FPDWALK` AS `FPDWALK`,
      `tt`.`FPDREMBR` AS `FPDREMBR`,
      `tt`.`FPDWASH` AS `FPDWASH`,
      `tt`.`FPDCOMMU` AS `FPDCOMMU`,
      `tt`.`FPPREG` AS `FPPREG`,
      `tt`.`FPLACMOTHER` AS `FPLACMOTHER`,
      `tt`.`FPDISABILITY` AS `FPDISABILITY`,
      `b`.`REGAGE` AS `regAge`,
      `b`.`REGAGEUNIT` AS `regAgeUnit`,
      `b`.`REGDATE` AS `regDate`,
      (
        (
          to_days(`tt`.`FPPROVIDEDDATE`) - to_days(`b`.`REGDATE`)
        ) + (`b`.`REGAGE` * `b`.`REGAGEUNIT`)
      ) AS `ageinday`,
      `b`.`REGSEX` AS `regSex`,
      `org`.`ORG_NAME` AS `orgName`,
      `cln`.`CLN_NAME` AS `clnName`,
      `pro`.`PROJECT_NAME` AS `project_Name`,
      `b`.`REGNAME` AS `regName`,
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
                      `a`.`FPREGID` AS `FPREGID`,
                      `a`.`FPPROVIDEDDATE` AS `FPPROVIDEDDATE`,
                      `a`.`FPTYPE` AS `FPTYPE`,
                      `a`.`FPDONOR` AS `FPDONOR`,
                      `a`.`FPORG` AS `FPORG`,
                      `a`.`FPPROJECT` AS `FPPROJECT`,
                      `a`.`FPTSP` AS `FPTSP`,
                      `a`.`FPPLACE` AS `FPPLACE`,
                      `a`.`FPVILLAGE` AS `FPVILLAGE`,
                      `a`.`FPPROVIDERNAME` AS `FPPROVIDERNAME`,
                      `a`.`FPPROVIDERPOSITION` AS `FPPROVIDERPOSITION`,
                      `a`.`FPWT` AS `FPWT`,
                      `a`.`FPHT` AS `FPHT`,
                      `a`.`FPBP` AS `FPBP`,
                      `a`.`FPPR` AS `FPPR`,
                      `a`.`FPRR` AS `FPRR`,
                      `a`.`FPTEMP` AS `FPTEMP`,
                      `a`.`FPFIRSTMENS` AS `FPFIRSTMENS`,
                      `a`.`FPMARRIAGE` AS `FPMARRIAGE`,
                      `a`.`FPYOUNGESTCHILD` AS `FPYOUNGESTCHILD`,
                      `a`.`FPYOUNGESTCHILDUNIT` AS `FPYOUNGESTCHILDUNIT`,
                      `a`.`FPP` AS `FPP`,
                      `a`.`FPA` AS `FPA`,
                      `a`.`FPREASON` AS `FPREASON`,
                      `a`.`FPMENSCYCLE` AS `FPMENSCYCLE`,
                      `a`.`FPMENSPAIN` AS `FPMENSPAIN`,
                      `a`.`FPVAGBLEEDING` AS `FPVAGBLEEDING`,
                      `a`.`FPPREFERENCE` AS `FPPREFERENCE`,
                      `a`.`FPLMP` AS `FPLMP`,
                      `a`.`FPHISA` AS `FPHISA`,
                      `a`.`FPSEXUALCONTACT` AS `FPSEXUALCONTACT`,
                      `a`.`FPCURRENTMETHOD` AS `FPCURRENTMETHOD`,
                      `a`.`FPCURRENTMETHODDUR` AS `FPCURRENTMETHODDUR`,
                      `a`.`FPCONDOMM` AS `FPCONDOMM`,
                      `a`.`FPCONDOMF` AS `FPCONDOMF`,
                      `a`.`FPDEPO` AS `FPDEPO`,
                      `a`.`FPCOC` AS `FPCOC`,
                      `a`.`FPPOP` AS `FPPOP`,
                      `a`.`FPEC` AS `FPEC`,
                      `a`.`FPIMP3` AS `FPIMP3`,
                      `a`.`FPIMP4` AS `FPIMP4`,
                      `a`.`FPIMP5` AS `FPIMP5`,
                      `a`.`FPIUDCU` AS `FPIUDCU`,
                      `a`.`FPIUDMULTI` AS `FPIUDMULTI`,
                      `a`.`FPNA` AS `FPNA`,
                      `a`.`FPFUDATE` AS `FPFUDATE`,
                      `a`.`FPREFIMP` AS `FPREFIMP`,
                      `a`.`FPREFIUD` AS `FPREFIUD`,
                      `a`.`FPREFTL` AS `FPREFTL`,
                      `a`.`FPREFVT` AS `FPREFVT`,
                      `a`.`FPCSLFP` AS `FPCSLFP`,
                      `a`.`FPCSLFER` AS `FPCSLFER`,
                      `a`.`FPCONDOMMBK` AS `FPCONDOMMBK`,
                      `a`.`FPCONDOMFBK` AS `FPCONDOMFBK`,
                      `a`.`FPECBK` AS `FPECBK`,
                      `a`.`FPOUTCOME` AS `FPOUTCOME`,
                      `a`.`FPREFTO` AS `FPREFTO`,
                      `a`.`FPDEATHREASON` AS `FPDEATHREASON`,
                      `a`.`FPUSRLOGIN` AS `FPUSRLOGIN`,
                      `a`.`FPLAB` AS `FPLAB`,
                      `a`.`FPINSERT` AS `FPINSERT`,
                      `a`.`FPOFFMETHOD` AS `FPOFFMETHOD`,
                      `a`.`FPREMARK` AS `FPREMARK`,
                      `a`.`FPAGE` AS `FPAGE`,
                      `a`.`FPAGEUNIT` AS `FPAGEUNIT`,
                      `a`.`FPTEMPUNIT` AS `FPTEMPUNIT`,
                      `a`.`FPCLNID` AS `FPCLNID`,
                      `a`.`FPDEPOSC` AS `FPDEPOSC`,
                      `a`.`FPUPDATE` AS `FPUPDATE`,
                      `a`.`FPSTATUS` AS `FPSTATUS`,`a`.`FPLATE` AS `FPLATE`,
                      `a`.`FPSYNC` AS `FPSYNC`,
                      `a`.`FPREMOVAL` AS `FPREMOVAL`,
                      `a`.`FPREFREASON` AS `FPREFREASON`,
                      `a`.`FPREFTOOTHER` AS `FPREFTOOTHER`,
                      `a`.`FPIMSC` AS `FPIMSC`,
                      `a`.`FPMIGRANT` AS `FPMIGRANT`,
                      `a`.`FPIDP` AS `FPIDP`,
                      `a`.`FPDSEE` AS `FPDSEE`,
                      `a`.`FPDHEAR` AS `FPDHEAR`,
                      `a`.`FPDWALK` AS `FPDWALK`,
                      `a`.`FPDREMBR` AS `FPDREMBR`,
                      `a`.`FPDWASH` AS `FPDWASH`,
                      `a`.`FPDCOMMU` AS `FPDCOMMU`,
                      `a`.`FPPREG` AS `FPPREG`,
                      `a`.`FPLACMOTHER` AS `FPLACMOTHER`,
                      `a`.`FPDISABILITY` AS `FPDISABILITY`
                    from
                      `devfacility`.`TBL_FP` `a`
                    where
                      (`a`.`FPSTATUS` < 3)
                  ) `tt`
                  left join `devfacility`.`TBL_REG` `b` on ((`tt`.`FPREGID` = `b`.`REGID`))
                )
                left join `devfacility`.`TBL_VILLAGE` `v` on ((`tt`.`FPVILLAGE` = `v`.`VILLAGE_CODE`))
              )
              left join `devfacility`.`TBL_TOWNSHIP` `tsp` on ((`tt`.`FPTSP` = `tsp`.`TSP_ID`))
            )
            left join `devfacility`.`TBL_CLINIC` `cln` on ((`tt`.`FPCLNID` = `cln`.`CLN_ID`))
          )
          left join `devfacility`.`TBL_PROJECT` `pro` on ((`tt`.`FPPROJECT` = `pro`.`PROJECT_ID`))
        )
        left join `devfacility`.`TBL_ORG` `org` on ((`tt`.`FPORG` = `org`.`ORG_ID`))
      )
  ) `t`