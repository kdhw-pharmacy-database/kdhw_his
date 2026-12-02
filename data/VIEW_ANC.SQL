CREATE OR REPLACE VIEW `VIEW_ANC` AS 
select
  `t`.`orgName` AS `ORGNAME`,
  `t`.`ANREGID` AS `RegId`,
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
  `t`.`ANPROVIDEDDATE` AS `ProvidedDate`,(case when (ifnull(`t`.`ANLATE`,0) = 1) then 'Yes' else 'No' end) AS `Late`,
  (
    case `t`.`ANPLACE`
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
    case `t`.`ANPROVIDERPOSITION`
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
      when (`t`.`ANG` = 999) then ''
      when (`t`.`ANG` = 999.9) then ''
      when (`t`.`ANG` = NULL) then ''
      else `t`.`ANG`
    end
  ) AS `G`,
  (
    case `t`.`ANP`
      when 999 then ''
      when 999.9 then ''
      when NULL then ''
      else `t`.`ANP`
    end
  ) AS `P`,
  (
    case `t`.`ANA`
      when 999 then ''
      when 999.9 then ''
      when NULL then ''
      else `t`.`ANA`
    end
  ) AS `A`,
  (
    case
      when (`t`.`ANWT` = 999) then ''
      when (`t`.`ANWT` = 999.9) then ''
      when (`t`.`ANWT` = NULL) then ''
      else `t`.`ANWT`
    end
  ) AS `Wt`,
  (
    case
      when (`t`.`ANHT` = 999) then ''
      when (`t`.`ANHT` = 999.9) then ''
      when (`t`.`ANHT` = NULL) then ''
      else `t`.`ANHT`
    end
  ) AS `Ht`,
  (
    case
      when (`t`.`ANWT` = 0) then 0
      when (`t`.`ANWT` = 999) then 0
      when (`t`.`ANWT` = 999.9) then 0
      when (`t`.`ANWT` is null) then 0
      when (`t`.`ANWT` = '') then 0
      when (`t`.`ANHT` = 0) then 0
      when (`t`.`ANHT` = 999) then 0
      when (`t`.`ANHT` = 999.9) then 0
      when (`t`.`ANHT` is null) then 0
      when (`t`.`ANHT` = '') then 0
      else round((`t`.`ANWT` / pow((`t`.`ANHT` / 100), 2)), 2)
    end
  ) AS `BMI`,
  (
    case
      when (`t`.`ANMUAC` = 999) then ''
      when (`t`.`ANMUAC` = 999.9) then ''
      when (`t`.`ANMUAC` = NULL) then ''
      else `t`.`ANMUAC`
    end
  ) AS `Muac`,
  (
    case `t`.`ANBP`
      when NULL then ''
      else `t`.`ANBP`
    end
  ) AS `BP`,
  (
    case `t`.`ANTEMP`
      when 999 then ''
      when 999.9 then ''
      when NULL then ''
      else `t`.`ANTEMP`
    end
  ) AS `Temp`,
  (
    case `t`.`ANTEMP`
      when 999 then ''
      when 999.9 then ''
      else (
        case `t`.`ANTEMPUNIT`
          when 1 then 'Fahrenheit'
          when 2 then 'Celsius'
          when 999 then ''
          when NULL then ''
          else `t`.`ANTEMPUNIT`
        end
      )
    end
  ) AS `TempUnit`,
  (
    case
      when (`t`.`ANGP` = 999) then ''
      when (`t`.`ANGP` = 999.9) then ''
      when (`t`.`ANGP` = NULL) then ''
      else `t`.`ANGP`
    end
  ) AS `GP`,
  (
    case `t`.`ANLAB`
      when 1 then 'Yes'
      when 0 then 'No'
      else ''
    end
  ) AS `Lab`,
  (
    case `t`.`ANFA`
      when 999 then ''
      when NULL then ''
      else `t`.`ANFA`
    end
  ) AS `FA`,
  (
    case `t`.`ANFESO4`
      when 999 then ''
      when NULL then ''
      else `t`.`ANFESO4`
    end
  ) AS `FeSO4`,
  (
    case `t`.`ANFC`
      when 999 then ''
      when NULL then ''
      else `t`.`ANFC`
    end
  ) AS `FC`,
  (
    case `t`.`ANB1`
      when 999 then ''
      when 999.9 then ''
      when NULL then ''
      else `t`.`ANB1`
    end
  ) AS `B1`,
  (
    case `t`.`ANB1UNIT`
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
    case `t`.`ANDEWORM1`
      when 1 then 'Yes'
      else 'No'
    end
  ) AS `Deworming1stDose`,
  (
    case `t`.`ANDEWORM2`
      when 1 then 'Yes'
      else 'No'
    end
  ) AS `Deworming2ndDose`,
  (
    case `t`.`ANTT1`
      when 1 then 'Yes'
      else 'No'
    end
  ) AS `Tetanus1stDose`,
  (
    case `t`.`ANTT2`
      when 1 then 'Yes'
      else 'No'
    end
  ) AS `Tetanus2ndDose`,
  (
    case `t`.`ANCDK`
      when 1 then 'Yes'
      when 2 then 'No'
      when 999 then ''
      when NULL then ''
      when 0 then ''
      else ''
    end
  ) AS `CDK`,
  (
    case `t`.`ANNBK`
      when 1 then 'Yes'
      when 2 then 'No'
      when 999 then ''
      when NULL then ''
      when 0 then ''
      else ''
    end
  ) AS `NBK`,
  `t`.`ANINDIRECTDX` AS `OtherDiagnosis`,
  `t`.`ANINDIRECTTX` AS `TreatmentComlications`,
  (
    case `t`.`ANHE1`
      when 1 then 'Yes'
      when 999 then ''
      when NULL then ''
      when 0 then ''
      else ''
    end
  ) AS `MaternalNutritionHE`,
  (
    case `t`.`ANHE2`
      when 1 then 'Yes'
      when 999 then ''
      when NULL then ''
      when 0 then ''
      else ''
    end
  ) AS `FamilyPlanningHE`,
  (
    case `t`.`ANHE3`
      when 1 then 'Yes'
      when 999 then ''
      when NULL then ''
      when 0 then ''
      else ''
    end
  ) AS `NewBornCareHE`,
  (
    case `t`.`ANHE4`
      when 1 then 'Yes'
      when 999 then ''
      when NULL then ''
      when 0 then ''
      else ''
    end
  ) AS `DeliveryPlanHE`,
  (
    case `t`.`ANHE5`
      when 1 then 'Yes'
      when 999 then ''
      when NULL then ''
      when 0 then ''
      else ''
    end
  ) AS `EmergencyResponsePlanHE`,
  (
    case `t`.`ANHE6`
      when 1 then 'Yes'
      when 999 then ''
      when NULL then ''
      when 0 then ''
      else ''
    end
  ) AS `DangerSignsHE`,
  (
    case `t`.`ANHE7`
      when 1 then 'Yes'
      when 999 then ''
      when NULL then ''
      when 0 then ''
      else ''
    end
  ) AS `ExclusiveBreastFeedingHE`,
  (
    case `t`.`ANHE8`
      when 1 then 'Yes'
      when 999 then ''
      when NULL then ''
      when 0 then ''
      else ''
    end
  ) AS `RTIsHIVSTIHE`,
  (
    case `t`.`ANHE9`
      when 1 then 'Yes'
      when 999 then ''
      when NULL then ''
      when 0 then ''
      else ''
    end
  ) AS `ImmunizationHE`,
  (
    case `t`.`ANHE10`
      when 1 then 'Yes'
      when 999 then ''
      when NULL then ''
      when 0 then ''
      else ''
    end
  ) AS `RestWorkHE`,
  (
    case `t`.`ANHE11`
      when 1 then 'Yes'
      when 999 then ''
      when NULL then ''
      when 0 then ''
      else ''
    end
  ) AS `HygieneHE`,
  (
    case `t`.`ANHE12`
      when 1 then 'Yes'
      when 999 then ''
      when NULL then ''
      when 0 then ''
      else ''
    end
  ) AS `DrugAlcoholUseHE`,
  (
    case `t`.`ANHE13`
      when 1 then 'Yes'
      when 999 then ''
      when NULL then ''
      when 0 then ''
      else ''
    end
  ) AS `SmokingHE`,
  (
    case `t`.`ANOUTCOME`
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
    case `t`.`ANREFTO`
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
    case `t`.`ANREFREASON`
      when 'null' then ''
      when NULL then ''
      else `t`.`ANREFREASON`
    end
  ) AS `Refreason`,
  (
    case `t`.`ANREFTOOTHER`
      when 'null' then ''
      when NULL then ''
      else `t`.`ANREFTOOTHER`
    end
  ) AS `ReferraltoOther`,
  (
    case `t`.`ANDEATHREASON`
      when 'null' then ''
      when NULL then ''
      else `t`.`ANDEATHREASON`
    end
  ) AS `Deathreason`,
  (
    case `t`.`ANVISIT`
      when 999 then ''
      when NULL then ''
      else `t`.`ANVISIT`
    end
  ) AS `Visit`,
  (
    case `t`.`ANVTCOUNT`
      when 999 then ''
      when NULL then ''
      else `t`.`ANVTCOUNT`
    end
  ) AS `VtCount`,
  (
    case `t`.`ANVISITTIMING`
      when 999 then ''
      when NULL then ''
      else `t`.`ANVISITTIMING`
    end
  ) AS `VisitTiming`,
  (
    case `t`.`ANVISITSKILL`
      when 999 then ''
      when NULL then ''
      else `t`.`ANVISITSKILL`
    end
  ) AS `VisitSkill`,
  (
    case `t`.`ANVISITTIMINGSKILL`
      when 999 then ''
      when NULL then ''
      else `t`.`ANVISITTIMINGSKILL`
    end
  ) AS `VisitTimingSkill`,
  (
    case `t`.`ANOTHER`
      when 'null' then ''
      when NULL then ''
      else `t`.`ANOTHER`
    end
  ) AS `ErrorCommentRemark`,
  (
    case `t`.`ANTYPE2`
      when 1 then 'New'
      when 2 then 'Old'
      else ''
    end
  ) AS `anVISITNew`,
  (
    case `t`.`ANMIGRANT`
      when 1 then 'Yes'
      when 2 then 'No'
      else ''
    end
  ) AS `MigrantWorker`,
  (
    case `t`.`ANIDP`
      when 1 then 'Yes'
      when 2 then 'No'
      else ''
    end
  ) AS `IDP`,
  (
    case `t`.`ANDSEE`
      when 1 then 'No difficulty'
      when 2 then 'Some difficulties'
      when 3 then 'A lot of difficulties'
      when 4 then 'Cannot do it at all'
      when 9 then 'NA'
      else ''
    end
  ) AS `DSee`,
  (
    case `t`.`ANDHEAR`
      when 1 then 'No difficulty'
      when 2 then 'Some difficulties'
      when 3 then 'A lot of difficulties'
      when 4 then 'Cannot do it at all'
      when 9 then 'NA'
      else ''
    end
  ) AS `DHear`,
  (
    case `t`.`ANDWALK`
      when 1 then 'No difficulty'
      when 2 then 'Some difficulties'
      when 3 then 'A lot of difficulties'
      when 4 then 'Cannot do it at all'
      when 9 then 'NA'
      else ''
    end
  ) AS `DWalk`,
  (
    case `t`.`ANDREMBR`
      when 1 then 'No difficulty'
      when 2 then 'Some difficulties'
      when 3 then 'A lot of difficulties'
      when 4 then 'Cannot do it at all'
      when 9 then 'NA'
      else ''
    end
  ) AS `DRemember`,
  (
    case `t`.`ANDWASH`
      when 1 then 'No difficulty'
      when 2 then 'Some difficulties'
      when 3 then 'A lot of difficulties'
      when 4 then 'Cannot do it at all'
      when 9 then 'NA'
      else ''
    end
  ) AS `DWash`,
  (
    case `t`.`ANDCOMMU`
      when 1 then 'No difficulty'
      when 2 then 'Some difficulties'
      when 3 then 'A lot of difficulties'
      when 4 then 'Cannot do it at all'
      when 9 then 'NA'
      else ''
    end
  ) AS `DCommunication`,
  (
    case `t`.`ANDISABILITY`
      when 1 then 'Yes'
      when 2 then 'No'
      else ''
    end
  ) AS `Disability`,
  (
    case `t`.`ANFAFESO4`
      when 999 then ''
      when 999.9 then ''
      when NULL then ''
      else `t`.`ANFAFESO4`
    end
  ) AS `FAFESO4`,
  date_format(`t`.`ANINSERT`, '%Y-%m-%d %H:%i:%s') AS `InsertDate`,
  date_format(`t`.`ANUPDATE`, '%Y-%m-%d %H:%i:%s') AS `ModifyDate`,
  `t`.`ANCLNID` AS `clnId`,
  `t`.`ANTSP` AS `tspId`,
  `t`.`ANVILLAGE` AS `Villagecode`,
  `t`.`ANPROJECT` AS `ProjID`,
  `t`.`ANORG` AS `org`,
  `t`.`ANUSRLOGIN` AS `username`
