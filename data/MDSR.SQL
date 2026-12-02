CREATE OR REPLACE VIEW view_mdsr_reports_export AS
SELECT 
    -- Primary Key
    mr.id AS report_id,

    -- Report Information
    mr.year,
    mr.quarter,
    mr.month,
    -- mr.projectId,
    pj.PROJECT_NAME AS project_name,
    -- mr.orgId,
    o.ORG_SHORTNAME AS organization_name,

    -- Deceased Location Information
    mr.state AS state_id,
    d.DIV_NAME AS state_name,
    mr.township AS township_id,
    t.TSP_NAME AS township_name,
    mr.townshipOther AS township_other,
    mr.village AS village_id,
    v.VILLAGE_NAME AS village_name,
    mr.villageOther AS village_other,
    mr.nearestClinic AS nearest_clinic_id,
    c.CLN_NAME AS nearest_clinic_name,
    mr.nearestClinicOther AS nearest_clinic_other,
    mr.distanceMiles AS distance_miles,
    mr.distanceHours AS distance_hours,
    mr.distanceMinutes AS distance_minutes,

    -- Transport Method
    -- mr.transportMethod AS transport_method,
    CASE
        WHEN mr.transportMethod = '1' THEN 'လမ်းလျှောက်'
        WHEN mr.transportMethod = '2' THEN 'ဆိုင်ကယ်'
        WHEN mr.transportMethod = '3' THEN 'ထော်လာဂျီ'
        WHEN mr.transportMethod = '4' THEN 'ကားဖြင့်'
        WHEN mr.transportMethod = '5' THEN 'အခြား'
        ELSE mr.transportMethod
    -- END AS transport_method_label,
    END AS transport_method,
    mr.transportOther AS transport_other,

    -- Deceased Information
    mr.deceasedName AS deceased_name,
    mr.ethnicity,
    mr.age,
    mr.ageUnit AS age_unit,
    CASE 
        WHEN mr.ageUnit = '365' THEN CONCAT(mr.age, ' years')
        WHEN mr.ageUnit = '30' THEN CONCAT(mr.age, ' months')
        WHEN mr.ageUnit = '1' THEN CONCAT(mr.age, ' days')
        ELSE CONCAT(mr.age, ' ', mr.ageUnit)
    END AS age_display,

    -- Death Information
    -- mr.deathPeriod AS death_period,
    CASE 
        WHEN mr.deathPeriod = '1' THEN 'Before Birth'
        WHEN mr.deathPeriod = '2' THEN 'During Birth'
        WHEN mr.deathPeriod = '3' THEN 'After Birth'
        ELSE mr.deathPeriod
    -- END AS death_period_label,
    END AS death_period,

    mr.weeksBeforeBirth AS weeks_before_birth,
    mr.monthsBeforeBirth AS months_before_birth,
    mr.hoursAfterBirth AS hours_after_birth,
    mr.daysAfterBirth AS days_after_birth,

    -- Pregnancy Information
    mr.gravida,
    mr.para,
    mr.abortion,
    mr.ancVisitTotal AS anc_visit_total,
    mr.ancVisitCount AS anc_visit_count,

    -- ANC Visits (Providers + Places) - 1
    -- mr.ancVisit1Provider AS anc_visit_1_provider,
    CASE 
        WHEN mr.ancVisit1Provider = '1' THEN 'EmOCW'
        WHEN mr.ancVisit1Provider = '2' THEN 'MCHW'
        WHEN mr.ancVisit1Provider = '3' THEN 'Medic'
        WHEN mr.ancVisit1Provider = '4' THEN 'CHW'
        WHEN mr.ancVisit1Provider = '5' THEN 'AMW'
        WHEN mr.ancVisit1Provider = '6' THEN 'Nurse'
        WHEN mr.ancVisit1Provider = '7' THEN 'Doctor'
        WHEN mr.ancVisit1Provider = '8' THEN 'TTBA'
        WHEN mr.ancVisit1Provider = '9' THEN 'VHW'
        WHEN mr.ancVisit1Provider = '10' THEN 'Others'
        WHEN mr.ancVisit1Provider = '11' THEN 'Physician Assistant (PA)'
        WHEN mr.ancVisit1Provider = '12' THEN 'Midwife'
        WHEN mr.ancVisit1Provider = '13' THEN 'Health Assistant (HA)'
        ELSE mr.ancVisit1Provider
    -- END AS anc_visit_1_provider_label,
    END AS anc_visit_1_provider,

    -- mr.ancVisit1Place AS anc_visit_1_place,
    CASE 
        WHEN mr.ancVisit1Place = '1' THEN 'အိမ်' 
        WHEN mr.ancVisit1Place = '2' THEN 'တိုင်းရင်းသားကျန်းမာရေးအဖွဲ့အစည်းဆေးခန်း' 
        WHEN mr.ancVisit1Place = '3' THEN 'ကျေးလက်ကျန်းမာရေးဌာန' 
        WHEN mr.ancVisit1Place = '4' THEN 'ပုဂ္ဂလိကဆေးခန်း' 
        WHEN mr.ancVisit1Place = '5' THEN 'တိုက်နယ်ဆေးရုံ' 
        WHEN mr.ancVisit1Place = '6' THEN 'မြို့နယ်ဆေးရုံ' 
        WHEN mr.ancVisit1Place = '7' THEN 'တိုင်းရင်းသားကျန်းမာရေးအဖွဲ့အစည်းများဆေးရုံ' 
        WHEN mr.ancVisit1Place = '8' THEN 'ပုဂ္ဂလိကဆေးရုံ' 
        WHEN mr.ancVisit1Place = '9' THEN 'အခြား' 
        ELSE mr.ancVisit1Place
    -- END AS anc_visit_1_place_label,
    END AS anc_visit_1_place,
    
    mr.ancVisit1PlaceOther AS anc_visit_1_place_other,

    -- ANC Visit 2
    -- mr.ancVisit2Provider AS anc_visit_2_provider,
    CASE 
        WHEN mr.ancVisit2Provider = '1' THEN 'EmOCW'
        WHEN mr.ancVisit2Provider = '2' THEN 'MCHW'
        WHEN mr.ancVisit2Provider = '3' THEN 'Medic'
        WHEN mr.ancVisit2Provider = '4' THEN 'CHW'
        WHEN mr.ancVisit2Provider = '5' THEN 'AMW'
        WHEN mr.ancVisit2Provider = '6' THEN 'Nurse'
        WHEN mr.ancVisit2Provider = '7' THEN 'Doctor'
        WHEN mr.ancVisit2Provider = '8' THEN 'TTBA'
        WHEN mr.ancVisit2Provider = '9' THEN 'VHW'
        WHEN mr.ancVisit2Provider = '10' THEN 'Others'
        WHEN mr.ancVisit2Provider = '11' THEN 'Physician Assistant (PA)'
        WHEN mr.ancVisit2Provider = '12' THEN 'Midwife'
        WHEN mr.ancVisit2Provider = '13' THEN 'Health Assistant (HA)'
        ELSE mr.ancVisit2Provider
    -- END AS anc_visit_2_provider_label,
    END AS anc_visit_2_provider,

    -- mr.ancVisit2Place AS anc_visit_2_place,
    CASE 
        WHEN mr.ancVisit2Place = '1' THEN 'အိမ်' 
        WHEN mr.ancVisit2Place = '2' THEN 'တိုင်းရင်းသားကျန်းမာရေးအဖွဲ့အစည်းဆေးခန်း' 
        WHEN mr.ancVisit2Place = '3' THEN 'ကျေးလက်ကျန်းမာရေးဌာန' 
        WHEN mr.ancVisit2Place = '4' THEN 'ပုဂ္ဂလိကဆေးခန်း' 
        WHEN mr.ancVisit2Place = '5' THEN 'တိုက်နယ်ဆေးရုံ' 
        WHEN mr.ancVisit2Place = '6' THEN 'မြို့နယ်ဆေးရုံ' 
        WHEN mr.ancVisit2Place = '7' THEN 'တိုင်းရင်းသားကျန်းမာရေးအဖွဲ့အစည်းများဆေးရုံ' 
        WHEN mr.ancVisit2Place = '8' THEN 'ပုဂ္ဂလိကဆေးရုံ' 
        WHEN mr.ancVisit2Place = '9' THEN 'အခြား' 
        ELSE mr.ancVisit2Place
    -- END AS anc_visit_2_place_label,
    END AS anc_visit_2_place,

    mr.ancVisit2PlaceOther AS anc_visit_2_place_other,

    -- (You may keep ancVisit3-5 mappings similarly; omitted here for brevity if needed)

    -- Risk Symptoms (mapped from JSON codes to labels)
    IF(
      JSON_VALID(mr.riskSymptoms) AND JSON_TYPE(mr.riskSymptoms) = 'ARRAY',
      (
        SELECT GROUP_CONCAT(
          CASE jt.code
            WHEN '1' THEN 'သွေးအားနည်းခြင်း' 
            WHEN '2' THEN 'ပြင်းထန်ငှက်ဖျားရောဂါ' 
            WHEN '3' THEN '4 ကြိမ်နှင့်အထက် ကိုယ်ဝန်ဆောင်ဖူးခြင်း' 
            WHEN '4' THEN 'ကိုယ်ဝန်ဆောင်စဉ် သွေးဆင်းခြင်း' 
            WHEN '5' THEN 'သွေးတိုးခြင်း' 
            WHEN '6' THEN 'ယခင်ကိုယ်ဝန်အား ခွဲမွေးဖူးခြင်း' 
            WHEN '7' THEN 'HIV/AIDS' 
            WHEN '8' THEN 'ဆီးချိုရောဂါ' 
            WHEN '9' THEN 'အမြွှာကိုယ်ဝန်' 
            WHEN '10' THEN 'မည်သည့်လက္ခဏာမှ မတွေ့ရပါ' 
            WHEN '11' THEN 'အခြား' 
            ELSE jt.code
          END
          SEPARATOR ', '
        )
        FROM JSON_TABLE(mr.riskSymptoms, '$[*]' COLUMNS(code VARCHAR(50) PATH '$')) AS jt
      ),
      mr.riskSymptoms
    ) AS risk_symptoms,

    -- Delivery Information
  
