CREATE OR REPLACE VIEW `VIEW_LAB` AS
select
  `tt`.`orgName` AS `orgName`,
  `tt`.`regid` AS `RegId`,
  `tt`.`regName` AS `PatientName`,
  `tt`.`clnName` AS `ClinicName`,
  `tt`.`tspName` AS `TownshipName`,
  `tt`.`villageName` AS `villageName`,
  `tt`.`Sex` AS `Sex`,
  (
    case
      when (`tt`.`ageinday` >= 365) then format((`tt`.`ageinday` / 365), 0)
      when (
        (`tt`.`ageinday` < 365)
        and (`tt`.`ageinday` >= 30)
      ) then format((`tt`.`ageinday` / 30), 0)
      else format(`tt`.`ageinday`, 0)
    end
  ) AS `Age`,
  (
    case
      when (`tt`.`ageinday` >= 365) then 'Year'
      when (
        (`tt`.`ageinday` < 365)
        and (`tt`.`ageinday` >= 30)
      ) then 'Month'
      else 'Day'
    end
  ) AS `AgeUnit`,
  `tt`.`providedDate` AS `ProvidedDate`,
  `tt`.`providedPlace` AS `ProvidedPlace`,
  `tt`.`labRDT` AS `RDT`,
  `tt`.`labMicroscopic` AS `Microscopic`,
  `tt`.`labHb` AS `Hb`,
  `tt`.`labBG` AS `BG`,
  `tt`.`labRh` AS `Rh`,
  `tt`.`labUCG` AS `UCG`,
  `tt`.`labUSugar` AS `UrineSugar`,
  `tt`.`labUProtein` AS `UrineProtein`,
  `tt`.`labGono` AS `Gonorrhoea`,
  `tt`.`labTricho` AS `Trichomonus`,
  `tt`.`labCandida` AS `Candida`,
  `tt`.`labRPR` AS `ReaginTest`,
  `tt`.`labTPHA` AS `TPHA`,
  `tt`.`labVDRL` AS `VDRL`,
  `tt`.`labHIV` AS `HIV`,
  `tt`.`labHBV` AS `HBV`,
  `tt`.`labHCV` AS `HCV`,
  `tt`.`labSSource` AS `ServiceSource`,
  `tt`.`labOther` AS `OtherRemark`,
  `tt`.`labRBS` AS `RBS`,
  `tt`.`labInsert` AS `InsertDate`,
  `tt`.`labUpdate` AS `ModifyDate`,
  `tt`.`labTest` AS `LabTest`,
  `tt`.`org` AS `org`,
  `tt`.`clnId` AS `clnId`,
  `tt`.`tspId` AS `tspId`,
  `tt`.`projId` AS `projId`
