CREATE OR REPLACE VIEW `VIEW_PNC` AS
select
  `t`.`ORGNAME` AS `orgName`,
  `t`.`PNREGID` AS `RegId`,
  `t`.`regName` AS `PatientName`,
  `t`.`CLNNAME` AS `ClinicName`,
  `t`.`TSPNAME` AS `TownshipName`,
  `t`.`VILLAGENAME` AS `villageName`,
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
  `t`.`PNPROVIDEDDATE` AS `ProvidedDate`,(case when (ifnull(`t`.`PNLATE`,0) = 1) then 'Yes' else 'No' end) AS `Late`,
  (
    case `t`.`PNPLACE`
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
    case `t`.`PNPROVIDERPOSITION`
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
      when (`t`.`PNANSELFREP` = 999) then ''
      when (`t`.`PNANSELFREP` = NULL) then ''
      else `t`.`PNANSELFREP`
    end
  ) AS `ANSelfRep`,
  (
    case `t`.`PNP`
      when 999 then ''
      when NULL then ''
      else `t`.`PNP`
    end
  ) AS `P`,
  (
    case `t`.`PNA`
      when 999 then ''
      when NULL then ''
      else `t`.`PNA`
    end
  ) AS `A`,
  (
    case `t`.`PNBP`
      when NULL then ''
      else `t`.`PNBP`
    end
  ) AS `BP`,
  (
    case `t`.`PNTEMP`
      when 999 then ''
      when NULL then ''
      else `t`.`PNTEMP`
    end
  ) AS `Temp`,
  (
    case `t`.`PNTEMPUNIT`
      when 999 then ''
      when 999.9 then ''
      else (
        case `t`.`PNTEMPUNIT`
          when 1 then 'Fahrenheit'
          when 2 then 'Celsius'
          when 999 then ''
          when NULL then ''
          else `t`.`PNTEMPUNIT`
        end
      )
    end
  ) AS `TempUnit`,
  (
    case
      when (`t`.`PNPR` = 999) then ''
      when (`t`.`PNPR` = NULL) then ''
      else `t`.`PNPR`
    end
  ) AS `PR`,
  (
    case
      when (`t`.`PNRR` = 999) then ''
      when (`t`.`PNRR` = NULL) then ''
      else `t`.`PNRR`
    end
  ) AS `RR`,
  (
    case `t`.`PNLAB`
      when 1 then 'Yes'
      when 0 then 'No'
      else ''
    end
  ) AS `Lab`,
  (
    case `t`.`PNB1`
      when 999 then ''
      when NULL then ''
      else `t`.`PNB1`
    end
  ) AS `B1`,
  (
    case `t`.`PNB1UNIT`
      when 999 then ''
      when 999.9 then ''
      when NULL then ''
      when 1 then '10mg'
      when 2 then '50mg'
      when 3 then '100mg'
      else ''
    end
  ) AS `B1Unit`,
  (
    case `t`.`PNVITA`
      when 999 then ''
      when NULL then ''
      else `t`.`PNVITA`
    end
  ) AS `VitA`,
  (
    case `t`.`PNVITAUNIT`
      when 999 then ''
      when 999.9 then ''
      when NULL then ''
      when 1 then '0.25ml'
      when 2 then '0.2ml'
      else ''
    end
  ) AS `VitAUnit`,
  (
    case `t`.`PNFESO4`
      when 999 then ''
      when NULL then ''
      else `t`.`PNFESO4`
    end
  ) AS `FeSo4`,
  (
    case `t`.`PNHE`
      when 1 then 'Yes'
      when 999 then ''
      when NULL then ''
      when 0 then ''
      else ''
    end
  ) AS `HE`,
  (
    case `t`.`PNOUTCOME`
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
    case `t`.`PNREFTO`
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
    case `t`.`PNREFTOOTHER`
      when 'null' then ''
      when NULL then ''
      else `t`.`PNREFTOOTHER`
    end
  ) AS `ReferraltoOther`,
  (
    case `t`.`PNREFREASON`
      when 'null' then ''
      when NULL then ''
      else `t`.`PNREFREASON`
    end
  ) AS `Refreason`,
  (
    case `t`.`PNDEATHREASON`
      when 'null' then ''
      when NULL then ''
      else `t`.`PNDEATHREASON`
    end
  ) AS `Deathreason`,
  `t`.`PNDDELI` AS `DeliveryDate`,
  (
    nullif(
      concat_ws(
        ', ',
        if((`t`.`PNOXYTOCIN` = 1), 'IV/IM Oxytocin', NULL),
        if((`t`.`PNANTIBIOTICINJ` = 1), 'Antibiotic (IV/IM)', NULL),
        if((`t`.`PNMISO` = 1), 'Misoprostol Info', NULL),
        if(
          (`t`.`PNANTICONVULSANT` = 1),
          'V Anticonvulsant Info',
          NULL
        ),
        if((`t`.`PNMALARIATX` = 1), 'Malaria Treatment', NULL)
      ),
      ''
    )
  ) AS `Treatment`,
  (
    case `t`.`PNTXOTHER`
      when 'null' then ''
      when NULL then ''
      else `t`.`PNTXOTHER`
    end
  ) AS `OtherTreatment`,
  (
    case `t`.`PNDX`
      when 1 then 'Yes'
      when 999 then ''
      when NULL then ''
      when 0 then ''
      else ''
    end
  ) AS `Diagnosis`,
  (
    case `t`.`PNREMARK`
      when 'null' then ''
      when NULL then ''
      else `t`.`PNREMARK`
    end
  ) AS `ErrorCommentRemark`,
  date_format(`t`.`PNINSERT`, '%Y-%m-%d %H:%i:%s') AS `InsertDate`,
  date_format(`t`.`PNUPDATE`, '%Y-%m-%d %H:%i:%s') AS `ModifyDate`,
  `t`.`PNCLNID` AS `clnId`,
  `t`.`PNTSP` AS `tspId`,
  `t`.`PNVILLAGE` AS `Villagecode`,
  `t`.`PNPROJECT` AS `ProjID`,
  `t`.`PNORG` AS `org`,
  (
    case `t`.`PNFP`
      when 1 then 'Yes'
      when 999 then ''
      when NULL then ''
      when 0 then ''
      else ''
    end
  ) AS `pnFP`,
  (
    case `t`.`PNNBC`
      when 1 then 'Yes'
      when 2 then 'No'
      when 999 then ''
      when NULL then ''
      when 0 then ''
      else ''
    end
  ) AS `pnNBC`,
  (
    case
      when (`t`.`PNBSEX1` = 999) then ''
      when (`t`.`PNBSEX1` = 999.9) then ''
      when (`t`.`PNBSEX1` = NULL) then ''
      when (`t`.`PNBSEX1` = 1) then 'Male'
      when (`t`.`PNBSEX1` = 2) then 'Female'
      else ''
    end
  ) AS `BSex1`,
  (
    case
      when (`t`.`PNBSEX2` = 999) then ''
      when (`t`.`PNBSEX2` = 999.9) then ''
      when (`t`.`PNBSEX2` = NULL) then ''
      when (`t`.`PNBSEX2` = 1) then 'Male'
      when (`t`.`PNBSEX2` = 2) then 'Female'
      else ''
    end
  ) AS `BSex2`,
  (
    case
      when (`t`.`PNBSEX3` = 999) then ''
      when (`t`.`PNBSEX3` = 999.9) then ''
      when (`t`.`PNBSEX3` = NULL) then ''
      when (`t`.`PNBSEX3` = 1) then 'Male'
      when (`t`.`PNBSEX3` = 2) then 'Female'
      else ''
    end
  ) AS `BSex3`,
  (
    case `t`.`PNMIGRANT`
      when 1 then 'Yes'
      when 2 then 'No'
      else ''
    end
  ) AS `MigrantWorker`,
  (
    case `t`.`PNIDP`
      when 1 then 'Yes'
      when 2 then 'No'
      else ''
    end
  ) AS `IDP`,
  (
    case `t`.`PNDSEE`
      when 1 then 'No difficulty'
      when 2 then 'Some difficulties'
      when 3 then 'A lot of difficulties'
      when 4 then 'Cannot do it at all'
      when 9 then 'NA'
      else ''
    end
  ) AS `DSee`,
  (
    case `t`.`PNDHEAR`
      when 1 then 'No difficulty'
      when 2 then 'Some difficulties'
      when 3 then 'A lot of difficulties'
      when 4 then 'Cannot do it at all'
      when 9 then 'NA'
      else ''
    end
  ) AS `DHear`,
  (
    case `t`.`PNDWALK`
      when 1 then 'No difficulty'
      when 2 then 'Some difficulties'
      when 3 then 'A lot of difficulties'
      when 4 then 'Cannot do it at all'
      when 9 then 'NA'
      else ''
    end
  ) AS `DWalk`,
  (
    case `t`.`PNDREMBR`
      when 1 then 'No difficulty'
      when 2 then 'Some difficulties'
      when 3 then 'A lot of difficulties'
      when 4 then 'Cannot do it at all'
      when 9 then 'NA'
      else ''
    end
  ) AS `DRemember`,
  (
    case `t`.`PNDWASH`
      when 1 then 'No difficulty'
      when 2 then 'Some difficulties'
      when 3 then 'A lot of difficulties'
      when 4 then 'Cannot do it at all'
      when 9 then 'NA'
      else ''
    end
  ) AS `DWash`,
  (
    case `t`.`PNDCOMMU`
      when 1 then 'No difficulty'
      when 2 then 'Some difficulties'
      when 3 then 'A lot of difficulties'
      when 4 then 'Cannot do it at all'
      when 9 then 'NA'
      else ''
    end
  ) AS `DCommunication`,
  (
    case `t`.`PNDISABILITY`
      when 1 then 'Yes'
      when 2 then 'No'
      else ''
    end
  ) AS `Disability`,
  `t`.`PNUSRLOGIN` AS `USERNAME`