-- 🧑‍⚕️ Delivery Provider
IF(
  JSON_VALID(mr.deliveryProvider) AND JSON_TYPE(mr.deliveryProvider) = 'ARRAY',
  (
    SELECT GROUP_CONCAT(
      CASE jt.code
        WHEN '1' THEN 'EmOCW'
        WHEN '2' THEN 'MCHW'
        WHEN '3' THEN 'Medic'
        WHEN '4' THEN 'CHW'
        WHEN '5' THEN 'AMW'
        WHEN '6' THEN 'Nurse'
        WHEN '7' THEN 'Doctor'
        WHEN '8' THEN 'TTBA'
        WHEN '9' THEN 'VHW'
        WHEN '10' THEN 'Others'
        WHEN '11' THEN 'Physician Assistant (PA)'
        WHEN '12' THEN 'Midwife'
        WHEN '13' THEN 'Health Assistant (HA)'
        ELSE jt.code
      END
      SEPARATOR ', '
    )
    FROM JSON_TABLE(mr.deliveryProvider, '$[*]' COLUMNS(code VARCHAR(50) PATH '$')) AS jt
  ),
  CASE
    WHEN mr.deliveryProvider = '1' THEN 'EmOCW'
    WHEN mr.deliveryProvider = '2' THEN 'MCHW'
    WHEN mr.deliveryProvider = '3' THEN 'Medic'
    WHEN mr.deliveryProvider = '4' THEN 'CHW'
    WHEN mr.deliveryProvider = '5' THEN 'AMW'
    WHEN mr.deliveryProvider = '6' THEN 'Nurse'
    WHEN mr.deliveryProvider = '7' THEN 'Doctor'
    WHEN mr.deliveryProvider = '8' THEN 'TTBA'
    WHEN mr.deliveryProvider = '9' THEN 'VHW'
    WHEN mr.deliveryProvider = '10' THEN 'Others'
    WHEN mr.deliveryProvider = '11' THEN 'Physician Assistant (PA)'
    WHEN mr.deliveryProvider = '12' THEN 'Midwife'
    WHEN mr.deliveryProvider = '13' THEN 'Health Assistant (HA)'
    ELSE mr.deliveryProvider
  END
) AS delivery_provider,

