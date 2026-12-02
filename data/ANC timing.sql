SELECT 
    t.*,
    CASE
        WHEN t.prev_stage IS NULL THEN t.current_stage
        WHEN t.current_stage > t.prev_stage + 1 AND (
            SELECT MAX(t2.current_stage)
            FROM (
                SELECT 
                    id,
                    CASE 
                        WHEN ANGP < 1 THEN 0
                        WHEN ANGP < 15 THEN 1
                        WHEN ANGP < 29 THEN 2
                        WHEN ANGP < 35 THEN 3
                        ELSE 4
                    END AS current_stage,
                    ANREGID,
                    ANG,
                    ANPROVIDEDDATE
                FROM TBL_ANC
                WHERE ANREGID = 'A00900367'
                ORDER BY ANPROVIDEDDATE ASC
            ) AS t2
            WHERE t2.ANREGID = t.ANREGID
              AND t2.ANG = t.ANG
              AND t2.ANPROVIDEDDATE < t.ANPROVIDEDDATE
              AND t2.current_stage > 0
        ) != t.current_stage - 1 THEN 0
        ELSE t.current_stage
    END AS final_stage
FROM (
    SELECT 
        id,
        ANGP,
        ANREGID,
        ANG,
        ANPROVIDEDDATE,
        CASE 
            WHEN ANGP < 1 THEN 0
            WHEN ANGP < 15 THEN 1
            WHEN ANGP < 29 THEN 2
            WHEN ANGP < 35 THEN 3
            ELSE 4
        END AS current_stage,
        MAX(
            CASE 
                WHEN ANGP < 1 THEN 0
                WHEN ANGP < 15 THEN 1
                WHEN ANGP < 29 THEN 2
                WHEN ANGP < 35 THEN 3
                ELSE 4
            END
        ) OVER (
            PARTITION BY ANREGID, ANG 
            ORDER BY ANPROVIDEDDATE 
            ROWS BETWEEN UNBOUNDED PRECEDING AND 1 PRECEDING
        ) AS prev_stage
    
    FROM TBL_ANC
    WHERE ANREGID = 'A00900367'
    ORDER BY ANPROVIDEDDATE ASC
) AS t;