from
  (
    select
      `org`.`ORG_NAME` AS `orgName`,
      `c`.`REGID` AS `regid`,
      `c`.`REGNAME` AS `regName`,
      `cln`.`CLN_NAME` AS `clnName`,
      `tsp`.`TSP_NAME` AS `tspName`,
      `v`.`VILLAGE_NAME` AS `villageName`,
      (
        case `c`.`REGSEX`
          when 1 then 'Male'
          else 'Female'
        end
      ) AS `Sex`,
      `c`.`REGAGE` AS `regAge`,
      `c`.`REGAGEUNIT` AS `regAgeUnit`,
      `c`.`REGDATE` AS `regDate`,
      (
        (
          to_days(`t1`.`providedDate`) - to_days(`c`.`REGDATE`)
        ) + (`c`.`REGAGE` * `c`.`REGAGEUNIT`)
      ) AS `ageinday`,
      `t1`.`providedDate` AS `providedDate`,
      `t1`.`ProvidedPlace` AS `providedPlace`,
      `t1`.`labRDT` AS `labRDT`,
      `t1`.`labMicroscopic` AS `labMicroscopic`,
      `t1`.`labHb` AS `labHb`,
      `t1`.`labBG` AS `labBG`,
      `t1`.`labRh` AS `labRh`,
      `t1`.`labUCG` AS `labUCG`,
      `t1`.`labUSugar` AS `labUSugar`,
      `t1`.`labUProtein` AS `labUProtein`,
      `t1`.`labGono` AS `labGono`,
      `t1`.`labTricho` AS `labTricho`,
      `t1`.`labCandida` AS `labCandida`,
      `t1`.`labRPR` AS `labRPR`,
      `t1`.`labTPHA` AS `labTPHA`,
      `t1`.`labVDRL` AS `labVDRL`,
      `t1`.`labHIV` AS `labHIV`,
      `t1`.`labHBV` AS `labHBV`,
      `t1`.`labHCV` AS `labHCV`,
      `t1`.`labSSource` AS `labSSource`,
      `t1`.`labOther` AS `labOther`,
      `t1`.`labRBS` AS `labRBS`,
      `t1`.`labInsert` AS `labInsert`,
      `t1`.`labUpdate` AS `labUpdate`,
      `t1`.`labTest` AS `labTest`,
      `t1`.`org` AS `org`,
      `t1`.`clnId` AS `clnId`,
      `t1`.`tspId` AS `tspId`,
      `t1`.`projId` AS `projId`,
      `t1`.`id` AS `id`
    from
      (
        (
          (
            (
              (
                (
                  select
                    `a`.`regid` AS `regid`,
                    `a`.`provideddate` AS `providedDate`,
                    `b`.`LABVILLAGE` AS `labvillage`,
                    `a`.`org` AS `org`,
                    `a`.`clnid` AS `clnId`,
                    `a`.`tspId` AS `tspId`,
                    `a`.`projID` AS `projId`,
                    `a`.`id` AS `id`,
                    (
                      case `b`.`LABPLACE`
                        when 1 then 'Clinic'
                        when 2 then 'Outreach'
                        when 3 then 'Volunteer'
                        else ''
                      end
                    ) AS `ProvidedPlace`,
                    (
                      case `b`.`LABRDT`
                        when 1 then 'PF'
                        when 2 then 'PV'
                        when 3 then 'Mixed'
                        when 4 then 'Negative'
                        when 0 then ''
                        when 999 then ''
                        else ''
                      end
                    ) AS `labRDT`,
                    (
                      case `b`.`LABMICROSCOPIC`
                        when 1 then 'Not Seen'
                        when 2 then 'Pf'
                        when 3 then 'Pf+'
                        when 4 then 'Pf++'
                        when 5 then 'Pf+++'
                        when 6 then 'Pv'
                        when 7 then 'Pv+'
                        when 8 then 'Pv++'
                        when 9 then 'Pv+++ '
                        when 10 then 'Mxied'
                        when 0 then ''
                        when 999 then ''
                        else ''
                      end
                    ) AS `labMicroscopic`,
                    (
                      case `b`.`LABBG`
                        when 1 then 'A'
                        when 2 then 'B'
                        when 3 then 'O'
                        when 4 then 'AB'
                        when 0 then ''
                        when 999 then ''
                        else ''
                      end
                    ) AS `labBG`,
                    (
                      case `b`.`LABRH`
                        when 1 then 'Rh+'
                        when 2 then 'Rh-'
                        when 0 then ''
                        when 999 then ''
                        else ''
                      end
                    ) AS `labRh`,
                    (
                      case `b`.`LABUCG`
                        when 1 then 'Positive'
                        when 2 then 'Negative'
                        when 0 then ''
                        when 999 then ''
                        else ''
                      end
                    ) AS `labUCG`,
                    (
                      case `b`.`LABUSUGAR`
                        when 1 then 'None'
                        when 2 then 'Trace'
                        when 3 then '+'
                        when 4 then '++'
                        when 5 then '+++'
                        when 0 then ''
                        when 999 then ''
                        else ''
                      end
                    ) AS `labUSugar`,
                    (
                      case `b`.`LABUPROTEIN`
                        when 1 then 'None'
                        when 2 then 'Trace'
                        when 3 then '+'
                        when 4 then '++'
                        when 5 then '+++'
                        when 0 then ''
                        when 999 then ''
                        else ''
                      end
                    ) AS `labUProtein`,
                    (
                      case `b`.`LABGONO`
                        when 1 then 'Seen'
                        when 2 then 'Not Seen'
                        when 0 then ''
                        when 999 then ''
                        else ''
                      end
                    ) AS `labGono`,
                    (
                      case `b`.`LABTRICHO`
                        when 1 then 'Seen'
                        when 2 then 'Not Seen'
                        when 0 then ''
                        when 999 then ''
                        else ''
                      end
                    ) AS `labTricho`,
                    (
                      case `b`.`LABCANDIDA`
                        when 1 then 'Seen'
                        when 2 then 'Not Seen'
                        when 0 then ''
                        when 999 then ''
                        else ''
                      end
                    ) AS `labCandida`,
                    (
                      case `b`.`LABRPR`
                        when 1 then 'Reactive'
                        when 2 then 'Non Reactive'
                        when 0 then ''
                        when 999 then ''
                        else ''
                      end
                    ) AS `labRPR`,
                    (
                      case `b`.`LABTPHA`
                        when 1 then 'Reactive'
                        when 2 then 'Non Reactive'
                        when 0 then ''
                        when 999 then ''
                        else ''
                      end
                    ) AS `labTPHA`,
                    (
                      case `b`.`LABVDRL`
                        when 1 then 'Reactive'
                        when 2 then 'Non Reactive'
                        when 0 then ''
                        when 999 then ''
                        else ''
                      end
                    ) AS `labVDRL`,
                    (
                      case `b`.`LABHIV`
                        when 1 then 'Reactive'
                        when 2 then 'Non Reactive'
                        when 0 then ''
                        when 999 then ''
                        else ''
                      end
                    ) AS `labHIV`,
                    (
                      case `b`.`LABHBV`
                        when 1 then 'Reactive'
                        when 2 then 'Non Reactive'
                        when 0 then ''
                        when 999 then ''
                        else ''
                      end
                    ) AS `labHBV`,
                    (
                      case `b`.`LABHCV`
                        when 1 then 'Reactive'
                        when 2 then 'Non Reactive'
                        when 0 then ''
                        when 999 then ''
                        else ''
                      end
                    ) AS `labHCV`,
                    (
                      case
                        when (`b`.`LABHB` = 999) then ''
                        when (`b`.`LABHB` = NULL) then ''
                        else `b`.`LABHB`
                      end
                    ) AS `labHb`,
                    (
                      case
                        when (`b`.`LABRBS` = 999) then ''
                        when (`b`.`LABHB` = NULL) then ''
                        else `b`.`LABRBS`
                      end
                    ) AS `labRBS`,
                    (
                      case
                        when (`b`.`LABSSOURCE` = NULL) then ''
                        else `b`.`LABSSOURCE`
                      end
                    ) AS `labSSource`,
                    (
                      case
                        when (`b`.`LABOTHER` = NULL) then ''
                        else `b`.`LABOTHER`
                      end
                    ) AS `labOther`,
                    (
                      case `b`.`LABTEST`
                        when 1 then 'Yes'
                        when 0 then 'No'
                        else ''
                      end
                    ) AS `labTest`,
                    `b`.`LABINSERT` AS `labInsert`,
                    `b`.`LABUPDATE` AS `labUpdate`
                  from
                    (
                      (
                        select
                          `TBL_GM`.`GMREGID` AS `regid`,
                          `TBL_GM`.`GMPROVIDEDDATE` AS `provideddate`,
                          `TBL_GM`.`GMORG` AS `org`,
                          `TBL_GM`.`GMPROJECT` AS `projID`,
                          `TBL_GM`.`GMDONOR` AS `donor`,
                          `TBL_GM`.`GMTSP` AS `tspId`,
                          `TBL_GM`.`GMCLNID` AS `clnid`,
                          `TBL_GM`.`GMVILLAGE` AS `village`,
                          `TBL_GM`.`GMPLACE` AS `place`,
                          'gm' AS `serv`,
                          `TBL_GM`.`GMLAB` AS `labTest`,
                          `TBL_GM`.`id` AS `id`
                        from
                          `TBL_GM`
                        where
                          (
                            (`TBL_GM`.`GMSTATUS` < 3)
                            and (`TBL_GM`.`GMLAB` = 1)
                            and (`TBL_GM`.`GMGMTYPE` = 1)
                          )
                        union all
                        select
                          `TBL_SURGOPD`.`GMREGID` AS `regid`,
                          `TBL_SURGOPD`.`GMPROVIDEDDATE` AS `provideddate`,
                          `TBL_SURGOPD`.`GMORG` AS `org`,
                          `TBL_SURGOPD`.`GMPROJECT` AS `projID`,
                          `TBL_SURGOPD`.`GMDONOR` AS `donor`,
                          `TBL_SURGOPD`.`GMTSP` AS `tspId`,
                          `TBL_SURGOPD`.`GMCLNID` AS `clnid`,
                          `TBL_SURGOPD`.`GMVILLAGE` AS `village`,
                          `TBL_SURGOPD`.`GMPLACE` AS `place`,
                          'surgopd' AS `serv`,
                          `TBL_SURGOPD`.`GMLAB` AS `labTest`,
                          `TBL_SURGOPD`.`id` AS `id`
                        from
                          `TBL_SURGOPD`
                        where
                          (
                            (`TBL_SURGOPD`.`GMSTATUS` < 3)
                            and (`TBL_SURGOPD`.`GMLAB` = 1)
                          )
                        union all
                        select
                          `TBL_MEDOPD`.`GMREGID` AS `regid`,
                          `TBL_MEDOPD`.`GMPROVIDEDDATE` AS `provideddate`,
                          `TBL_MEDOPD`.`GMORG` AS `org`,
                          `TBL_MEDOPD`.`GMPROJECT` AS `projID`,
                          `TBL_MEDOPD`.`GMDONOR` AS `donor`,
                          `TBL_MEDOPD`.`GMTSP` AS `tspId`,
                          `TBL_MEDOPD`.`GMCLNID` AS `clnid`,
                          `TBL_MEDOPD`.`GMVILLAGE` AS `village`,
                          `TBL_MEDOPD`.`GMPLACE` AS `place`,
                          'medopd' AS `serv`,
                          `TBL_MEDOPD`.`GMLAB` AS `labTest`,
                          `TBL_MEDOPD`.`id` AS `id`
                        from
                          `TBL_MEDOPD`
                        where
                          (
                            (`TBL_MEDOPD`.`GMSTATUS` < 3)
                            and (`TBL_MEDOPD`.`GMLAB` = 1)
                          )
                        union all
                        select
                          `TBL_FP`.`FPREGID` AS `regid`,
                          `TBL_FP`.`FPPROVIDEDDATE` AS `provideddate`,
                          `TBL_FP`.`FPORG` AS `org`,
                          `TBL_FP`.`FPPROJECT` AS `projID`,
                          `TBL_FP`.`FPDONOR` AS `donor`,
                          `TBL_FP`.`FPTSP` AS `tspId`,
                          `TBL_FP`.`FPCLNID` AS `clnid`,
                          `TBL_FP`.`FPVILLAGE` AS `village`,
                          `TBL_FP`.`FPPLACE` AS `place`,
                          'fp' AS `serv`,
                          `TBL_FP`.`FPLAB` AS `labTest`,
                          `TBL_FP`.`id` AS `id`
                        from
                          `TBL_FP`
                        where
                          (
                            (`TBL_FP`.`FPSTATUS` < 3)
                            and (`TBL_FP`.`FPLAB` = 1)
                          )
                        union all
                        select
                          `TBL_RH`.`RHREGID` AS `regid`,
                          `TBL_RH`.`RHPROVIDEDDATE` AS `provideddate`,
                          `TBL_RH`.`RHORG` AS `org`,
                          `TBL_RH`.`RHPROJECT` AS `projID`,
                          `TBL_RH`.`RHDONOR` AS `donor`,
                          `TBL_RH`.`RHTSP` AS `tspId`,
                          `TBL_RH`.`RHCLNID` AS `clnid`,
                          `TBL_RH`.`RHVILLAGE` AS `village`,
                          `TBL_RH`.`RHPLACE` AS `place`,
                          'rh' AS `serv`,
                          `TBL_RH`.`RHLAB` AS `labTest`,
                          `TBL_RH`.`id` AS `id`
                        from
                          `TBL_RH`
                        where
                          (
                            (`TBL_RH`.`RHSTATUS` < 3)
                            and (`TBL_RH`.`RHLAB` = 1)
                          )
                        union all
                        select
                          `TBL_ANC`.`ANREGID` AS `regid`,
                          `TBL_ANC`.`ANPROVIDEDDATE` AS `provideddate`,
                          `TBL_ANC`.`ANORG` AS `org`,
                          `TBL_ANC`.`ANPROJECT` AS `projID`,
                          `TBL_ANC`.`ANDONOR` AS `donor`,
                          `TBL_ANC`.`ANTSP` AS `tspId`,
                          `TBL_ANC`.`ANCLNID` AS `clnid`,
                          `TBL_ANC`.`ANVILLAGE` AS `village`,
                          `TBL_ANC`.`ANPLACE` AS `place`,
                          'an' AS `serv`,
                          `TBL_ANC`.`ANLAB` AS `labTest`,
                          `TBL_ANC`.`ID` AS `id`
                        from
                          `TBL_ANC`
                        where
                          (
                            (`TBL_ANC`.`ANSTATUS` < 3)
                            and (`TBL_ANC`.`ANLAB` = 1)
                          )
                        union all
                        select
                          `TBL_PNC`.`PNREGID` AS `regid`,
                          `TBL_PNC`.`PNPROVIDEDDATE` AS `provideddate`,
                          `TBL_PNC`.`PNORG` AS `org`,
                          `TBL_PNC`.`PNPROJECT` AS `projID`,
                          `TBL_PNC`.`PNDONOR` AS `donor`,
                          `TBL_PNC`.`PNTSP` AS `tspId`,
                          `TBL_PNC`.`PNCLNID` AS `clnid`,
                          `TBL_PNC`.`PNVILLAGE` AS `village`,
                          `TBL_PNC`.`PNPLACE` AS `place`,
                          'pn' AS `serv`,
                          `TBL_PNC`.`PNLAB` AS `labTest`,
                          `TBL_PNC`.`id` AS `id`
                        from
                          `TBL_PNC`
                        where
                          (
                            (`TBL_PNC`.`PNSTATUS` < 3)
                            and (`TBL_PNC`.`PNLAB` = 1)
                          )
                        union all
                        select
                          `TBL_DELIVERY`.`DELIREGID` AS `regid`,
                          `TBL_DELIVERY`.`DELIPROVIDEDDATE` AS `provideddate`,
                          `TBL_DELIVERY`.`DELIORG` AS `org`,
                          `TBL_DELIVERY`.`DELIPROJECT` AS `projID`,
                          `TBL_DELIVERY`.`DELIDONOR` AS `donor`,
                          `TBL_DELIVERY`.`DELITSP` AS `tspId`,
                          `TBL_DELIVERY`.`DELICLNID` AS `clnid`,
                          `TBL_DELIVERY`.`DELIVILLAGE` AS `village`,
                          `TBL_DELIVERY`.`DELIPLACE` AS `place`,
                          'deli' AS `serv`,
                          `TBL_DELIVERY`.`DELILAB` AS `labTest`,
                          `TBL_DELIVERY`.`id` AS `id`
                        from
                          `TBL_DELIVERY`
                        where
                          (
                            (`TBL_DELIVERY`.`DELISTATUS` < 3)
                            and (`TBL_DELIVERY`.`DELILAB` = 1)
                          )
                        union all
                        select
                          `TBL_IMCI1`.`C1REGID` AS `regid`,
                          `TBL_IMCI1`.`C1PROVIDEDDATE` AS `provideddate`,
                          `TBL_IMCI1`.`C1ORG` AS `org`,
                          `TBL_IMCI1`.`C1PROJECT` AS `projID`,
                          `TBL_IMCI1`.`C1DONOR` AS `donor`,
                          `TBL_IMCI1`.`C1TSP` AS `tspId`,
                          `TBL_IMCI1`.`C1CLNID` AS `clnid`,
                          `TBL_IMCI1`.`C1VILLAGE` AS `village`,
                          `TBL_IMCI1`.`C1PLACE` AS `place`,
                          'c1' AS `serv`,
                          `TBL_IMCI1`.`C1LAB` AS `labTest`,
                          `TBL_IMCI1`.`ID` AS `id`
                        from
                          `TBL_IMCI1`
                        where
                          (
                            (`TBL_IMCI1`.`C1STATUS` < 3)
                            and (`TBL_IMCI1`.`C1LAB` = 1)
                          )
                        union all
                        select
                          `TBL_IMCI2`.`C2REGID` AS `regid`,
                          `TBL_IMCI2`.`C2PROVIDEDDATE` AS `provideddate`,
                          `TBL_IMCI2`.`C2ORG` AS `org`,
                          `TBL_IMCI2`.`C2PROJECT` AS `projID`,
                          `TBL_IMCI2`.`C2DONOR` AS `donor`,
                          `TBL_IMCI2`.`C2TSP` AS `tspId`,
                          `TBL_IMCI2`.`C2CLNID` AS `clnid`,
                          `TBL_IMCI2`.`C2VILLAGE` AS `village`,
                          `TBL_IMCI2`.`C2PLACE` AS `place`,
                          'c2' AS `serv`,
                          `TBL_IMCI2`.`C2LAB` AS `labTest`,
                          `TBL_IMCI2`.`ID` AS `id`
                        from
                          `TBL_IMCI2`
                        where
                          (
                            (`TBL_IMCI2`.`C2STATUS` < 3)
                            and (`TBL_IMCI2`.`C2LAB` = 1)
                          )
                        union all
                        select
                          `TBL_IPD`.`IPDREGID` AS `regid`,
                          `TBL_IPD`.`IPDPROVIDEDDATE` AS `provideddate`,
                          `TBL_IPD`.`IPDORG` AS `org`,
                          `TBL_IPD`.`IPDPROJECT` AS `projID`,
                          `TBL_IPD`.`IPDDONOR` AS `donor`,
                          `TBL_IPD`.`IPDTSP` AS `tspId`,
                          `TBL_IPD`.`IPDCLNID` AS `clnid`,
                          `TBL_IPD`.`IPDVILLAGE` AS `village`,
                          `TBL_IPD`.`IPDPLACE` AS `place`,
                          'ipd' AS `serv`,
                          `TBL_IPD`.`IPDLAB` AS `labTest`,
                          `TBL_IPD`.`ID` AS `id`
                        from
                          `TBL_IPD`
                        where
                          (
                            (`TBL_IPD`.`IPDSTATUS` < 3)
                            and (`TBL_IPD`.`IPDLAB` = 1)
                          )
                      ) `a`
                      join `TBL_LAB` `b` on (
                        (
                          (`a`.`regid` = `b`.`LABREGID`)
                          and (`a`.`id` = `b`.`ID`)
                        )
                      )
                    )
                  where
                    (
                      (`b`.`LABTEST` = 1 OR a.labTest = 1)
                      and (`b`.`LABSTATUS` < 3)
                    )
                ) `t1`
                join `TBL_REG` `c` on ((`t1`.`regid` = `c`.`REGID`))
              )
              join `TBL_VILLAGE` `v` on ((`t1`.`labvillage` = `v`.`VILLAGE_CODE`))
            )
            join `TBL_TOWNSHIP` `tsp` on ((`t1`.`tspId` = `tsp`.`TSP_ID`))
          )
          join `TBL_CLINIC` `cln` on ((`t1`.`clnId` = `cln`.`CLN_ID`))
        )
        join `TBL_ORG` `org` on ((`t1`.`org` = `org`.`ORG_ID`))
      )
  ) `tt`