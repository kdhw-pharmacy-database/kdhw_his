CREATE OR REPLACE VIEW `VIEW_REGSERVICE1` AS
select
  `org`.`ORG_NAME` AS `ORGNAME`,
  `b`.`REGID` AS `regid`,
  `reg`.`REGNAME` AS `PatientName`,
  `reg`.`REGDATE` AS `regDate`,
  `b`.`provideddate` AS `provideddate`,
  `tsp`.`TSP_NAME` AS `TSPNAME`,
  `v`.`VILLAGE_NAME` AS `VILLAGENAME`,
  (
    case
      when (`reg`.`REGSEX` = 1) then 'Male'
      else 'Female '
    end
  ) AS `Sex`,
  (
    case
      when (
        (
          (to_days(curdate()) - to_days(`reg`.`REGDATE`)) + (`reg`.`REGAGE` * `reg`.`REGAGEUNIT`)
        ) >= 365
      ) then format(
        (
          (
            (to_days(curdate()) - to_days(`reg`.`REGDATE`)) + (`reg`.`REGAGE` * `reg`.`REGAGEUNIT`)
          ) / 365
        ),
        0
      )
      when (
        (
          (
            (to_days(curdate()) - to_days(`reg`.`REGDATE`)) + (`reg`.`REGAGE` * `reg`.`REGAGEUNIT`)
          ) < 365
        )
        and (
          (
            (to_days(curdate()) - to_days(`reg`.`REGDATE`)) + (`reg`.`REGAGE` * `reg`.`REGAGEUNIT`)
          ) >= 30
        )
      ) then format(
        (
          (
            (to_days(curdate()) - to_days(`reg`.`REGDATE`)) + (`reg`.`REGAGE` * `reg`.`REGAGEUNIT`)
          ) / 30
        ),
        0
      )
      else format(
        (
          (to_days(curdate()) - to_days(`reg`.`REGDATE`)) + (`reg`.`REGAGE` * `reg`.`REGAGEUNIT`)
        ),
        0
      )
    end
  ) AS `Age`,
  (
    case
      when (
        (
          (`b`.`provideddate` - `reg`.`REGDATE`) + (`reg`.`REGAGE` * `reg`.`REGAGEUNIT`)
        ) >= 365
      ) then 'Year'
      when (
        (
          (
            (`b`.`provideddate` - `reg`.`REGDATE`) + (`reg`.`REGAGE` * `reg`.`REGAGEUNIT`)
          ) < 365
        )
        and (
          (
            (`b`.`provideddate` - `reg`.`REGDATE`) + (`reg`.`REGAGE` * `reg`.`REGAGEUNIT`)
          ) >= 30
        )
      ) then 'Month'
      else 'Day'
    end
  ) AS `AgeUnit`,
  (
    case `reg`.`REGPLACE`
      when 1 then 'Clinic'
      when 2 then 'Outreach'
      when 3 then 'Volunteer'
      else ''
    end
  ) AS `Place`,
  (
    case
      when (`reg`.`REGJOB` is null) then ''
      else `reg`.`REGJOB`
    end
  ) AS `Job`,
  (
    case `reg`.`REGEDU`
      when 1 then 'illitreate'
      when 2 then 'Primary'
      when 3 then 'Middle'
      when 4 then 'High School'
      when 5 then 'Graduated'
      when 6 then 'Post Graduated'
      when 0 then ''
      when 999 then ''
      when NULL then ''
      else ''
    end
  ) AS `Education`,
  (
    case `reg`.`REGTYPE`
      when 1 then 'New'
      when 2 then 'Old'
      else ''
    end
  ) AS `Type`,
  (
    case `reg`.`REGMARITAL`
      when 1 then 'Single'
      when 2 then 'Married'
      when 3 then 'Separated'
      when 4 then 'Divoced'
      when 5 then 'Widow/Widower'
      when 6 then 'Other'
      when 0 then ''
      when 999 then ''
      when NULL then ''
      else ''
    end
  ) AS `MaritalStatus`,
  (
    case
      when (`reg`.`REGSPOUSE` is null) then ''
      else `reg`.`REGSPOUSE`
    end
  ) AS `SpouseName`,
  (
    case
      when (`reg`.`REGFATHER` is null) then ''
      else `reg`.`REGFATHER`
    end
  ) AS `FatherName`,
  (
    case
      when (`reg`.`REGMOTHER` is null) then ''
      else `reg`.`REGMOTHER`
    end
  ) AS `MotherName`,
  (
    case
      when (`reg`.`REGADDRESS` is null) then ''
      else `reg`.`REGADDRESS`
    end
  ) AS `Address`,
  (
    case
      when (`reg`.`REGPH` is null) then ''
      else `reg`.`REGPH`
    end
  ) AS `Phone`,
  (
    case
      when (`reg`.`REGETHNIC` is null) then ''
      else `reg`.`REGETHNIC`
    end
  ) AS `Ethnic`,
  (
    case
      when (`reg`.`REGREFFROM` is null) then ''
      else `reg`.`REGREFFROM`
    end
  ) AS `Referfrom`,
  (
    case
      when (`reg`.`REGREMARK` is null) then ''
      else `reg`.`REGREMARK`
    end
  ) AS `Remark`,
  `reg`.`REGETHNICO` AS `EthnicOther`,
  (
    case `reg`.`REGMIGRANT`
      when 1 then 'Yes'
      when 2 then 'No'
      when NULL then ''
      else ''
    end
  ) AS `MIGRANT`,
  (
    case `reg`.`REGIDP`
      when 1 then 'Yes'
      when 2 then 'No'
      when NULL then ''
      else ''
    end
  ) AS `IDP`,
  (
    case `reg`.`REGDSEE`
      when 1 then 'No difficulty'
      when 2 then 'Some difficulties'
      when 3 then 'A lot of difficulties'
      when 4 then 'Cannot do it at all'
      when 9 then 'NA'
      when 999 then 'NA'
      when NULL then ''
      else ''
    end
  ) AS `SEE`,
  (
    case `reg`.`REGDHEAR`
      when 1 then 'No difficulty'
      when 2 then 'Some difficulties'
      when 3 then 'A lot of difficulties'
      when 4 then 'Cannot do it at all'
      when 9 then 'NA'
      when 999 then 'NA'
      when NULL then ''
      else ''
    end
  ) AS `HEAR`,
  (
    case `reg`.`REGDWALK`
      when 1 then 'No difficulty'
      when 2 then 'Some difficulties'
      when 3 then 'A lot of difficulties'
      when 4 then 'Cannot do it at all'
      when 9 then 'NA'
      when 999 then 'NA'
      when NULL then ''
      else ''
    end
  ) AS `WALK`,
  (
    case `reg`.`REGDREMBR`
      when 1 then 'No difficulty'
      when 2 then 'Some difficulties'
      when 3 then 'A lot of difficulties'
      when 4 then 'Cannot do it at all'
      when 9 then 'NA'
      when 999 then 'NA'
      when NULL then ''
      else ''
    end
  ) AS `REMEMBER`,
  (
    case `reg`.`REGDWASH`
      when 1 then 'No difficulty'
      when 2 then 'Some difficulties'
      when 3 then 'A lot of difficulties'
      when 4 then 'Cannot do it at all'
      when 9 then 'NA'
      when 999 then 'NA'
      when NULL then ''
      else ''
    end
  ) AS `WASH`,
  (
    case `reg`.`REGDCOMMU`
      when 1 then 'No difficulty'
      when 2 then 'Some difficulties'
      when 3 then 'A lot of difficulties'
      when 4 then 'Cannot do it at all'
      when 9 then 'NA'
      when 999 then 'NA'
      when NULL then ''
      else ''
    end
  ) AS `COMMUNICATE`,
  (
    case `reg`.`REGDISABILITY`
      when 1 then 'Yes'
      when 2 then 'No'
      when NULL then ''
      else ''
    end
  ) AS `DISABILITY`,
  `reg`.`REGINSERT` AS `InsertDate`,
  `reg`.`REGUPDATE` AS `ModifyDate`,
  `b`.`org` AS `org`,
  `b`.`TSPID` AS `tspId`,
  `b`.`CLNID` AS `clnid`,
  `b`.`VILLAGECODE` AS `villagecode`,
  (
    case `reg`.`REGORG`
      when 'CPI-01' then 'BTSDN'
      when 'CPI-02' then 'KcBC'
      when 'CPI-03' then 'KrBC'
      when 'CPPI-04' then 'KnMHC'
      when 'CPI-05' then 'KDHW'
      when 'CPI-06' then 'BMA'
      when 'CPI-07' then 'BPHWT'
      when 'CPI-08' then 'MNHC'
      when 'CPI-09' then 'ALF'
      when 'CPI-10' then 'HSN'
      when 'CPI-11' then 'YMCA'
      when 'CPI-12' then 'CHDN'
      when 'CPI-13' then 'MAM'
      when 'CPI-14' then 'ENDO'
      when 'CPI-15' then 'YSDA'
      when 'CPI-16' then 'TNTH'
      when 'CPI-17' then 'SSDF'
      when 'CPI-18' then 'LTLHC'
      when 'CPI-19' then 'THC'
      when 'CPI-63' then 'SBPHWT'
      when 'CPI-86' then 'NK'
      when 'CPI-99' then 'CPI'
      else ''
    end
  ) AS `regOrg`,
  `b`.`project` AS `projid`,
  `reg`.`REGUSRLOGIN` AS `username`
