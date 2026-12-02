import prisma from '../client';

export async function tblDistrictSeeder() {
  // Your database operations go here
  await prisma.$queryRaw`
    INSERT INTO TBL_DISTRICT (ID, KNU_District_Code, KNU_District_Name_EN) VALUES
    (1, 'K1', 'Doo Tha Htu'),
    (2, 'K2', 'Taw Oo'),
    (3, 'K3', 'Kler Lwee Htu'),
    (4, 'K4', 'Bleet Dawei'),
    (5, 'K5', 'Mu Traw'),
    (6, 'K6', 'Doo Pla Ya'),
    (7, 'K7', 'Hpa-an');
`;
  //console.log('District seeded successfully.');
  await prisma.$queryRaw`
  INSERT INTO TBL_DIVISION (DIV_ID, DIV_NAME, DIV_NAMEMM) Values
  ('DIV-01', 'Ayeyarwady', 'ဧရာဝတီ'),
  ('DIV-02', 'Kachin', 'ကချင်'),
  ('DIV-03', 'KAYA', 'ကယား'),
  ('DIV-04', 'Karen', 'ကရင်'),
  ('DIV-05', 'Tanintharyi', 'တနသၤာရီ'),
  ('DIV-06', 'MANDALALY', 'မန္တလေး'),
  ('DIV-07', 'Sagaing', 'စစ်ကိုင်း'),
  ('DIV-08', 'Mon', 'မွန်'),
  ('DIV-09', 'NayPyiDaw', 'နေပြည်တော်'),
  ('DIV-10', 'Shan', 'ရှမ်း'),
  ('DIV-11', 'YANGON', 'ရန်ကုန်'),
  ('DIV-12', 'Chin', 'ချင်း'),
  ('DIV-13', 'Bago', 'ပဲခူး'),
  ('DIV-14', 'RAKHINE', 'ရခိုင်'),
  ('DIV-15', 'MAGWAY', 'မကွေး'),
  ('DIV-16', 'Other', 'Other'),
  ('DIV-17', 'Thailand', 'Thailand');
 
`;

  //console.log('Division seeded successfully.');
}
