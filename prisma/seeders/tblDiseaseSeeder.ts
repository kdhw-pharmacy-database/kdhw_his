import prisma from '../client';

export async function tblDiseaseSeeder() {
  // Your database operations go here
  await prisma.$queryRaw`
Insert into TBL_DISEASE (DIS_CODE,DIS_CODELBL,DIS_NAME,DIS_DESCRIPTION) values ('DIS_001','ABD','Acute bloddy diarrhea','desc1'),
('DIS_002','AWD_Sc','Acute Watery Diarrhea , severe dehydration','desc2'),
('DIS_003','AWD_MD','Acute Watery Diarrhea , mild-mod dehydration','desc3'),
('DIS_004','AJS','Acute Jaundice Syndrome','desc4'),
('DIS_005','SARI','Severe Acute Respiratory Illness','desc5'),
('DIS_006','ILI','Influenza like illness','desc6'),
('DIS_007','AFP','Acute Flaccid Paralysis','desc7'),
('DIS_008','MEN','Suspected acute meningitis','desc8'),
('DIS_009','SDHF','Suspected dengue haemorrhagic fever','desc9'),
('DIS_010','MSL','Suspected measles','desc10'),
('DIS_011','CM','Confirmed malaria','desc11'),
('DIS_012','NNT','Neonatal tetanus','desc12'),
('DIS_013','AES','Acute Encephalitis Syndrome','desc13'),
('DIS_014','UCE','Unusual Cluster of health events','desc14'),
('DIS_015','UED','Unexplained death','desc15'),
('DIS_016','FUO','Unexplained fevers','desc16'),
('DIS_017','Consultation','Total health care consultations in this month','desc17');
`;

  //console.log('Disease seeded successfully.');
}