from
  (
    select
      `tt`.`id` AS `id`,
      `tt`.`PNREGID` AS `PNREGID`,
      `tt`.`PNPROVIDEDDATE` AS `PNPROVIDEDDATE`,
      `tt`.`PNAGE` AS `PNAGE`,
      `tt`.`PNTYPE` AS `PNTYPE`,
      `tt`.`PNDONOR` AS `PNDONOR`,
      `tt`.`PNORG` AS `PNORG`,
      `tt`.`PNPROJECT` AS `PNPROJECT`,
      `tt`.`PNTSP` AS `PNTSP`,
      `tt`.`PNPLACE` AS `PNPLACE`,
      `tt`.`PNVILLAGE` AS `PNVILLAGE`,
      `tt`.`PNPROVIDERNAME` AS `PNPROVIDERNAME`,
      `tt`.`PNANSELFREP` AS `PNANSELFREP`,
      `tt`.`PNPROVIDERPOSITION` AS `PNPROVIDERPOSITION`,
      `tt`.`PNUSRLOGIN` AS `PNUSRLOGIN`,
      `tt`.`PNWT` AS `PNWT`,
      `tt`.`PNHT` AS `PNHT`,
      `tt`.`PNBP` AS `PNBP`,
      `tt`.`PNPR` AS `PNPR`,
      `tt`.`PNRR` AS `PNRR`,
      `tt`.`PNTEMP` AS `PNTEMP`,
      `tt`.`PNP` AS `PNP`,
      `tt`.`PNA` AS `PNA`,
      `tt`.`PNANAEMIA` AS `PNANAEMIA`,
      `tt`.`PNNIPPLE` AS `PNNIPPLE`,
      `tt`.`PNUTRCONTRACTION` AS `PNUTRCONTRACTION`,
      `tt`.`PNVAGBLEEDING` AS `PNVAGBLEEDING`,
      `tt`.`PNWOUNDCOND` AS `PNWOUNDCOND`,
      `tt`.`PNLAB` AS `PNLAB`,
      `tt`.`PNSEPSIS` AS `PNSEPSIS`,
      `tt`.`PNPPH` AS `PNPPH`,
      `tt`.`PNRPOC` AS `PNRPOC`,
      `tt`.`PNECLAMPSIA` AS `PNECLAMPSIA`,
      `tt`.`PNBTABSCESS` AS `PNBTABSCESS`,
      `tt`.`PNINF` AS `PNINF`,
      `tt`.`PNMALARIA` AS `PNMALARIA`,
      `tt`.`PNTRANSFUSION` AS `PNTRANSFUSION`,
      `tt`.`PNMVA` AS `PNMVA`,
      `tt`.`PNREMOVALPLACENTA` AS `PNREMOVALPLACENTA`,
      `tt`.`PNOXYTOCIN` AS `PNOXYTOCIN`,
      `tt`.`PNANTIBIOTICINJ` AS `PNANTIBIOTICINJ`,
      `tt`.`PNMISO` AS `PNMISO`,
      `tt`.`PNANTICONVULSANT` AS `PNANTICONVULSANT`,
      `tt`.`PNMALARIATX` AS `PNMALARIATX`,
      `tt`.`PNB1` AS `PNB1`,
      `tt`.`PNVITA` AS `PNVITA`,
      `tt`.`PNFESO4` AS `PNFESO4`,
      `tt`.`PNFP` AS `PNFP`,
      `tt`.`PNOUTCOME` AS `PNOUTCOME`,
      `tt`.`PNREFTO` AS `PNREFTO`,
      `tt`.`PNREFTOOTHER` AS `PNREFTOOTHER`,
      `tt`.`PNREFREASON` AS `PNREFREASON`,
      `tt`.`PNDEATHREASON` AS `PNDEATHREASON`,
      `tt`.`PNINSERT` AS `PNINSERT`,
      `tt`.`PNHE` AS `PNHE`,
      `tt`.`PNDDELI` AS `PNDDELI`,
      `tt`.`PN3DAYS` AS `PN3DAYS`,
      `tt`.`PNB1UNIT` AS `PNB1UNIT`,
      `tt`.`PNANTIBIOTICPO` AS `PNANTIBIOTICPO`,
      `tt`.`PNTEO` AS `PNTEO`,
      `tt`.`PNTX` AS `PNTX`,
      `tt`.`PNDXOTHER` AS `PNDXOTHER`,
      `tt`.`PNTXOTHER` AS `PNTXOTHER`,
      `tt`.`PNAGEUNIT` AS `PNAGEUNIT`,
      `tt`.`PNDX` AS `PNDX`,
      `tt`.`PNTEMPUNIT` AS `PNTEMPUNIT`,
      `tt`.`PNVITAUNIT` AS `PNVITAUNIT`,
      `tt`.`PNCLNID` AS `PNCLNID`,
      `tt`.`PNUPDATE` AS `PNUPDATE`,
      `tt`.`PNSTATUS` AS `PNSTATUS`,`tt`.`PNLATE` AS `PNLATE`,
      `tt`.`PNSYNC` AS `PNSYNC`,
      `tt`.`PNREMARK` AS `PNREMARK`,
      `tt`.`PNNBC` AS `PNNBC`,
      `tt`.`PNMIGRANT` AS `PNMIGRANT`,
      `tt`.`PNIDP` AS `PNIDP`,
      `tt`.`PNDSEE` AS `PNDSEE`,
      `tt`.`PNDHEAR` AS `PNDHEAR`,
      `tt`.`PNDWALK` AS `PNDWALK`,
      `tt`.`PNDREMBR` AS `PNDREMBR`,
      `tt`.`PNDWASH` AS `PNDWASH`,
      `tt`.`PNDCOMMU` AS `PNDCOMMU`,
      `tt`.`PNDISABILITY` AS `PNDISABILITY`,
      `tt`.`PNBSEX1` AS `PNBSEX1`,
      `tt`.`PNBSEX2` AS `PNBSEX2`,
      `tt`.`PNBSEX3` AS `PNBSEX3`,
      `b`.`REGAGE` AS `regAge`,
      `b`.`REGAGEUNIT` AS `regAgeUnit`,
      `b`.`REGDATE` AS `regDate`,
      (
        (
          to_days(`tt`.`PNPROVIDEDDATE`) - to_days(`b`.`REGDATE`)
        ) + (`b`.`REGAGE` * `b`.`REGAGEUNIT`)
      ) AS `ageinday`,
      `b`.`REGSEX` AS `regSex`,
      `b`.`REGNAME` AS `regName`,
      `org`.`ORG_NAME` AS `ORGNAME`,
      `cln`.`CLN_NAME` AS `CLNNAME`,
      `pro`.`PROJECT_NAME` AS `project_Name`,
      `tsp`.`TSP_NAME` AS `TSPNAME`,
      `v`.`VILLAGE_NAME` AS `VILLAGENAME`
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
                      `a`.`PNREGID` AS `PNREGID`,
                      `a`.`PNPROVIDEDDATE` AS `PNPROVIDEDDATE`,
                      `a`.`PNAGE` AS `PNAGE`,
                      `a`.`PNTYPE` AS `PNTYPE`,
                      `a`.`PNDONOR` AS `PNDONOR`,
                      `a`.`PNORG` AS `PNORG`,
                      `a`.`PNPROJECT` AS `PNPROJECT`,
                      `a`.`PNTSP` AS `PNTSP`,
                      `a`.`PNPLACE` AS `PNPLACE`,
                      `a`.`PNVILLAGE` AS `PNVILLAGE`,
                      `a`.`PNPROVIDERNAME` AS `PNPROVIDERNAME`,
                      `a`.`PNANSELFREP` AS `PNANSELFREP`,
                      `a`.`PNPROVIDERPOSITION` AS `PNPROVIDERPOSITION`,
                      `a`.`PNUSRLOGIN` AS `PNUSRLOGIN`,
                      `a`.`PNWT` AS `PNWT`,
                      `a`.`PNHT` AS `PNHT`,
                      `a`.`PNBP` AS `PNBP`,
                      `a`.`PNPR` AS `PNPR`,
                      `a`.`PNRR` AS `PNRR`,
                      `a`.`PNTEMP` AS `PNTEMP`,
                      `a`.`PNP` AS `PNP`,
                      `a`.`PNA` AS `PNA`,
                      `a`.`PNANAEMIA` AS `PNANAEMIA`,
                      `a`.`PNNIPPLE` AS `PNNIPPLE`,
                      `a`.`PNUTRCONTRACTION` AS `PNUTRCONTRACTION`,
                      `a`.`PNVAGBLEEDING` AS `PNVAGBLEEDING`,
                      `a`.`PNWOUNDCOND` AS `PNWOUNDCOND`,
                      `a`.`PNLAB` AS `PNLAB`,
                      `a`.`PNSEPSIS` AS `PNSEPSIS`,
                      `a`.`PNPPH` AS `PNPPH`,
                      `a`.`PNRPOC` AS `PNRPOC`,
                      `a`.`PNECLAMPSIA` AS `PNECLAMPSIA`,
                      `a`.`PNBTABSCESS` AS `PNBTABSCESS`,
                      `a`.`PNINF` AS `PNINF`,
                      `a`.`PNMALARIA` AS `PNMALARIA`,
                      `a`.`PNTRANSFUSION` AS `PNTRANSFUSION`,
                      `a`.`PNMVA` AS `PNMVA`,
                      `a`.`PNREMOVALPLACENTA` AS `PNREMOVALPLACENTA`,
                      `a`.`PNOXYTOCIN` AS `PNOXYTOCIN`,
                      `a`.`PNANTIBIOTICINJ` AS `PNANTIBIOTICINJ`,
                      `a`.`PNMISO` AS `PNMISO`,
                      `a`.`PNANTICONVULSANT` AS `PNANTICONVULSANT`,
                      `a`.`PNMALARIATX` AS `PNMALARIATX`,
                      `a`.`PNB1` AS `PNB1`,
                      `a`.`PNVITA` AS `PNVITA`,
                      `a`.`PNFESO4` AS `PNFESO4`,
                      `a`.`PNFP` AS `PNFP`,
                      `a`.`PNOUTCOME` AS `PNOUTCOME`,
                      `a`.`PNREFTO` AS `PNREFTO`,
                      `a`.`PNREFTOOTHER` AS `PNREFTOOTHER`,
                      `a`.`PNREFREASON` AS `PNREFREASON`,
                      `a`.`PNDEATHREASON` AS `PNDEATHREASON`,
                      `a`.`PNINSERT` AS `PNINSERT`,
                      `a`.`PNHE` AS `PNHE`,
                      `a`.`PNDDELI` AS `PNDDELI`,
                      `a`.`PN3DAYS` AS `PN3DAYS`,
                      `a`.`PNB1UNIT` AS `PNB1UNIT`,
                      `a`.`PNANTIBIOTICPO` AS `PNANTIBIOTICPO`,
                      `a`.`PNTEO` AS `PNTEO`,
                      `a`.`PNTX` AS `PNTX`,
                      `a`.`PNDXOTHER` AS `PNDXOTHER`,
                      `a`.`PNTXOTHER` AS `PNTXOTHER`,
                      `a`.`PNAGEUNIT` AS `PNAGEUNIT`,
                      `a`.`PNDX` AS `PNDX`,
                      `a`.`PNTEMPUNIT` AS `PNTEMPUNIT`,
                      `a`.`PNVITAUNIT` AS `PNVITAUNIT`,
                      `a`.`PNCLNID` AS `PNCLNID`,
                      `a`.`PNUPDATE` AS `PNUPDATE`,
                      `a`.`PNSTATUS` AS `PNSTATUS`,`a`.`PNLATE` AS `PNLATE`,
                      `a`.`PNSYNC` AS `PNSYNC`,
                      `a`.`PNREMARK` AS `PNREMARK`,
                      `a`.`PNNBC` AS `PNNBC`,
                      `a`.`PNMIGRANT` AS `PNMIGRANT`,
                      `a`.`PNIDP` AS `PNIDP`,
                      `a`.`PNDSEE` AS `PNDSEE`,
                      `a`.`PNDHEAR` AS `PNDHEAR`,
                      `a`.`PNDWALK` AS `PNDWALK`,
                      `a`.`PNDREMBR` AS `PNDREMBR`,
                      `a`.`PNDWASH` AS `PNDWASH`,
                      `a`.`PNDCOMMU` AS `PNDCOMMU`,
                      `a`.`PNDISABILITY` AS `PNDISABILITY`,
                      `a`.`PNBSEX1` AS `PNBSEX1`,
                      `a`.`PNBSEX2` AS `PNBSEX2`,
                      `a`.`PNBSEX3` AS `PNBSEX3`
                    from
                      `devfacility`.`TBL_PNC` `a`
                    where
                      (`a`.`PNSTATUS` < 3)
                  ) `tt`
                  left join `devfacility`.`TBL_REG` `b` on ((`tt`.`PNREGID` = `b`.`REGID`))
                )
                left join `devfacility`.`TBL_VILLAGE` `v` on ((`tt`.`PNVILLAGE` = `v`.`VILLAGE_CODE`))
              )
              left join `devfacility`.`TBL_TOWNSHIP` `tsp` on ((`tt`.`PNTSP` = `tsp`.`TSP_ID`))
            )
            left join `devfacility`.`TBL_CLINIC` `cln` on ((`tt`.`PNCLNID` = `cln`.`CLN_ID`))
          )
          left join `devfacility`.`TBL_PROJECT` `pro` on ((`tt`.`PNPROJECT` = `pro`.`PROJECT_ID`))
        )
        left join `devfacility`.`TBL_ORG` `org` on ((`tt`.`PNORG` = `org`.`ORG_ID`))
      )
  ) `t`