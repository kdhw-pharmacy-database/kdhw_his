import prisma from '../client';

export async function tblOrgAndProjectSeeder() {
  // Your database operations go here
  await prisma.$queryRaw`
    INSERT INTO TBL_DONOR (DONOR_ID, DONOR_NAME, DONOR_SHORTNAME, GRANT_NAME, START_DATE, END_DATE) VALUES
    ('D-029', 'HEI', 'HEI', NULL, NULL, NULL),
    ('D-990', 'Secondary Level', 'HPTL', NULL,NULL,NULL),
    ('D-001', 'SDC', 'SDC', NULL, NULL, NULL),
    ('D-008', 'ACCESS2H', 'ACCESS2H', NULL, NULL, NULL),
    ('D-009', 'SSDF', 'SSDF', NULL, NULL, NULL),
    ('D-025', 'ACE', 'ACE', NULL, NULL, NULL),
    ('D-998', 'OtherDonor', 'ODN', NULL, NULL, NULL);
`;
  //console.log('Donor seeded successfully.');
  await prisma.$queryRaw`
    INSERT INTO TBL_ORG (ORG_ID, ORG_NAME, ORG_SHORTNAME, ID) VALUES('CPI-05', 'Karen Department of Health and Welfare', 'KDHW', 63),
    ('CPI-07', 'Back Pack Health Worker Team', 'BPHWT', 65),
    ('CPI-102', 'Swiss Embassy', 'Swiss Embassy', 70),
    ('CPI-16', 'TawNor', 'TNTH', 82);
`;
  //console.log('Org seeded successfully.');
  await prisma.$queryRaw`
    INSERT INTO TBL_PROJECT (PROJECT_ID, PROJECT_NAME, DONOR_ID, PROJECT_STARTDATE, PROJECT_ENDDATE, PROJECT_DESCRIPTION, PROJECT_STATUS) VALUES
    ('P-001', 'SDC', 'D-001', NULL, NULL, NULL, NULL),
    ('P-002', '3MDG', 'D-002', NULL, NULL, NULL, NULL),
    ('P-009', 'SSDF', 'D-009', NULL, NULL, NULL, NULL),
    ('P-011', 'ACCESS', 'D-008', NULL, NULL, NULL, NULL),
    ('P-021', 'ACE', 'D-025', NULL, NULL, NULL, NULL),
    ('P-027', 'SIRI', 'D-008', NULL, NULL, NULL, NULL),
    ('P-028', 'RISE', 'D-029', NULL, NULL, NULL, NULL),
    ('P-045', 'HEI SRHR', 'D-004', '2023-01-01', '2025-12-31', 'null', 1),
    ('P-046', 'HEI EPI', 'D-004', '2023-01-01', '2025-12-31', 'null', 1),
    ('P-989', 'OtherProject', 'D-998', NULL, NULL, 'other project', 1),
    ('P-990', 'Secondary Level', 'D-990', NULL, NULL, 'HPT Level', NULL);
 
`;
  //console.log('Donor, Org, Project seeded successfully.');
}
