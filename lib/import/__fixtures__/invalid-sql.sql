-- Invalid SQL file for testing error handling
-- Contains SQL syntax errors that should cause transaction rollback

-- Valid statements first
INSERT INTO "TBL_REG" ("REGID", "REGNAME", "REGDATE", "REGORG", "REGVILLAGE") VALUES ('REG200', 'Test User', '2024-01-01', 'ORG001', 'VIL001');

-- Invalid SQL syntax - missing closing parenthesis
INSERT INTO "TBL_ANC" ("ID", "ANREGID", "ANPROVIDEDDATE" VALUES (200, 'REG200', '2024-01-01');

-- This should never be executed due to rollback
INSERT INTO "TBL_REG" ("REGID", "REGNAME", "REGDATE", "REGORG", "REGVILLAGE") VALUES ('REG201', 'Should Not Exist', '2024-01-01', 'ORG001', 'VIL001');
