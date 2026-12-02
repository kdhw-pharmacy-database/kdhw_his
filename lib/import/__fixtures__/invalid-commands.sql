-- Valid comment
INSERT INTO "TBL_REG" ("id", "regId") VALUES (1, 'REG001');

-- This should trigger a warning
DROP TABLE IF EXISTS TBL_TEST;

INSERT INTO "TBL_ANC" ("id", "anRegId") VALUES (1, 'REG001');

-- Another dangerous command
DELETE FROM TBL_REG WHERE id = 999;

-- And another
UPDATE TBL_REG SET regName = 'Test' WHERE id = 1;
