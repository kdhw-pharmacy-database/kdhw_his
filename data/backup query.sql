backup query

WITH BASE AS (
    SELECT 
        ID,
        ANREGID,
        ANPROVIDEDDATE,
        ANG,
        ANGP,
        ANPROVIDERPOSITION,

        -- Visit number within G
        ROW_NUMBER() OVER (PARTITION BY ANREGID, ANG ORDER BY ANPROVIDEDDATE) AS ANVISIT,

        -- Timing category
        CASE 
            WHEN ANGP < 1 THEN 0
            WHEN ANGP < 15 THEN 1 
            WHEN ANGP < 29 THEN 2
            WHEN ANGP < 35 THEN 3
            ELSE 4
        END AS ANVISITTIMING,

        -- Is Skilled Provider
        CASE 
            WHEN ANPROVIDERPOSITION IN (1,2,6,7,12) THEN 1
            ELSE 0
        END AS IS_SKILLED

    FROM TBL_ANC
    WHERE ANREGID = 'B00100296' 
--     ANPROJECT = 'P-008'
--       AND ANSTATUS < 3
)

SELECT 
    ID,
    ANREGID,
    ANPROVIDEDDATE,
    ANG,
    ANGP,
    ANPROVIDERPOSITION,
    ANVISIT,
    ANVISITTIMING,

    -- Skilled visit count (0 if not skilled)
    CASE 
        WHEN IS_SKILLED = 1 THEN 
            ROW_NUMBER() OVER (PARTITION BY ANREGID, ANG ORDER BY ANPROVIDEDDATE)
        ELSE 0
    END AS ANVISITSKILL,

    -- Skilled visit timing skill count (only for ANG != 0 and skilled)
    CASE 
        WHEN ANG = 0 THEN 0
        WHEN IS_SKILLED = 1 THEN 
            SUM(1) OVER (
                PARTITION BY ANREGID, ANG 
                ORDER BY ANPROVIDEDDATE 
                ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
            )
        ELSE 0
    END AS ANVISITTIMINGSKILL,

    -- Simple sequential count (like VTCount)
    ROW_NUMBER() OVER (PARTITION BY ANREGID, ANG ORDER BY ANPROVIDEDDATE) AS ANVTCOUNT

FROM BASE
ORDER BY ANREGID, ANPROVIDEDDATE asc;

-- WHERE  
-- ORDER BY ANREGID, ANPROVIDEDDATE;
-- end 

WITH base AS (
        SELECT 
            ID,
            ANREGID,
            ANG,
            ANPROVIDEDDATE,
            ANGP,
            ANPROVIDERPOSITION,
            -- Visit Skill: restart per ANREGID + ANG for skilled providers
            CASE 
                WHEN ANPROVIDERPOSITION IN (1,2,6,7,12) 
                THEN ROW_NUMBER() OVER (
                    PARTITION BY ANREGID, ANG 
                    ORDER BY ANPROVIDEDDATE
                )
                ELSE 0 
            END AS ANVISITSKILL,

            -- Visit Timing
            CASE 
                WHEN ANGP < 1 THEN 0
                WHEN ANGP < 15 THEN 1 
                WHEN ANGP < 29 THEN 2
                WHEN ANGP < 35 THEN 3
                ELSE 4
            END AS ANVISITTIMING
        FROM TBL_ANC
        WHERE 
 ANREGID = 'B00100296'
--        ANPROJECT = 'P-008' AND ANSTATUS < 3 AND 
    ),
    timing_ranked AS (
        SELECT *,
            ROW_NUMBER() OVER (
                PARTITION BY ANREGID, ANG, ANVISITTIMING
                ORDER BY ANPROVIDEDDATE
            ) AS TIMING_ROW
        FROM base
        WHERE ANPROVIDERPOSITION IN (1,2,6,7,12)
    ),
    timing_counted AS (
        SELECT 
            ID,
            ANREGID,
            ANG,
            COUNT(*) OVER (
                PARTITION BY ANREGID, ANG 
                ORDER BY ANPROVIDEDDATE 
                ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
            ) AS ANVISITTIMINGSKILL
        FROM timing_ranked
        WHERE TIMING_ROW = 1
    )
    SELECT 
        b.ID,
        b.ANVISITSKILL,
        COALESCE(tc.ANVISITTIMINGSKILL, 0) AS ANVISITTIMINGSKILL
    FROM base b
    LEFT JOIN timing_counted tc ON b.ID = tc.ID
) AS CTE ON A.ID = CTE.ID


-- CORRECT AN VISIT SKILL


SELECT 
    ANREGID,
    ANPROVIDEDDATE,
    ANG,
    ANGP,
    ANPROVIDERPOSITION,
    RN_SKILL,
    CASE 
        WHEN ANPROVIDERPOSITION IN (1,2,6,7,12) THEN RN_SKILL
        ELSE 0
    END AS ANVISITSKILL