from
  (
    select
      `tt`.`ID` AS `ID`,
      `tt`.`ANREGID` AS `ANREGID`,
      `tt`.`ANPROVIDEDDATE` AS `ANPROVIDEDDATE`,
      `tt`.`ANTYPE` AS `ANTYPE`,
      `tt`.`ANDONOR` AS `ANDONOR`,
      `tt`.`ANORG` AS `ANORG`,
      `tt`.`ANPROJECT` AS `ANPROJECT`,
      `tt`.`ANTSP` AS `ANTSP`,
      `tt`.`ANPLACE` AS `ANPLACE`,
      `tt`.`ANVILLAGE` AS `ANVILLAGE`,
      `tt`.`ANPROVIDERNAME` AS `ANPROVIDERNAME`,
      `tt`.`ANPROVIDERPOSITION` AS `ANPROVIDERPOSITION`,
      `tt`.`ANUSRLOGIN` AS `ANUSRLOGIN`,
      `tt`.`ANLMP` AS `ANLMP`,
      `tt`.`ANEDD` AS `ANEDD`,
      `tt`.`ANFIRSTMENS` AS `ANFIRSTMENS`,
      `tt`.`ANMARRIAGE` AS `ANMARRIAGE`,
      `tt`.`ANYOUNGESTCHILD` AS `ANYOUNGESTCHILD`,
      `tt`.`ANG` AS `ANG`,
      `tt`.`ANP` AS `ANP`,
      `tt`.`ANA` AS `ANA`,
      `tt`.`ANWT` AS `ANWT`,
      `tt`.`ANHT` AS `ANHT`,
      `tt`.`ANMUAC` AS `ANMUAC`,
      `tt`.`ANBP` AS `ANBP`,
      `tt`.`ANPR` AS `ANPR`,
      `tt`.`ANRR` AS `ANRR`,
      `tt`.`ANTEMP` AS `ANTEMP`,
      `tt`.`ANGP` AS `ANGP`,
      `tt`.`ANODEMA` AS `ANODEMA`,
      `tt`.`ANNOFETUS` AS `ANNOFETUS`,
      `tt`.`ANLIE` AS `ANLIE`,
      `tt`.`ANPRESENTATION` AS `ANPRESENTATION`,
      `tt`.`ANFUNDALHT` AS `ANFUNDALHT`,
      `tt`.`ANFHS` AS `ANFHS`,
      `tt`.`ANOTHER` AS `ANOTHER`,
      `tt`.`ANLAB` AS `ANLAB`,
      `tt`.`ANFA` AS `ANFA`,
      `tt`.`ANFESO4` AS `ANFESO4`,
      `tt`.`ANFC` AS `ANFC`,
      `tt`.`ANB1` AS `ANB1`,
      `tt`.`ANDEWORM1` AS `ANDEWORM1`,
      `tt`.`ANTT1` AS `ANTT1`,
      `tt`.`ANCDK` AS `ANCDK`,
      `tt`.`ANNBK` AS `ANNBK`,
      `tt`.`ANDIRECTCOMPLICATION` AS `ANDIRECTCOMPLICATION`,
      `tt`.`ANINDIRECTCOMPLICATION` AS `ANINDIRECTCOMPLICATION`,
      `tt`.`ANINDIRECTOTHER` AS `ANINDIRECTOTHER`,
      `tt`.`ANINDIRECTDX` AS `ANINDIRECTDX`,
      `tt`.`ANINDIRECTTX` AS `ANINDIRECTTX`,
      `tt`.`ANHE1` AS `ANHE1`,
      `tt`.`ANHE2` AS `ANHE2`,
      `tt`.`ANHE3` AS `ANHE3`,
      `tt`.`ANHE4` AS `ANHE4`,
      `tt`.`ANHE5` AS `ANHE5`,
      `tt`.`ANHE6` AS `ANHE6`,
      `tt`.`ANHE7` AS `ANHE7`,
      `tt`.`ANHE8` AS `ANHE8`,
      `tt`.`ANOUTCOME` AS `ANOUTCOME`,
      `tt`.`ANREFTO` AS `ANREFTO`,
      `tt`.`ANREFTOOTHER` AS `ANREFTOOTHER`,
      `tt`.`ANREFREASON` AS `ANREFREASON`,
      `tt`.`ANDEATHREASON` AS `ANDEATHREASON`,
      `tt`.`ANVISIT` AS `ANVISIT`,
      `tt`.`ANHE9` AS `ANHE9`,
      `tt`.`ANHE10` AS `ANHE10`,
      `tt`.`ANHE11` AS `ANHE11`,
      `tt`.`ANHE12` AS `ANHE12`,
      `tt`.`ANHE13` AS `ANHE13`,
      `tt`.`ANFIRSTPREG` AS `ANFIRSTPREG`,
      `tt`.`ANHYGKIT` AS `ANHYGKIT`,
      `tt`.`ANB1UNIT` AS `ANB1UNIT`,
      `tt`.`ANAGE` AS `ANAGE`,
      `tt`.`ANAGEUNIT` AS `ANAGEUNIT`,
      `tt`.`ANVTCOUNT` AS `ANVTCOUNT`,
      `tt`.`ANTEMPUNIT` AS `ANTEMPUNIT`,
      `tt`.`ANVISITSKILL` AS `ANVISITSKILL`,
      `tt`.`ANVISITTIMINGSKILL` AS `ANVISITTIMINGSKILL`,
      `tt`.`ANDEWORM2` AS `ANDEWORM2`,
      `tt`.`ANTT2` AS `ANTT2`,
      `tt`.`ANCLNID` AS `ANCLNID`,
      `tt`.`ANINSERT` AS `ANINSERT`,
      `tt`.`ANUPDATE` AS `ANUPDATE`,
      `tt`.`ANSTATUS` AS `ANSTATUS`,`tt`.`ANLATE` AS `ANLATE`,
      `tt`.`ANSYNC` AS `ANSYNC`,
      `tt`.`ANVISITTIMING` AS `ANVISITTIMING`,
      `tt`.`ANTYPE2` AS `ANTYPE2`,
      `tt`.`ANMIGRANT` AS `ANMIGRANT`,
      `tt`.`ANIDP` AS `ANIDP`,
      `tt`.`ANDSEE` AS `ANDSEE`,
      `tt`.`ANDHEAR` AS `ANDHEAR`,
      `tt`.`ANDWALK` AS `ANDWALK`,
      `tt`.`ANDREMBR` AS `ANDREMBR`,
      `tt`.`ANDWASH` AS `ANDWASH`,
      `tt`.`ANDCOMMU` AS `ANDCOMMU`,
      `tt`.`ANDISABILITY` AS `ANDISABILITY`,
      `tt`.`ANFAFESO4` AS `ANFAFESO4`,
      `b`.`REGAGE` AS `regAge`,
      `b`.`REGAGEUNIT` AS `regAgeUnit`,
      `b`.`REGDATE` AS `regDate`,
      (
        (
          to_days(`tt`.`ANPROVIDEDDATE`) - to_days(`b`.`REGDATE`)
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
                  (
                    select
                      `a`.`ID` AS `ID`,
                      `a`.`ANREGID` AS `ANREGID`,
                      `a`.`ANPROVIDEDDATE` AS `ANPROVIDEDDATE`,
                      `a`.`ANTYPE` AS `ANTYPE`,
                      `a`.`ANDONOR` AS `ANDONOR`,
                      `a`.`ANORG` AS `ANORG`,
                      `a`.`ANPROJECT` AS `ANPROJECT`,
                      `a`.`ANTSP` AS `ANTSP`,
                      `a`.`ANPLACE` AS `ANPLACE`,
                      `a`.`ANVILLAGE` AS `ANVILLAGE`,
                      `a`.`ANPROVIDERNAME` AS `ANPROVIDERNAME`,
                      `a`.`ANPROVIDERPOSITION` AS `ANPROVIDERPOSITION`,
                      `a`.`ANUSRLOGIN` AS `ANUSRLOGIN`,
                      `a`.`ANLMP` AS `ANLMP`,
                      `a`.`ANEDD` AS `ANEDD`,
                      `a`.`ANFIRSTMENS` AS `ANFIRSTMENS`,
                      `a`.`ANMARRIAGE` AS `ANMARRIAGE`,
                      `a`.`ANYOUNGESTCHILD` AS `ANYOUNGESTCHILD`,
                      `a`.`ANG` AS `ANG`,
                      `a`.`ANP` AS `ANP`,
                      `a`.`ANA` AS `ANA`,
                      `a`.`ANWT` AS `ANWT`,
                      `a`.`ANHT` AS `ANHT`,
                      `a`.`ANMUAC` AS `ANMUAC`,
                      `a`.`ANBP` AS `ANBP`,
                      `a`.`ANPR` AS `ANPR`,
                      `a`.`ANRR` AS `ANRR`,
                      `a`.`ANTEMP` AS `ANTEMP`,
                      `a`.`ANGP` AS `ANGP`,
                      `a`.`ANODEMA` AS `ANODEMA`,
                      `a`.`ANNOFETUS` AS `ANNOFETUS`,
                      `a`.`ANLIE` AS `ANLIE`,
                      `a`.`ANPRESENTATION` AS `ANPRESENTATION`,
                      `a`.`ANFUNDALHT` AS `ANFUNDALHT`,
                      `a`.`ANFHS` AS `ANFHS`,
                      `a`.`ANOTHER` AS `ANOTHER`,
                      `a`.`ANLAB` AS `ANLAB`,
                      `a`.`ANFA` AS `ANFA`,
                      `a`.`ANFESO4` AS `ANFESO4`,
                      `a`.`ANFC` AS `ANFC`,
                      `a`.`ANB1` AS `ANB1`,
                      `a`.`ANDEWORM1` AS `ANDEWORM1`,
                      `a`.`ANTT1` AS `ANTT1`,
                      `a`.`ANCDK` AS `ANCDK`,
                      `a`.`ANNBK` AS `ANNBK`,
                      `a`.`ANDIRECTCOMPLICATION` AS `ANDIRECTCOMPLICATION`,
                      `a`.`ANINDIRECTCOMPLICATION` AS `ANINDIRECTCOMPLICATION`,
                      `a`.`ANINDIRECTOTHER` AS `ANINDIRECTOTHER`,
                      `a`.`ANINDIRECTDX` AS `ANINDIRECTDX`,
                      `a`.`ANINDIRECTTX` AS `ANINDIRECTTX`,
                      `a`.`ANHE1` AS `ANHE1`,
                      `a`.`ANHE2` AS `ANHE2`,
                      `a`.`ANHE3` AS `ANHE3`,
                      `a`.`ANHE4` AS `ANHE4`,
                      `a`.`ANHE5` AS `ANHE5`,
                      `a`.`ANHE6` AS `ANHE6`,
                      `a`.`ANHE7` AS `ANHE7`,
                      `a`.`ANHE8` AS `ANHE8`,
                      `a`.`ANOUTCOME` AS `ANOUTCOME`,
                      `a`.`ANREFTO` AS `ANREFTO`,
                      `a`.`ANREFTOOTHER` AS `ANREFTOOTHER`,
                      `a`.`ANREFREASON` AS `ANREFREASON`,
                      `a`.`ANDEATHREASON` AS `ANDEATHREASON`,
                      `a`.`ANVISIT` AS `ANVISIT`,
                      `a`.`ANHE9` AS `ANHE9`,
                      `a`.`ANHE10` AS `ANHE10`,
                      `a`.`ANHE11` AS `ANHE11`,
                      `a`.`ANHE12` AS `ANHE12`,
                      `a`.`ANHE13` AS `ANHE13`,
                      `a`.`ANFIRSTPREG` AS `ANFIRSTPREG`,
                      `a`.`ANHYGKIT` AS `ANHYGKIT`,
                      `a`.`ANB1UNIT` AS `ANB1UNIT`,
                      `a`.`ANAGE` AS `ANAGE`,
                      `a`.`ANAGEUNIT` AS `ANAGEUNIT`,
                      `a`.`ANVTCOUNT` AS `ANVTCOUNT`,
                      `a`.`ANTEMPUNIT` AS `ANTEMPUNIT`,
                      `a`.`ANVISITSKILL` AS `ANVISITSKILL`,
                      `a`.`ANVISITTIMINGSKILL` AS `ANVISITTIMINGSKILL`,
                      `a`.`ANDEWORM2` AS `ANDEWORM2`,
                      `a`.`ANTT2` AS `ANTT2`,
                      `a`.`ANCLNID` AS `ANCLNID`,
                      `a`.`ANINSERT` AS `ANINSERT`,
                      `a`.`ANUPDATE` AS `ANUPDATE`,
                      `a`.`ANSTATUS` AS `ANSTATUS`,`a`.`ANLATE` AS `ANLATE`,
                      `a`.`ANSYNC` AS `ANSYNC`,
                      `a`.`ANVISITTIMING` AS `ANVISITTIMING`,
                      `a`.`ANTYPE2` AS `ANTYPE2`,
                      `a`.`ANMIGRANT` AS `ANMIGRANT`,
                      `a`.`ANIDP` AS `ANIDP`,
                      `a`.`ANDSEE` AS `ANDSEE`,
                      `a`.`ANDHEAR` AS `ANDHEAR`,
                      `a`.`ANDWALK` AS `ANDWALK`,
                      `a`.`ANDREMBR` AS `ANDREMBR`,
                      `a`.`ANDWASH` AS `ANDWASH`,
                      `a`.`ANDCOMMU` AS `ANDCOMMU`,
                      `a`.`ANDISABILITY` AS `ANDISABILITY`,
                      `a`.`ANFAFESO4` AS `ANFAFESO4`
                    from
                      `devfacility`.`TBL_ANC` `a`
                    where
                      (`a`.`ANSTATUS` < 3)
                  ) `tt`
                  left join `devfacility`.`TBL_REG` `b` on ((`tt`.`ANREGID` = `b`.`REGID`))
                )
                left join `devfacility`.`TBL_VILLAGE` `v` on ((`tt`.`ANVILLAGE` = `v`.`VILLAGE_CODE`))
              )
              left join `devfacility`.`TBL_TOWNSHIP` `tsp` on ((`tt`.`ANTSP` = `tsp`.`TSP_ID`))
            )
            left join `devfacility`.`TBL_CLINIC` `cln` on ((`tt`.`ANCLNID` = `cln`.`CLN_ID`))
          )
          left join `devfacility`.`TBL_PROJECT` `pro` on ((`tt`.`ANPROJECT` = `pro`.`PROJECT_ID`))
        )
        left join `devfacility`.`TBL_ORG` `org` on ((`tt`.`ANORG` = `org`.`ORG_ID`))
      )
  ) `t`