-- 🏥 Delivery Place
IF(
  JSON_VALID(mr.deliveryPlace) AND JSON_TYPE(mr.deliveryPlace) = 'ARRAY',
  (
    SELECT GROUP_CONCAT(
      CASE jt.code
        WHEN '1' THEN 'အိမ်'
        WHEN '2' THEN 'တိုင်းရင်းသားကျန်းမာရေးအဖွဲ့အစည်းဆေးခန်း'
        WHEN '3' THEN 'ကျေးလက်ကျန်းမာရေးဌာန'
        WHEN '4' THEN 'ပုဂ္ဂလိကဆေးခန်း'
        WHEN '5' THEN 'တိုက်နယ်ဆေးရုံ'
        WHEN '6' THEN 'မြို့နယ်ဆေးရုံ'
        WHEN '7' THEN 'တိုင်းရင်းသားကျန်းမာရေးအဖွဲ့အစည်းများဆေးရုံ'
        WHEN '8' THEN 'ပုဂ္ဂလိကဆေးရုံ'
        WHEN '9' THEN 'အခြား'
        ELSE jt.code
      END
      SEPARATOR ', '
    )
    FROM JSON_TABLE(mr.deliveryPlace, '$[*]' COLUMNS(code VARCHAR(50) PATH '$')) AS jt
  ),
  CASE
    WHEN mr.deliveryPlace = '1' THEN 'အိမ်'
    WHEN mr.deliveryPlace = '2' THEN 'တိုင်းရင်းသားကျန်းမာရေးအဖွဲ့အစည်းဆေးခန်း'
    WHEN mr.deliveryPlace = '3' THEN 'ကျေးလက်ကျန်းမာရေးဌာန'
    WHEN mr.deliveryPlace = '4' THEN 'ပုဂ္ဂလိကဆေးခန်း'
    WHEN mr.deliveryPlace = '5' THEN 'တိုက်နယ်ဆေးရုံ'
    WHEN mr.deliveryPlace = '6' THEN 'မြို့နယ်ဆေးရုံ'
    WHEN mr.deliveryPlace = '7' THEN 'တိုင်းရင်းသားကျန်းမာရေးအဖွဲ့အစည်းများဆေးရုံ'
    WHEN mr.deliveryPlace = '8' THEN 'ပုဂ္ဂလိကဆေးရုံ'
    WHEN mr.deliveryPlace = '9' THEN 'အခြား'
    ELSE mr.deliveryPlace
  END
) AS delivery_place,



    mr.deliveryProviderOther AS delivery_provider_other,
    mr.deliveryPlaceOther AS delivery_place_other,

    -- Postnatal Information
    -- mr.postnatalProvider AS postnatal_provider,
    -- mr.postnatalPlace AS postnatal_place,
    