FROM (
    SELECT 
        ANREGID,
        ANPROVIDEDDATE,
        ANG,
        ANGP,
        ANPROVIDERPOSITION,

        -- Overall visit number per ANG
        ROW_NUMBER() OVER (
            PARTITION BY ANREGID, ANG 
            ORDER BY ANPROVIDEDDATE
        ) AS ANVISIT,

        -- Skill visit number (just raw row_number for skilled providers)
        ROW_NUMBER() OVER (
            PARTITION BY ANREGID, ANG, 
                         CASE WHEN ANPROVIDERPOSITION IN (1,2,6,7,12) THEN 1 ELSE NULL END
            ORDER BY ANPROVIDEDDATE
        ) AS RN_SKILL,

        -- Visit timing group
        CASE 
            WHEN ANGP < 1 THEN 0
            WHEN ANGP < 15 THEN 1 
            WHEN ANGP < 29 THEN 2
            WHEN ANGP < 35 THEN 3
            ELSE 4
        END AS ANVISITTIMING,

        -- Just row_number used as timing count
        ROW_NUMBER() OVER (
            PARTITION BY ANREGID, ANG 
            ORDER BY ANPROVIDEDDATE
        ) AS ANVTCOUNT

    FROM TBL_ANC
    WHERE ANREGID = 'B00100296'
) AS base
ORDER BY ANPROVIDEDDATE, ANREGID ASC;

----
SELECT 
        ANREGID,
        ANPROVIDEDDATE,
        ANG,
        ANGP,
        ANPROVIDERPOSITION,
        ANVISIT,
        ANVISITSKILL,
        ANVISITTIMING,
        ANVTCOUNT,
       ANVISITTIMINGSKILL
       
    FROM 
        TBL_ANC
    WHERE 
--      ANGP > 40 AND ANGP != 999
    ANREGID = 'B00100296'
    ORDER BY ANPROVIDEDDATE,ANREGID  ASC;
-- end here     
SELECT 

        ANREGID,
        ANPROVIDEDDATE,
        ANG,
        ANGP,
        ANPROVIDERPOSITION,
        
        ROW_NUMBER() OVER (PARTITION BY ANREGID, ANG ORDER BY ANPROVIDEDDATE) AS anVisit,
--         ANVISIT,
        
        CASE 
        WHEN ANPROVIDERPOSITION IN (1,2,6,7,12) AND
             (CASE 
                 WHEN ANGP < 1 THEN 0
                 WHEN ANGP < 15 THEN 1
                 WHEN ANGP < 29 THEN 2
                 WHEN ANGP < 35 THEN 3
                 ELSE 4
              END) > 0
        THEN 
            ROW_NUMBER() OVER (
                PARTITION BY ANREGID, ANG 
                ORDER BY ANPROVIDEDDATE
            )
        ELSE 0
    END AS ANVISITTIMINGSKILL,
--         CASE 
--             WHEN ANPROVIDERPOSITION IN (1,2,6,7,12) 
--             THEN ROW_NUMBER() OVER (PARTITION BY ANREGID, ANG ORDER BY ANPROVIDEDDATE)
--             ELSE 0 
--         END AS anVisitSkill, 
--         ANVISITSKILL,


        CASE 
            WHEN ANGP < 1 THEN 0
            WHEN ANGP < 15 THEN 1 
            WHEN ANGP < 29 THEN 2
            WHEN ANGP < 35 THEN 3
            ELSE 4
        END AS anVisitTiming,
--         ANVISITTIMING, 
      
        
        COALESCE(
            CASE 
                WHEN ANGP < 1 THEN 0
                WHEN ANGP < 15 THEN 1
                WHEN ANGP < 29 THEN 2
                WHEN ANGP < 35 THEN 3
                ELSE 4
            END,
            MAX(CASE 
                    WHEN ANGP < 1 THEN 0
                    WHEN ANGP < 15 THEN 1
                    WHEN ANGP < 29 THEN 2
                    WHEN ANGP < 35 THEN 3
                    ELSE 4
                END) OVER (PARTITION BY ANREGID, ANG ORDER BY ANPROVIDEDDATE 
                           ROWS BETWEEN UNBOUNDED PRECEDING AND 1 PRECEDING),
            ROW_NUMBER() OVER (PARTITION BY ANREGID, ANG ORDER BY ANPROVIDEDDATE)
        ) AS anVtCount, 
--         ANVTCOUNT,
       
         CASE 
            WHEN ANPROVIDERPOSITION IN (1,2,6,7,12) 
            THEN SUM(1) OVER (PARTITION BY ANREGID, ANG ORDER BY ANPROVIDEDDATE 
                              ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)
            ELSE 0
        END AS anVisitTimingSkill
--         ANVISITTIMINGSKILL
      

    FROM TBL_ANC
    WHERE ANREGID = 'B00100296'
     ORDER BY ANPROVIDEDDATE,ANREGID  ASC;
    
    -- A00900367
    -- B00100296
    --     ANVISIT > 10 AND ANVISIT != 999