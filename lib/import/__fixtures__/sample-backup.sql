-- Sample SQL backup file for testing
-- Contains representative data from all service tables

-- Insert patient registration records (ID should be removed)
INSERT INTO "TBL_REG" ("ID", "REGID", "REGNAME", "REGDATE", "REGORG", "REGVILLAGE") VALUES (1, 'REG001', 'John Doe', '2024-01-01', 'ORG001', 'VIL001');
INSERT INTO "TBL_REG" ("ID", "REGID", "REGNAME", "REGDATE", "REGORG", "REGVILLAGE") VALUES (2, 'REG002', 'Jane Smith', '2024-01-01', 'ORG001', 'VIL001');

-- Insert ANC records (IDs should be remapped)
INSERT INTO "TBL_ANC" ("ID", "ANREGID", "ANPROVIDEDDATE", "ANEDEMA") VALUES (1, 'REG001', '2024-01-15', 0);
INSERT INTO "TBL_ANC" ("ID", "ANREGID", "ANPROVIDEDDATE", "ANODEMA") VALUES (2, 'REG001', '2024-02-15', 0);

-- Insert PNC records (IDs should be remapped)
INSERT INTO "TBL_PNC" ("ID", "PNREGID", "PNPROVIDEDDATE") VALUES (1, 'REG002', '2024-03-01');

-- Insert Delivery records (IDs should be remapped, column typo should be fixed)
INSERT INTO "TBL_DELIVERY" ("ID", "DELIREGID", "DELIPROVIDEDDATE", "DELIRESTOWEL") VALUES (1, 'REG002', '2024-02-20', 1);

-- Insert RH records (IDs should be remapped, column typo should be fixed)
INSERT INTO "TBL_RH" ("ID", "RHREGID", "RHPROVIDEDDATE", "RHCHIEFCOMPLAIN") VALUES (1, 'REG001', '2024-01-10', 'Headache');