from
  (
    (
      (
        (
          (
            select
              `a`.`regid` AS `REGID`,
              `a`.`provideddate` AS `provideddate`,
              `a`.`org` AS `org`,
              `a`.`project` AS `project`,
              `a`.`donor` AS `DONOR`,
              `a`.`tspid` AS `TSPID`,
              `a`.`clnid` AS `CLNID`,
              `a`.`villagecode` AS `VILLAGECODE`,
              `a`.`place` AS `PLACE`,
              `a`.`serv` AS `SERV`
            from
              (
                select
                  `devfacility`.`TBL_GM`.`GMREGID` AS `regid`,
                  `devfacility`.`TBL_GM`.`GMPROVIDEDDATE` AS `provideddate`,
                  `devfacility`.`TBL_GM`.`GMORG` AS `org`,
                  `devfacility`.`TBL_GM`.`GMPROJECT` AS `project`,
                  `devfacility`.`TBL_GM`.`GMDONOR` AS `donor`,
                  `devfacility`.`TBL_GM`.`GMTSP` AS `tspid`,
                  `devfacility`.`TBL_GM`.`GMCLNID` AS `clnid`,
                  `devfacility`.`TBL_GM`.`GMVILLAGE` AS `villagecode`,
                  `devfacility`.`TBL_GM`.`GMPLACE` AS `place`,
                  'gm' AS `serv`
                from
                  `devfacility`.`TBL_GM`
                where
                  (`devfacility`.`TBL_GM`.`GMSTATUS` < 3)
                union all
                select
                  `devfacility`.`TBL_SURGOPD`.`GMREGID` AS `regid`,
                  `devfacility`.`TBL_SURGOPD`.`GMPROVIDEDDATE` AS `provideddate`,
                  `devfacility`.`TBL_SURGOPD`.`GMORG` AS `org`,
                  `devfacility`.`TBL_SURGOPD`.`GMPROJECT` AS `project`,
                  `devfacility`.`TBL_SURGOPD`.`GMDONOR` AS `donor`,
                  `devfacility`.`TBL_SURGOPD`.`GMTSP` AS `tspid`,
                  `devfacility`.`TBL_SURGOPD`.`GMCLNID` AS `clnid`,
                  `devfacility`.`TBL_SURGOPD`.`GMVILLAGE` AS `villagecode`,
                  `devfacility`.`TBL_SURGOPD`.`GMPLACE` AS `place`,
                  'gm' AS `serv`
                from
                  `devfacility`.`TBL_SURGOPD`
                where
                  (
                    (`devfacility`.`TBL_SURGOPD`.`GMSTATUS` < 3)
                  )
                union all
                select
                  `devfacility`.`TBL_MEDOPD`.`GMREGID` AS `regid`,
                  `devfacility`.`TBL_MEDOPD`.`GMPROVIDEDDATE` AS `provideddate`,
                  `devfacility`.`TBL_MEDOPD`.`GMORG` AS `org`,
                  `devfacility`.`TBL_MEDOPD`.`GMPROJECT` AS `project`,
                  `devfacility`.`TBL_MEDOPD`.`GMDONOR` AS `donor`,
                  `devfacility`.`TBL_MEDOPD`.`GMTSP` AS `tspid`,
                  `devfacility`.`TBL_MEDOPD`.`GMCLNID` AS `clnid`,
                  `devfacility`.`TBL_MEDOPD`.`GMVILLAGE` AS `villagecode`,
                  `devfacility`.`TBL_MEDOPD`.`GMPLACE` AS `place`,
                  'gm' AS `serv`
                from
                  `devfacility`.`TBL_MEDOPD`
                where
                  (
                    (`devfacility`.`TBL_MEDOPD`.`GMSTATUS` < 3)
                  )
                union all
                select
                  `devfacility`.`TBL_FP`.`FPREGID` AS `regid`,
                  `devfacility`.`TBL_FP`.`FPPROVIDEDDATE` AS `provideddate`,
                  `devfacility`.`TBL_FP`.`FPORG` AS `org`,
                  `devfacility`.`TBL_FP`.`FPPROJECT` AS `project`,
                  `devfacility`.`TBL_FP`.`FPDONOR` AS `donor`,
                  `devfacility`.`TBL_FP`.`FPTSP` AS `tspid`,
                  `devfacility`.`TBL_FP`.`FPCLNID` AS `clnid`,
                  `devfacility`.`TBL_FP`.`FPVILLAGE` AS `villagecode`,
                  `devfacility`.`TBL_FP`.`FPPLACE` AS `place`,
                  'fp' AS `serv`
                from
                  `devfacility`.`TBL_FP`
                where
                  (`devfacility`.`TBL_FP`.`FPSTATUS` < 3)
                union all
                select
                  `devfacility`.`TBL_RH`.`RHREGID` AS `regid`,
                  `devfacility`.`TBL_RH`.`RHPROVIDEDDATE` AS `provideddate`,
                  `devfacility`.`TBL_RH`.`RHORG` AS `org`,
                  `devfacility`.`TBL_RH`.`RHPROJECT` AS `project`,
                  `devfacility`.`TBL_RH`.`RHDONOR` AS `donor`,
                  `devfacility`.`TBL_RH`.`RHTSP` AS `tspid`,
                  `devfacility`.`TBL_RH`.`RHCLNID` AS `clnid`,
                  `devfacility`.`TBL_RH`.`RHVILLAGE` AS `villagecode`,
                  `devfacility`.`TBL_RH`.`RHPLACE` AS `place`,
                  'rh' AS `serv`
                from
                  `devfacility`.`TBL_RH`
                where
                  (`devfacility`.`TBL_RH`.`RHSTATUS` < 3)
                union all
                select
                  `devfacility`.`TBL_ANC`.`ANREGID` AS `regid`,
                  `devfacility`.`TBL_ANC`.`ANPROVIDEDDATE` AS `provideddate`,
                  `devfacility`.`TBL_ANC`.`ANORG` AS `org`,
                  `devfacility`.`TBL_ANC`.`ANPROJECT` AS `project`,
                  `devfacility`.`TBL_ANC`.`ANDONOR` AS `donor`,
                  `devfacility`.`TBL_ANC`.`ANTSP` AS `tspid`,
                  `devfacility`.`TBL_ANC`.`ANCLNID` AS `clnid`,
                  `devfacility`.`TBL_ANC`.`ANVILLAGE` AS `villagecode`,
                  `devfacility`.`TBL_ANC`.`ANPLACE` AS `place`,
                  'an' AS `serv`
                from
                  `devfacility`.`TBL_ANC`
                where
                  (`devfacility`.`TBL_ANC`.`ANSTATUS` < 3)
                union all
                select
                  `devfacility`.`TBL_PNC`.`PNREGID` AS `regid`,
                  `devfacility`.`TBL_PNC`.`PNPROVIDEDDATE` AS `provideddate`,
                  `devfacility`.`TBL_PNC`.`PNORG` AS `org`,
                  `devfacility`.`TBL_PNC`.`PNPROJECT` AS `project`,
                  `devfacility`.`TBL_PNC`.`PNDONOR` AS `donor`,
                  `devfacility`.`TBL_PNC`.`PNTSP` AS `tspid`,
                  `devfacility`.`TBL_PNC`.`PNCLNID` AS `clnid`,
                  `devfacility`.`TBL_PNC`.`PNVILLAGE` AS `villagecode`,
                  `devfacility`.`TBL_PNC`.`PNPLACE` AS `place`,
                  'pn' AS `serv`
                from
                  `devfacility`.`TBL_PNC`
                where
                  (`devfacility`.`TBL_PNC`.`PNSTATUS` < 3)
                union all
                select
                  `devfacility`.`TBL_DELIVERY`.`DELIREGID` AS `regid`,
                  `devfacility`.`TBL_DELIVERY`.`DELIPROVIDEDDATE` AS `provideddate`,
                  `devfacility`.`TBL_DELIVERY`.`DELIORG` AS `org`,
                  `devfacility`.`TBL_DELIVERY`.`DELIPROJECT` AS `project`,
                  `devfacility`.`TBL_DELIVERY`.`DELIDONOR` AS `donor`,
                  `devfacility`.`TBL_DELIVERY`.`DELITSP` AS `tspid`,
                  `devfacility`.`TBL_DELIVERY`.`DELICLNID` AS `clnid`,
                  `devfacility`.`TBL_DELIVERY`.`DELIVILLAGE` AS `villagecode`,
                  `devfacility`.`TBL_DELIVERY`.`DELIPLACE` AS `place`,
                  'deli' AS `serv`
                from
                  `devfacility`.`TBL_DELIVERY`
                where
                  (`devfacility`.`TBL_DELIVERY`.`DELISTATUS` < 3)
                union all
                select
                  `devfacility`.`TBL_IMCI1`.`C1REGID` AS `regid`,
                  `devfacility`.`TBL_IMCI1`.`C1PROVIDEDDATE` AS `provideddate`,
                  `devfacility`.`TBL_IMCI1`.`C1ORG` AS `org`,
                  `devfacility`.`TBL_IMCI1`.`C1PROJECT` AS `project`,
                  `devfacility`.`TBL_IMCI1`.`C1DONOR` AS `donor`,
                  `devfacility`.`TBL_IMCI1`.`C1TSP` AS `tspid`,
                  `devfacility`.`TBL_IMCI1`.`C1CLNID` AS `clnid`,
                  `devfacility`.`TBL_IMCI1`.`C1VILLAGE` AS `villagecode`,
                  `devfacility`.`TBL_IMCI1`.`C1PLACE` AS `place`,
                  'c1' AS `serv`
                from
                  `devfacility`.`TBL_IMCI1`
                where
                  (`devfacility`.`TBL_IMCI1`.`C1STATUS` < 3)
                union all
                select
                  `devfacility`.`TBL_IMCI2`.`C2REGID` AS `regid`,
                  `devfacility`.`TBL_IMCI2`.`C2PROVIDEDDATE` AS `provideddate`,
                  `devfacility`.`TBL_IMCI2`.`C2ORG` AS `org`,
                  `devfacility`.`TBL_IMCI2`.`C2PROJECT` AS `project`,
                  `devfacility`.`TBL_IMCI2`.`C2DONOR` AS `donor`,
                  `devfacility`.`TBL_IMCI2`.`C2TSP` AS `tspid`,
                  `devfacility`.`TBL_IMCI2`.`C2CLNID` AS `clnid`,
                  `devfacility`.`TBL_IMCI2`.`C2VILLAGE` AS `villagecode`,
                  `devfacility`.`TBL_IMCI2`.`C2PLACE` AS `place`,
                  'c2' AS `serv`
                from
                  `devfacility`.`TBL_IMCI2`
                where
                  (`devfacility`.`TBL_IMCI2`.`C2STATUS` < 3)
                union all
                select
                  `devfacility`.`TBL_IPD`.`IPDREGID` AS `regid`,
                  `devfacility`.`TBL_IPD`.`IPDPROVIDEDDATE` AS `provideddate`,
                  `devfacility`.`TBL_IPD`.`IPDORG` AS `org`,
                  `devfacility`.`TBL_IPD`.`IPDPROJECT` AS `projID`,
                  `devfacility`.`TBL_IPD`.`IPDDONOR` AS `donor`,
                  `devfacility`.`TBL_IPD`.`IPDTSP` AS `tspId`,
                  `devfacility`.`TBL_IPD`.`IPDCLNID` AS `clnid`,
                  `devfacility`.`TBL_IPD`.`IPDVILLAGE` AS `village`,
                  `devfacility`.`TBL_IPD`.`IPDPLACE` AS `place`,
                  'ipd' AS `serv`
                from
                  `devfacility`.`TBL_IPD`
                where
                  (
                    (`devfacility`.`TBL_IPD`.`IPDSTATUS` < 3)
                    and (`devfacility`.`TBL_IPD`.`IPDLAB` = 1)
                  )
              ) `a`
          ) `b`
          join `devfacility`.`TBL_REG` `reg` on ((`b`.`REGID` = `reg`.`REGID`))
        )
        join `devfacility`.`TBL_VILLAGE` `v` on ((`b`.`VILLAGECODE` = `v`.`VILLAGE_CODE`))
      )
      join `devfacility`.`TBL_TOWNSHIP` `tsp` on ((`b`.`TSPID` = `tsp`.`TSP_ID`))
    )
    join `devfacility`.`TBL_ORG` `org` on ((`b`.`org` = `org`.`ORG_ID`))
  )
where
  (`reg`.`REGSTATUS` < 3)