-- 🧑‍⚕️ Postnatal Provider
IF(
  JSON_VALID(mr.postnatalProvider) AND JSON_TYPE(mr.postnatalProvider) = 'ARRAY',
  (
    SELECT GROUP_CONCAT(
      CASE jt.code
        WHEN '1' THEN 'EmOCW'
        WHEN '2' THEN 'MCHW'
        WHEN '3' THEN 'Medic'
        WHEN '4' THEN 'CHW'
        WHEN '5' THEN 'AMW'
        WHEN '6' THEN 'Nurse'
        WHEN '7' THEN 'Doctor'
        WHEN '8' THEN 'TTBA'
        WHEN '9' THEN 'VHW'
        WHEN '10' THEN 'Others'
        WHEN '11' THEN 'Physician Assistant (PA)'
        WHEN '12' THEN 'Midwife'
        WHEN '13' THEN 'Health Assistant (HA)'
        ELSE jt.code
      END
      SEPARATOR ', '
    )
    FROM JSON_TABLE(mr.postnatalProvider, '$[*]' COLUMNS(code VARCHAR(50) PATH '$')) AS jt
  ),
  mr.postnatalProvider
) AS postnatal_provider,

-- 🏥 Postnatal Place
IF(
  JSON_VALID(mr.postnatalPlace) AND JSON_TYPE(mr.postnatalPlace) = 'ARRAY',
  (
    SELECT GROUP_CONCAT(
      CASE jt.code
        WHEN '1' THEN 'အိမ်'
        WHEN '2' THEN 'တိုင်းရင်းသားကျန်းမာရေးအဖွဲ့အစည်းဆေးခန်း'
        WHEN '3' THEN 'ကျေးလက်ကျန်းမာရေးဌာန'
        WHEN '4' THEN 'ပုဂ္ဂလိကဆေးခန်း'
        WHEN '5' THEN 'တိုက်နယ်ဆေးရုံ'
        WHEN '6' THEN 'မြို့နယ်ဆေးရုံ'
        WHEN '7' THEN 'တိုင်းရင်းသားကျန်းမာရေးအဖွဲ့အစည်းများဆေးရုံ'
        WHEN '8' THEN 'ပုဂ္ဂလိကဆေးရုံ'
        WHEN '9' THEN 'အခြား'
        ELSE jt.code
      END
      SEPARATOR ', '
    )
    FROM JSON_TABLE(mr.postnatalPlace, '$[*]' COLUMNS(code VARCHAR(50) PATH '$')) AS jt
  ),
  mr.postnatalPlace
) AS postnatal_place
,
    -- Direct Reasons (mapped from JSON codes to labels)
    IF(
      JSON_VALID(mr.directReasons) AND JSON_TYPE(mr.directReasons) = 'ARRAY',
      (
        SELECT GROUP_CONCAT(
          CASE jt.code
            WHEN '1' THEN 'Obstetric hemorrhage' 
            WHEN '2' THEN 'Maternal sepsis' 
            WHEN '3' THEN 'Pregnancy with abortive outcome' 
            WHEN '4' THEN 'Unanticipated complications of management' 
            WHEN '5' THEN 'Hypertensive disorder' 
            WHEN '6' THEN 'Other obstetric complication' 
        
            -- WHEN '1' THEN 'Hemorrhage'
            -- WHEN '2' THEN 'Hypertensive disorders'
            -- WHEN '3' THEN 'Sepsis'
            -- WHEN '4' THEN 'Obstructed labor'
            -- WHEN '5' THEN 'Abortion complications'
            -- WHEN '6' THEN 'Other'
            ELSE jt.code
          END
          SEPARATOR ', '
        )
        FROM JSON_TABLE(mr.directReasons, '$[*]' COLUMNS(code VARCHAR(50) PATH '$')) AS jt
      ),
      mr.directReasons
    ) AS direct_reasons,

    -- Indirect Reasons (mapped from JSON codes to labels)
    IF(
      JSON_VALID(mr.indirectReasons) AND JSON_TYPE(mr.indirectReasons) = 'ARRAY',
      (
        SELECT GROUP_CONCAT(
          CASE jt.code
            WHEN '1' THEN 'Pre-existing medical disease' 
            WHEN '2' THEN 'Disease of the respiratory system' 
            WHEN '3' THEN 'Disease of the circulatory system' 
            WHEN '4' THEN 'Malignancies' 
            WHEN '5' THEN 'Disease of the digestive system Infections' 
            WHEN '6' THEN 'Disease of the blood' 
            WHEN '7' THEN 'Infections'
            WHEN '99' THEN 'Other' 
            ELSE jt.code
          END
          SEPARATOR ', '
        )
        FROM JSON_TABLE(mr.indirectReasons, '$[*]' COLUMNS(code VARCHAR(50) PATH '$')) AS jt
      ),
      mr.indirectReasons
    ) AS indirect_reasons,
    mr.indirectReasonOther AS indirect_reason_other,
    -- Death Location
    -- mr.deathLocation AS death_location,
    CASE 
        WHEN mr.deathLocation = '1' THEN 'Home'
        WHEN mr.deathLocation = '2' THEN 'Road'
        WHEN mr.deathLocation = '3' THEN 'Health Facility'
        WHEN mr.deathLocation = '4' THEN 'Referred Facility'
        ELSE mr.deathLocation
    -- END AS death_location_label,
    END AS death_location,

    mr.deathTime as death_time,
    mr.deathDate as death_date,
    mr.deathSummary as death_summary,
    mr.facilityName as facility_name,
    mr.facilityTownship as facility_township,
    mr.facilityType as facility_type,
    CASE 
        WHEN mr.facilityType = '1' THEN 'Public'
        WHEN mr.facilityType = '2' THEN 'Private'
        ELSE mr.facilityType
    END as facility_type_label,
    mr.admissionTime as admission_time,
    mr.admissionDate as admission_date,

     -- Delay 1
    mr.delay1,
    mr.delay1Reason1 as delay_1_reason_1,
    mr.delay1Reason2 as delay_1_reason_2,
    mr.delay1Reason3 as delay_1_reason_3,
    
    -- Delay 2
    mr.delay2,
    mr.delay2Reason1 as delay_2_reason_1,
    mr.delay2Reason2 as delay_2_reason_2,
    mr.delay2Reason3 as delay_2_reason_3,
    
    -- Delay 3
    mr.delay3,
    mr.delay3Reason1 as delay_3_reason_1,
    mr.delay3Reason2 as delay_3_reason_2,
    mr.delay3Reason3 as delay_3_reason_3,
    
    -- Lessons and Solutions
    mr.lessonsLearned as lessons_learned,
    mr.solutions,
    
   
    -- Reporter & System Fields (truncated for brevity — keep your existing fields)
    mr.investigationDate AS investigation_date,
    mr.reportDate AS report_date,
    mr.reporterName AS reporter_name,
    mr.reporterPosition AS reporter_position,
    mr.reporterOrg AS reporter_org,
    mr.reporterState AS reporter_state_id,
    rd.DIV_NAME AS reporter_state_name,
    mr.reporterTownship AS reporter_township_id,
    rt.TSP_NAME AS reporter_township_name,
    mr.reporterVillage AS reporter_village_id,
    rv.VILLAGE_NAME AS reporter_village_name,
    mr.reporterClinic AS reporter_clinic_id,
    rc.CLN_NAME AS reporter_clinic_name,
    mr.remark,
    
    -- mr.status,
    CASE 
        WHEN mr.status = '1' THEN 'Active'
        WHEN mr.status = '0' THEN 'Inactive'
        ELSE mr.status
    -- END AS status_label,
    END AS status,

    -- mr.syncStatus AS sync_status,
    -- CASE 
    --     WHEN mr.syncStatus = '1' THEN 'Synced'
    --     WHEN mr.syncStatus = '0' THEN 'Not Synced'
    --     ELSE mr.syncStatus
    -- END AS sync_status_label,


    mr.createdAt AS created_at,
    mr.updatedAt AS updated_at

FROM MDSRReport mr
LEFT JOIN TBL_PROJECT pj ON pj.PROJECT_ID = mr.projectId
LEFT JOIN TBL_ORG o ON o.ORG_ID = mr.orgId
LEFT JOIN TBL_DIVISION d ON mr.state = d.DIV_ID
LEFT JOIN TBL_TOWNSHIP t ON mr.township = t.TSP_ID
LEFT JOIN TBL_VILLAGE v ON mr.village = v.VILLAGE_CODE
LEFT JOIN TBL_CLINIC c ON mr.nearestClinic = c.CLN_ID
LEFT JOIN TBL_DIVISION rd ON mr.reporterState = rd.DIV_ID
LEFT JOIN TBL_TOWNSHIP rt ON mr.reporterTownship = rt.TSP_ID
LEFT JOIN TBL_VILLAGE rv ON mr.reporterVillage = rv.VILLAGE_CODE
LEFT JOIN TBL_CLINIC rc ON mr.reporterClinic = rc.CLN_ID
ORDER BY mr.createdAt DESC;
