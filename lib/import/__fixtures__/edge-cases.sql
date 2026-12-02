-- Edge case SQL backup file for testing
-- Contains malformed statements, empty tables, and special characters

-- Malformed INSERT - column/value count mismatch
INSERT INTO "TBL_ANC" ("ID", "ANREGID", "ANPROVIDEDDATE") VALUES (100, 'REG999');

-- INSERT with escaped characters
INSERT INTO "TBL_REG" ("REGID", "REGNAME", "REGDATE", "REGORG", "REGVILLAGE") VALUES ('REG100', 'O\'Brien', '2024-01-01', 'ORG001', 'VIL001');
INSERT INTO "TBL_REG" ("REGID", "REGNAME", "REGDATE", "REGORG", "REGVILLAGE") VALUES ('REG101', 'Path\\to\\file', '2024-01-01', 'ORG001', 'VIL001');

-- INSERT with special characters and commas in strings
INSERT INTO "TBL_REG" ("REGID", "REGNAME", "REGDATE", "REGORG", "REGVILLAGE") VALUES ('REG102', 'Smith, John Jr.', '2024-01-01', 'ORG001', 'VIL001');

-- Comments and non-INSERT statements
-- This is a comment
SET FOREIGN_KEY_CHECKS=0;
USE "test_database";

-- INSERT with NULL values
INSERT INTO "TBL_ANC" ("ID", "ANREGID", "ANPROVIDEDDATE", "ANODEMA") VALUES (101, 'REG100', '2024-01-01', NULL);
