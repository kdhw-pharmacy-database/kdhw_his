import prisma from '../client';

export async function tblClinicSeeder() {
	// Your database operations go here
	await prisma.$queryRaw`

INSERT INTO TBL_CLINIC (CLN_ID,CLN_NAME,CLN_TSP,EHO_TSP,CLN_POP) VALUES
	 ('SBPHWT-222','Wein Phwe','SHN-TSP-006',NULL,0),
	 ('SBPHWT-223','Keng Lum','SHN-TSP-006',NULL,0),
	 ('SBPHWT-224','Laihka Office','SHN-TSP-004',NULL,0),
	 ('SBPHWT-225','Keng Kham','SHN-TSP-006',NULL,0),
	 ('SBPHWT-226','Mong Lang','SHN-TSP-026',NULL,0),
	 ('SBPHWT-227','Kun Hing','SHN-TSP-006',NULL,0),
	 ('SSDF-011','Kan Aun','SHN-TSP-004',NULL,0),
	 ('SSDF-012','Loi Hsai','SHN-TSP-004',NULL,0),
	 ('SSDF-013','Mai Nu San','SHN-TSP-005',NULL,0),
	 ('SSDF-014','Kandu Gyi','SHN-TSP-005',NULL,0);
`;
	await prisma.$queryRaw`
INSERT INTO TBL_CLINIC (CLN_ID,CLN_NAME,CLN_TSP,EHO_TSP,CLN_POP) VALUES
	 ('SSDF-015','Wan Tong','SHN-TSP-006',NULL,0),
	 ('SSDF-016','Noung Tao','SHN-TSP-007',NULL,0),
	 ('SSDF-017','Pang Bwe','SHN-TSP-008',NULL,0),
	 ('SSDF-018','Mong Hkun','SHN-TSP-008',NULL,0),
	 ('SSDF-019','Nam Mo','SHN-TSP-014',NULL,0),
	 ('SSDF-022','Hu Sone','SHN-TSP-020',NULL,0),
	 ('SSDF-023','Pone Lone','SHN-TSP-020',NULL,0),
	 ('SSDF-024','SSDF Head Office','SHN-TSP-020',NULL,0),
	 ('THC-031','Hseng Lein clinic','SHN-TSP-015',NULL,0),
	 ('THC-032','Man Set clinic','SHN-TSP-015',NULL,0);
`;
	await prisma.$queryRaw`
INSERT INTO TBL_CLINIC (CLN_ID,CLN_NAME,CLN_TSP,EHO_TSP,CLN_POP) VALUES
	 ('THC-033','Pan Yon clinic','SHN-TSP-015',NULL,0),
	 ('THC-034','Man Nar clinic','SHN-TSP-018',NULL,0),
	 ('THC-035','Loi Pan clinic','SHN-TSP-017',NULL,0),
	 ('THC-036','Nay Win Ni (Camp)','SHN-TSP-016',NULL,0),
	 ('THC-901','NS_THO(Kutkai)','SHN-TSP-019',NULL,0),
	 ('THC-902','NS_THO(Kyaukme)','SHN-TSP-022',NULL,0),
	 ('THC-903','NS_THO(Namtu)','SHN-TSP-025',NULL,0),
	 ('THC-904','NS_THO(Hsipaw)','SHN-TSP-012',NULL,0),
	 ('THC-905','NS_THO(Tangyan)','SHN-TSP-017',NULL,0),
	 ('TNTH-001','TawNor Hospital','KRN-TSP-002',NULL,0);
`;
	await prisma.$queryRaw`
INSERT INTO TBL_CLINIC (CLN_ID,CLN_NAME,CLN_TSP,EHO_TSP,CLN_POP) VALUES
	 ('TWG-205','Zion (Bwe Hoh Wai) Clinic','KRN-TSP-005',NULL,0),
	 ('TWG-206','St Mark Clinic','KRN-TSP-005',NULL,0),
	 ('TWG-216','Taungoo','BGO-TSP-009',NULL,0),
	 ('YSDA-215','YSDA-Clinic','KRN-TSP-005',NULL,0),
	 ('KDHW-326','Ta Reik Ta Khaung','KRN-TSP-002','KRN-TSP-008',0),
	 ('KDHW-164','Saw Ka Daw Hta','TNT-TSP-0010',NULL,3219),
	 ('KDHW-165','Bu Thaw Plaw','TNT-TSP-004',NULL,3817),
	 ('KDHW-327','Ta Ket','TNT-TSP-004','TNT-TSP-009',0),
	 ('KDHW-328','Ler Ba Noh','TNT-TSP-003','TNT-TSP-011',0),
	 ('KDHW-331','Aung Pa lah','BGO-TSP-001','KRN-TSP-015',0);
`;
	await prisma.$queryRaw`
INSERT INTO TBL_CLINIC (CLN_ID,CLN_NAME,CLN_TSP,EHO_TSP,CLN_POP) VALUES
	 ('KDHW-332','Pa Ta Lah','BGO-TSP-003','KRN-TSP-025',0),
	 ('KDHW-333','Thoo Ka Bee','BGO-TSP-003','KRN-TSP-025',0),
	 ('KDHW-334','Kyoe Kyi','BGO-TSP-003','KRN-TSP-025',0),
	 ('KDHW-335','Kaw Tha Say','BGO-TSP-003','KRN-TSP-025',0),
	 ('KDHW-336','Way Daw Koh','BGO-TSP-003','KRN-TSP-025',0),
	 ('KDHW-337','Myaw Oo','BGO-TSP-003','null',0),
	 ('KDHW-338','Noh Koh Hti','BGO-TSP-003','null',0),
	 ('KDHW-339','Yay Lae','BGO-TSP-003','null',0),
	 ('KDHW-340','Kyun Pin Seik','BGO-TSP-003','null',0),
	 ('KDHW-341','Lu Ar','BGO-TSP-003','null',0);
`;
	await prisma.$queryRaw`
INSERT INTO TBL_CLINIC (CLN_ID,CLN_NAME,CLN_TSP,EHO_TSP,CLN_POP) VALUES
	 ('KDHW-342','Ta Kaw Pwar','BGO-TSP-003','null',0),
	 ('KDHW-343','Way Swae','BGO-TSP-003','null',0),
	 ('KDHW-344','Nyaung Pin Thar','BGO-TSP-003','null',0),
	 ('KDHW-345','Aye Kyel','BGO-TSP-001','KRN-TSP-015',0),
	 ('KDHW-329','Kyaut Balu','KRN-TSP-003','KRN-TSP-013',0),
	 ('KDHW-330','Taung Dee','KRN-TSP-003','KRN-TSP-013',0),
	 ('SSDF-244','Wan Pone','SHN-TSP-013',NULL,0),
	 ('LTLHC-006','Pain Lyent VTHC','SHN-TSP-009',NULL,0),
	 ('CL-255','Mobile Team 1','KRN-TSP-007','KRN-TSP-007',0),
	 ('CL-256','Mobile Team 2','KRN-TSP-007','KRN-TSP-007',0);
`;
	await prisma.$queryRaw`
INSERT INTO TBL_CLINIC (CLN_ID,CLN_NAME,CLN_TSP,EHO_TSP,CLN_POP) VALUES
	 ('KDHW-322','Baw Thay Hta','KRN-TSP-007','KRN-TSP-016',0),
	 ('KDHW-323','Yu Wah Der','KRN-TSP-007','KRN-TSP-016',0),
	 ('KDHW-324','Oo Mi Hta','KRN-TSP-007','KRN-TSP-017',0),
	 ('KDHW-325','Noh Aww Lar','KRN-TSP-006','KRN-TSP-006',0),
	 ('SHD-238','Kong Mung Mong','SHN-TSP-027',NULL,0),
	 ('SHD-239','Loi Tai Leng','SHN-TSP-023',NULL,0),
	 ('SHD-240','Loi Lum','SHN-TSP-028',NULL,0),
	 ('SHD-241','Loi Sam Sip','SHN-TSP-028',NULL,0),
	 ('SHD-242','Loi Kaw Wan','SHN-TSP-029',NULL,0),
	 ('KDHW-159','Ta Rit Poe Kwee','KRN-TSP-001','KRN-TSP-011',0);
`;
	await prisma.$queryRaw`
INSERT INTO TBL_CLINIC (CLN_ID,CLN_NAME,CLN_TSP,EHO_TSP,CLN_POP) VALUES
	 ('KHTF-257','A Lae Chaung','NPT-TSP-001','KYA-TSP-002',0),
	 ('KHTF-258','Ba Han','KYA-TSP-002','KYA-TSP-002',0),
	 ('KHTF-259','Beso','KYA-TSP-004','KYA-TSP-004',0),
	 ('KHTF-260','Bla Blo','SHN-TSP-002','SHN-TSP-002',0),
	 ('KHTF-261','Boe Hlar','KYA-TSP-002','KYA-TSP-002',0),
	 ('KHTF-262','Daw Ei Zar','KYA-TSP-005','KYA-TSP-005',0),
	 ('KHTF-263','Daw Kaut','KYA-TSP-002','KYA-TSP-002',0),
	 ('KHTF-264','Daw Kha Yawt Khu','KYA-TSP-004','KYA-TSP-004',0),
	 ('KHTF-265','Daw Khu Li','KYA-TSP-002','KYA-TSP-002',0),
	 ('KHTF-266','Daw Po Shey','KYA-TSP-004','KYA-TSP-004',0);
`;
	await prisma.$queryRaw`
INSERT INTO TBL_CLINIC (CLN_ID,CLN_NAME,CLN_TSP,EHO_TSP,CLN_POP) VALUES
	 ('KHTF-267','Daw So Khu','KYA-TSP-002','KYA-TSP-002',0),
	 ('KHTF-268','Daw Ta Say','KYA-TSP-002','KYA-TSP-002',0),
	 ('KHTF-269','Do Mu Pel','KYA-TSP-003','KYA-TSP-003',0),
	 ('KHTF-270','Hoset','KYA-TSP-007','KYA-TSP-007',0),
	 ('KHTF-271','Hsa Naite (Kaung Kin)','SHN-TSP-002','KYA-TSP-002',0),
	 ('KHTF-272','Htee Byar Nyae','KYA-TSP-004','KYA-TSP-004',0),
	 ('KHTF-273','Htee Saw Daw','KYA-TSP-002','KYA-TSP-002',0),
	 ('KHTF-274','Jay Min (Low)','KRN-TSP-005','KYA-TSP-002',0),
	 ('KHTF-275','Ka Hant','SHN-TSP-002','SHN-TSP-002',0),
	 ('KHTF-276','Ka Pu','SHN-TSP-002','KYA-TSP-002',0);
`;
	await prisma.$queryRaw`
INSERT INTO TBL_CLINIC (CLN_ID,CLN_NAME,CLN_TSP,EHO_TSP,CLN_POP) VALUES
	 ('KHTF-277','Kay Lyar','KYA-TSP-004','KYA-TSP-004',0),
	 ('KHTF-278','Khu Bar Do','KYA-TSP-002','KYA-TSP-002',0),
	 ('KHTF-279','Konar','KYA-TSP-006','KYA-TSP-006',0),
	 ('KHTF-280','Kwain Ngan','KYA-TSP-002','KYA-TSP-002',0),
	 ('KHTF-281','La EI','SHN-TSP-002','SHN-TSP-002',0),
	 ('KHTF-282','Lwal Lon','SHN-TSP-002','SHN-TSP-002',0),
	 ('KHTF-283','Lwee Ka Hti','KYA-TSP-002','KYA-TSP-002',0),
	 ('KHTF-284','Lwei Weing','KYA-TSP-001','KYA-TSP-001',0),
	 ('KHTF-285','Lwel Yein','SHN-TSP-002','SHN-TSP-002',0),
	 ('KHTF-286','Lyar Du','KYA-TSP-004','KYA-TSP-004',0);
`;
	await prisma.$queryRaw`
INSERT INTO TBL_CLINIC (CLN_ID,CLN_NAME,CLN_TSP,EHO_TSP,CLN_POP) VALUES
	 ('KHTF-287','Mu Hsar Par Del','KYA-TSP-003','KYA-TSP-003',0),
	 ('KHTF-288','Myitta Shin','SHN-TSP-002','SHN-TSP-002',0),
	 ('KHTF-289','Nan Aung Lay','KYA-TSP-005','KYA-TSP-005',0),
	 ('KHTF-290','Nar Kwee Khu','KYA-TSP-004','KYA-TSP-001',0),
	 ('KHTF-291','Noe Koe','KYA-TSP-006','KYA-TSP-006',0),
	 ('KHTF-292','Nwar La Hoe','KYA-TSP-006','KYA-TSP-006',0),
	 ('KHTF-293','Pa Hooe','KYA-TSP-003','KYA-TSP-003',0),
	 ('KHTF-294','Pa Say Lar','KYA-TSP-002','KYA-TSP-002',0),
	 ('KHTF-295','Paw Law','KYA-TSP-004','KYA-TSP-004',0),
	 ('KHTF-296','Pha Laing','SHN-TSP-002','SHN-TSP-002',0);
`;
	await prisma.$queryRaw`
INSERT INTO TBL_CLINIC (CLN_ID,CLN_NAME,CLN_TSP,EHO_TSP,CLN_POP) VALUES
	 ('KHTF-297','Prou Kaw','KYA-TSP-004','KYA-TSP-004',0),
	 ('KHTF-298','Raipra','KYA-TSP-004','KYA-TSP-004',0),
	 ('KHTF-299','Sa Law Kee','KYA-TSP-003','KYA-TSP-003',0),
	 ('KHTF-300','Saung Pa Htan','KYA-TSP-002','KYA-TSP-002',0),
	 ('KHTF-301','Saung Phway','SHN-TSP-002','KYA-TSP-002',0),
	 ('KHTF-302','Saung Yay','SHN-TSP-002','SHN-TSP-002',0),
	 ('KHTF-303','Shwe San','SHN-TSP-002','SHN-TSP-002',0),
	 ('KHTF-304','Soh Lyar Kue','KYA-TSP-004','KYA-TSP-004',0),
	 ('KHTF-305','Thar Day Kho','KYA-TSP-002','KYA-TSP-002',0),
	 ('KHTF-306','Thar Yar','KYA-TSP-007','KYA-TSP-007',0);
`;
	await prisma.$queryRaw`
INSERT INTO TBL_CLINIC (CLN_ID,CLN_NAME,CLN_TSP,EHO_TSP,CLN_POP) VALUES
	 ('KHTF-307','Thout Yay Kha','KRN-TSP-005','KYA-TSP-002',0),
	 ('KHTF-308','Yu So Mo So','KYA-TSP-002','KYA-TSP-002',0),
	 ('BMA-309','Pway Poe Klar','KRN-TSP-001','KRN-TSP-001',0),
	 ('KDHW-310','Kyaut Phyar','KRN-TSP-002','KRN-TSP-012',0),
	 ('KDHW-311','Ta Mae Hkee','MON-TSP-003','MON-TSP-003',0),
	 ('KDHW-313','Kaw Ler',NULL,NULL,0),
	 ('KDHW-314','Ka Per Hkee','MON-TSP-004','MON-TSP-004',0),
	 ('KDHW-315','Plo Yer','MON-TSP-004','MON-TSP-004',0),
	 ('KDHW-312','Kaw Hae','KRN-TSP-006',NULL,0),
	 ('NK-228','Langkho','SHN-TSP-027',NULL,0);
`;
	await prisma.$queryRaw`
INSERT INTO TBL_CLINIC (CLN_ID,CLN_NAME,CLN_TSP,EHO_TSP,CLN_POP) VALUES
	 ('NK-229','Mongpan','SHN-TSP-023',NULL,0),
	 ('NK-230','Taunggyi','SHN-TSP-020',NULL,0),
	 ('THC-906','Hseng Kawng clinic','SHN-TSP-019',NULL,0),
	 ('THC-907','Nawng Khio clinic','SHN-TSP-017',NULL,0),
	 ('BMA-008','Joe Phyu','KRN-TSP-003',NULL,0),
	 ('BMA-012','Kyaw Hta','KRN-TSP-003',NULL,0),
	 ('BMA-013','Kyite Done','KRN-TSP-003',NULL,0),
	 ('BMA-015','Mae Ka Tee','KRN-TSP-003',NULL,0),
	 ('BMA-020','Mae Tharaw Hta','KRN-TSP-003',NULL,0),
	 ('BMA-021','Htee Wah Klu','KRN-TSP-003',NULL,0);
`;
	await prisma.$queryRaw`
INSERT INTO TBL_CLINIC (CLN_ID,CLN_NAME,CLN_TSP,EHO_TSP,CLN_POP) VALUES
	 ('BMA-033','Mae Tha Wal','KRN-TSP-001',NULL,0),
	 ('BMA-036','Htee Wah Klay','KRN-TSP-004',NULL,0),
	 ('BMA-037','Thek Ka Hta','KRN-TSP-001',NULL,0),
	 ('BMA-042','Chaung Hsone','KRN-TSP-004',NULL,0),
	 ('BMA-044','Htee Mae Wah Kee','KRN-TSP-004',NULL,0),
	 ('BMA-046','Kone Ma Lay','KRN-TSP-004',NULL,0),
	 ('BMA-047','Kou Kou','KRN-TSP-004',NULL,0),
	 ('BMA-048','Lay Gaw/ Wah Mi Hta','KRN-TSP-004',NULL,0),
	 ('BMA-049','Mae la','KRN-TSP-001',NULL,0),
	 ('BMA-054','Ta Oo hta','KRN-TSP-004',NULL,0);
`;
	await prisma.$queryRaw`
INSERT INTO TBL_CLINIC (CLN_ID,CLN_NAME,CLN_TSP,EHO_TSP,CLN_POP) VALUES
	 ('BMA-055','Thay Baw Boe','KRN-TSP-004',NULL,0),
	 ('BMA-056','Welly','KRN-TSP-004',NULL,0),
	 ('BMA-060','Hpa Bote','KRN-TSP-002',NULL,0),
	 ('BMA-131','Poe Yae','KRN-TSP-003',NULL,0),
	 ('BMA-136','Hlaing Dan','KRN-TSP-002',NULL,0),
	 ('BMA-146','Kwin Ka Lay','KRN-TSP-003',NULL,0),
	 ('BMA-167','Mu Aye Pu','KRN-TSP-001',NULL,0),
	 ('BMA-186','Palaw Pha Htaw','KRN-TSP-003',NULL,0),
	 ('BMA-187','Naung Tar','KRN-TSP-001',NULL,0),
	 ('BPHWT-007','Mae Ka Tee','KRN-TSP-003',NULL,0);
`;
	await prisma.$queryRaw`
INSERT INTO TBL_CLINIC (CLN_ID,CLN_NAME,CLN_TSP,EHO_TSP,CLN_POP) VALUES
	 ('BPHWT-010','Ko Young','KRN-TSP-003',NULL,0),
	 ('BPHWT-011','Ka Sa','KRN-TSP-003',NULL,0),
	 ('BPHWT-014','Ma Eu','KRN-TSP-003',NULL,0),
	 ('BPHWT-016','Mae Zali','KRN-TSP-003',NULL,0),
	 ('BPHWT-022','Paw Nar Moo','KRN-TSP-003',NULL,0),
	 ('BPHWT-023','Paw Naw Hkee','KRN-TSP-003',NULL,0),
	 ('BPHWT-024','Noh Pah Htaw','KRN-TSP-003',NULL,0),
	 ('BPHWT-025','Ta Nay Pyar','KRN-TSP-003',NULL,0),
	 ('BPHWT-026','Htoe Lel Wah Khee','KRN-TSP-003',NULL,0),
	 ('BPHWT-027','Haw Thue Khee','KRN-TSP-001',NULL,0);
`;
	await prisma.$queryRaw`
INSERT INTO TBL_CLINIC (CLN_ID,CLN_NAME,CLN_TSP,EHO_TSP,CLN_POP) VALUES
	 ('BPHWT-029','Plaw Nya Thee','KRN-TSP-001',NULL,0),
	 ('BPHWT-032','Mae Tha Moo','KRN-TSP-001',NULL,0),
	 ('BPHWT-038','Noh Poe','KRN-TSP-004',NULL,0),
	 ('BPHWT-039','Su Ka Lee','KRN-TSP-004',NULL,0),
	 ('BPHWT-040','Maw Kel Khee','KRN-TSP-003',NULL,0),
	 ('BPHWT-045','Htee War Plaw','KRN-TSP-004',NULL,0),
	 ('BPHWT-057','Htee Ka Lay','KRN-TSP-002',NULL,0),
	 ('BPHWT-058','Naung Kai','KRN-TSP-002',NULL,0),
	 ('BPHWT-069','Tha Main Dwant','KRN-TSP-002',NULL,0),
	 ('BPHWT-073','Tel Poe Hta','KRN-TSP-007',NULL,0);
`;
	await prisma.$queryRaw`
INSERT INTO TBL_CLINIC (CLN_ID,CLN_NAME,CLN_TSP,EHO_TSP,CLN_POP) VALUES
	 ('BPHWT-076','Baw Pel','KRN-TSP-007',NULL,0),
	 ('BPHWT-078','K law Hta','KRN-TSP-007',NULL,0),
	 ('BPHWT-085','Mae Klaw','KRN-TSP-007',NULL,0),
	 ('BPHWT-088','Htee Tha Blu Hta','KRN-TSP-007',NULL,0),
	 ('BPHWT-091','Kataiti','KRN-TSP-007',NULL,0),
	 ('BPHWT-092','Lay Khaw Hti','KRN-TSP-007',NULL,0),
	 ('BPHWT-093','Lay Poe Htar','KRN-TSP-007',NULL,0),
	 ('BPHWT-094','Ma Htaw','KRN-TSP-007',NULL,0),
	 ('BPHWT-095','Mae Mwel','KRN-TSP-007',NULL,0),
	 ('BPHWT-096','Mae Wai','KRN-TSP-007',NULL,0);
`;
	await prisma.$queryRaw`
INSERT INTO TBL_CLINIC (CLN_ID,CLN_NAME,CLN_TSP,EHO_TSP,CLN_POP) VALUES
	 ('BPHWT-097','Mu Khee','KRN-TSP-007',NULL,0),
	 ('BPHWT-098','Yeh Mu Plaw','KRN-TSP-007',NULL,0),
	 ('BPHWT-132','Naung Tai','KRN-TSP-001',NULL,0),
	 ('BPHWT-133','Mae Sa Mate','KRN-TSP-001',NULL,0),
	 ('BPHWT-134','Noh Kwee','KRN-TSP-001',NULL,0),
	 ('BPHWT-135','Noh Maw Pu','KRN-TSP-003',NULL,0),
	 ('BPHWT-174','East Day Lo','KRN-TSP-005',NULL,0),
	 ('BPHWT-175','East K lay Wah','KRN-TSP-005',NULL,0),
	 ('BPHWT-176','Kaw Thay Der','BGO-TSP-002',NULL,0),
	 ('BPHWT-177','West Day Lo','KRN-TSP-005',NULL,0);
`;
	await prisma.$queryRaw`
INSERT INTO TBL_CLINIC (CLN_ID,CLN_NAME,CLN_TSP,EHO_TSP,CLN_POP) VALUES
	 ('BPHWT-178','West K lay Wah','KRN-TSP-005',NULL,0),
	 ('BPHWT-179','Htee Pa Doh Hta','KRN-TSP-006',NULL,0),
	 ('BPHWT-180','Kya Khat Chaung','MON-TSP-003',NULL,0),
	 ('BPHWT-181','Kyaut Phyar','MON-TSP-004',NULL,0),
	 ('BPHWT-182','Kyoe Wine','MON-TSP-003',NULL,0),
	 ('BPHWT-183','Pa Ya Raw','MON-TSP-003',NULL,0),
	 ('BPHWT-184','Ta Gay Laung','KRN-TSP-006',NULL,0),
	 ('BPHWT-185','Tar O Khee','MON-TSP-003',NULL,0),
	 ('CHDN-001','Daw Well Raw','KYA-TSP-005',NULL,0),
	 ('CHDN-002','Daw Hso Hsah(Daw Ei Zar)','KYA-TSP-005',NULL,0);
`;
	await prisma.$queryRaw`
INSERT INTO TBL_CLINIC (CLN_ID,CLN_NAME,CLN_TSP,EHO_TSP,CLN_POP) VALUES
	 ('CHDN-003','Daw Sae','KYA-TSP-006',NULL,0),
	 ('CHDN-004','Daw Ta Char (Pa O)','KYA-TSP-006',NULL,0),
	 ('CHDN-005','Hwarrisuplai','KYA-TSP-006',NULL,0),
	 ('CHDN-006','Thar Yu','KYA-TSP-006',NULL,0),
	 ('CHDN-007','Daw Pet Tu','KYA-TSP-002',NULL,0),
	 ('CHDN-008','Htee Thae Kloe','KYA-TSP-002',NULL,0),
	 ('CHDN-009','Loi Nan Pha','KYA-TSP-002',NULL,0),
	 ('CHDN-010','Saung Du','KYA-TSP-002',NULL,0),
	 ('CHDN-011','Kyae Ka Dout (new)','KYA-TSP-002',NULL,0),
	 ('CHDN-012','Thit Kyate','KYA-TSP-002',NULL,0);
`;
	await prisma.$queryRaw`
INSERT INTO TBL_CLINIC (CLN_ID,CLN_NAME,CLN_TSP,EHO_TSP,CLN_POP) VALUES
	 ('CHDN-013','Salaung','KYA-TSP-002',NULL,0),
	 ('CHDN-014','Htee War Kaw','KYA-TSP-004',NULL,0),
	 ('CHDN-015','Si Mi Day','KYA-TSP-004',NULL,0),
	 ('CHDN-016','Ree Kee Bu','KYA-TSP-004',NULL,0),
	 ('CHDN-017','Daw Lar Saw','KYA-TSP-004',NULL,0),
	 ('CHDN-018','Han Li','KYA-TSP-004',NULL,0),
	 ('CHDN-019','Daw Ta Kleh','KYA-TSP-004',NULL,0),
	 ('CHDN-020','Ka To Kee','KYA-TSP-003',NULL,0),
	 ('CHDN-021','Poe Bu Kho','KYA-TSP-003',NULL,0),
	 ('CHDN-022','Pa Hooe','KYA-TSP-003',NULL,0);
`;
	await prisma.$queryRaw`
INSERT INTO TBL_CLINIC (CLN_ID,CLN_NAME,CLN_TSP,EHO_TSP,CLN_POP) VALUES
	 ('CHDN-023','Khae Ma Phyu','KYA-TSP-003',NULL,0),
	 ('CHDN-024','Hoset Shan','KYA-TSP-007',NULL,0),
	 ('CHDN-025','Daw Krao','KYA-TSP-005',NULL,0),
	 ('CHDN-026','Nan Aung Lay','KYA-TSP-005',NULL,0),
	 ('CHDN-027','Htee Sae Kha','KYA-TSP-006',NULL,0),
	 ('CHDN-028','Par Loung','KYA-TSP-006',NULL,0),
	 ('CHDN-029','Hwarry Taung Chay','KYA-TSP-006',NULL,0),
	 ('CHDN-030','Naung Laing','KYA-TSP-006',NULL,0),
	 ('CHDN-031','Pain Chit','KYA-TSP-006',NULL,0),
	 ('CHDN-032','Ri lon Ri Kan','KYA-TSP-006',NULL,0);
`;
	await prisma.$queryRaw`
INSERT INTO TBL_CLINIC (CLN_ID,CLN_NAME,CLN_TSP,EHO_TSP,CLN_POP) VALUES
	 ('CHDN-033','Daw Klaw Du','KYA-TSP-002',NULL,0),
	 ('CHDN-034','Daw Ta Ma Gyi','KYA-TSP-002',NULL,0),
	 ('CHDN-035','Htee Poe Kloe','KYA-TSP-002',NULL,0),
	 ('CHDN-036','Daw Bue Kue','KYA-TSP-002',NULL,0),
	 ('CHDN-037','Daw Taw Kue','KYA-TSP-002',NULL,0),
	 ('CHDN-038','Khu Pra','KYA-TSP-002',NULL,0),
	 ('CHDN-039','Lo Bar Kho','KYA-TSP-002',NULL,0),
	 ('CHDN-040','Lo Pu','KYA-TSP-002',NULL,0),
	 ('CHDN-041','Mya Lae','KYA-TSP-002',NULL,0),
	 ('CHDN-042','Ngan Roe','KYA-TSP-002',NULL,0);
`;
	await prisma.$queryRaw`
INSERT INTO TBL_CLINIC (CLN_ID,CLN_NAME,CLN_TSP,EHO_TSP,CLN_POP) VALUES
	 ('CHDN-043','Pan Pet','KYA-TSP-002',NULL,0),
	 ('CHDN-044','Saung Du Lar','KYA-TSP-002',NULL,0),
	 ('CHDN-045','Sin Taung','KYA-TSP-002',NULL,0),
	 ('CHDN-046','War Ban Blo','KYA-TSP-002',NULL,0),
	 ('CHDN-047','War Thaw Kho','KYA-TSP-002',NULL,0),
	 ('CHDN-048','A Leh Chaung','KYA-TSP-002',NULL,0),
	 ('CHDN-049','Ka Htan','KYA-TSP-002',NULL,0),
	 ('CHDN-050','Ka San','KYA-TSP-002',NULL,0),
	 ('CHDN-051','Lay Du Khoung','KYA-TSP-002',NULL,0),
	 ('CHDN-052','Lwel Paul','KYA-TSP-002',NULL,0);
`;
	await prisma.$queryRaw`
INSERT INTO TBL_CLINIC (CLN_ID,CLN_NAME,CLN_TSP,EHO_TSP,CLN_POP) VALUES
	 ('CHDN-053','Mg Blout','KYA-TSP-002',NULL,0),
	 ('CHDN-054','Nan Htwee','KYA-TSP-002',NULL,0),
	 ('CHDN-055','Ngwe Taung','KYA-TSP-002',NULL,0),
	 ('CHDN-056','See Bue (N)','KYA-TSP-002',NULL,0),
	 ('CHDN-057','See Bue (S)','KYA-TSP-002',NULL,0),
	 ('CHDN-058','Sein Khon','KYA-TSP-002',NULL,0),
	 ('CHDN-059','Shwe Nan Kalay','KYA-TSP-002',NULL,0),
	 ('CHDN-060','Taung Myint','KYA-TSP-002',NULL,0),
	 ('CHDN-061','Hoyar','KYA-TSP-004',NULL,0),
	 ('CHDN-062','Muso','KYA-TSP-004',NULL,0);
`;
	await prisma.$queryRaw`
INSERT INTO TBL_CLINIC (CLN_ID,CLN_NAME,CLN_TSP,EHO_TSP,CLN_POP) VALUES
	 ('CHDN-063','Daw Raw Khu','KYA-TSP-004',NULL,0),
	 ('CHDN-064','Doe Prae','KYA-TSP-004',NULL,0),
	 ('CHDN-065','Htee Paw So','KYA-TSP-004',NULL,0),
	 ('CHDN-066','Kay Kaw','KYA-TSP-004',NULL,0),
	 ('CHDN-067','Kha Bel','KYA-TSP-004',NULL,0),
	 ('CHDN-068','Macrao Shi','KYA-TSP-004',NULL,0),
	 ('CHDN-069','Tho Thi Poe','KYA-TSP-004',NULL,0),
	 ('CHDN-070','Ta Law Zar','KYA-TSP-001',NULL,0),
	 ('CHDN-071','Taw Khu','KYA-TSP-001',NULL,0),
	 ('CHDN-072','Saw Lon','KYA-TSP-001',NULL,0);
`;
	await prisma.$queryRaw`
INSERT INTO TBL_CLINIC (CLN_ID,CLN_NAME,CLN_TSP,EHO_TSP,CLN_POP) VALUES
	 ('CHDN-073','Hway Poun Laung','KYA-TSP-007',NULL,0),
	 ('CHDN-074','Ka Yel Kee','KYA-TSP-003',NULL,0),
	 ('CHDN-075','Kwar Kee','KYA-TSP-003',NULL,0),
	 ('CHDN-076','Pa Haw Kho','KYA-TSP-003',NULL,0),
	 ('CHDN-077','Yay Pu','KYA-TSP-003',NULL,0),
	 ('CHDN-078','Hojit','KYA-TSP-007',NULL,0),
	 ('CHDN-079','Pan Tain','KYA-TSP-007',NULL,0),
	 ('ICD-001','YaungNiThit','KCH-TSP-001',NULL,0),
	 ('ICD-002','BTD Clinic','AYA-TSP-001',NULL,0),
	 ('ICD-003','BTD Sub-Clinic','AYA-TSP-001',NULL,0);
`;
	await prisma.$queryRaw`
INSERT INTO TBL_CLINIC (CLN_ID,CLN_NAME,CLN_TSP,EHO_TSP,CLN_POP) VALUES
	 ('ICD-004','BTD Main-Clinic','AYA-TSP-001',NULL,0),
	 ('ICD-005','ENDO-Clinic','SGN-TSP-002',NULL,0),
	 ('ICD-006','U Yin Su Clinic','NPT-TSP-001',NULL,0),
	 ('ICD-007','Yae Sin Clinic','NPT-TSP-002',NULL,0),
	 ('ICD-008','YMCA Clinic','SHN-TSP-001',NULL,0),
	 ('KCHBP-004','Kachin(BP)(Shing Bwi Yang)','KCH-TSP-006',NULL,0),
	 ('KCHBP-005','Kachin(BP)(Injangyang)','KCH-TSP-002',NULL,0),
	 ('KCHBP-006','Kachin(BP)(Myitkyina)','KCH-TSP-007',NULL,0),
	 ('KCHBP-007','Kachin(BP)(Bhamo)','KCH-TSP-008',NULL,0),
	 ('TWG-245','Ka Net Htee Doe','KRN-TSP-005',NULL,0);
`;
	await prisma.$queryRaw`
INSERT INTO TBL_CLINIC (CLN_ID,CLN_NAME,CLN_TSP,EHO_TSP,CLN_POP) VALUES
	 ('KDHW-171','Ta U Ni','MON-TSP-003','MON-TSP-003',0),
	 ('KDHW-173','Klu Gyi','KRN-TSP-006',NULL,0),
	 ('KDHW-175','Ei Hae','KRN-TSP-006',NULL,0),
	 ('KDHW-176','Nant Sin','MON-TSP-004',NULL,0),
	 ('KDHW-177','Wor Pu','MON-TSP-005',NULL,0),
	 ('KDHW-178','Kyaw Kay Hkee','KRN-TSP-006',NULL,0),
	 ('KDHW-179','Ywar Thit/Tha Wor Thaw','MON-TSP-004',NULL,0),
	 ('KDHW-174','Noh Naw Wah','NULL',NULL,0),
	 ('KCRT-011','Bhamo Care Center','KCH-TSP-008',NULL,0),
	 ('KCRT-012','St.Vincent Depaul Burial Service Centre','KCH-TSP-008',NULL,0);
`;
	await prisma.$queryRaw`
INSERT INTO TBL_CLINIC (CLN_ID,CLN_NAME,CLN_TSP,EHO_TSP,CLN_POP) VALUES
	 ('KCRT-013','Yesu Shwe Nalone Taw Care Center','KCH-TSP-012',NULL,0),
	 ('KCRT-014','Dawhpum Yang Clinic','KCH-TSP-012',NULL,0),
	 ('KCRT-015','Shwegu Care Center','KCH-TSP-011',NULL,0),
	 ('KCRT-016','Nant Mun Care Center','KCH-TSP-009',NULL,0),
	 ('KCRT-017','Chaung Wa Care Center','KCH-TSP-009',NULL,0),
	 ('KCRT-018','Mohnyin Care Center','KCH-TSP-009',NULL,0),
	 ('KCRT-019','Lisu Christian Church Care Center','KCH-TSP-007',NULL,0),
	 ('KCRT-020','St.Columban Covid -19 Care Center','KCH-TSP-007',NULL,0),
	 ('KCRT-021','Hanson Baptist Care Center','KCH-TSP-007',NULL,0),
	 ('KDG-209','Nhkawng Pa Dabang camp clinic','KCH-TSP-012',NULL,0);
`;
	await prisma.$queryRaw`
INSERT INTO TBL_CLINIC (CLN_ID,CLN_NAME,CLN_TSP,EHO_TSP,CLN_POP) VALUES
	 ('KDG-210','Pa Kahtawng Dabang camp cinic','KCH-TSP-012',NULL,0),
	 ('KDG-211','Lana Zup Ja Dabang camp clinic','KCH-TSP-014',NULL,0),
	 ('KDG-212','Bum Tsit Pa Dabang camp clinic','KCH-TSP-014',NULL,0),
	 ('KDG-213','Salang Yang Dabang camp clinic','KCH-TSP-001',NULL,0),
	 ('KDG-214','N Dup Yang Dabang camp clinic','KCH-TSP-001',NULL,0),
	 ('KDHW-001','Lay Taung Ku','KRN-TSP-003','KRN-TSP-010',0),
	 ('KDHW-002','Win Ka','KRN-TSP-002','KRN-TSP-012',0),
	 ('KDHW-003','Dawna Seven1','KRN-TSP-003','KRN-TSP-010',0),
	 ('KDHW-004','Dawna Seven2','KRN-TSP-003','KRN-TSP-010',0),
	 ('KDHW-005','Htee Hpa Htaw','KRN-TSP-003','KRN-TSP-013',0);
`;
	await prisma.$queryRaw`
INSERT INTO TBL_CLINIC (CLN_ID,CLN_NAME,CLN_TSP,EHO_TSP,CLN_POP) VALUES
	 ('KDHW-006','Htee Thaw Kheh Hta','KRN-TSP-003','KRN-TSP-008',0),
	 ('KDHW-007','Htee Yoe Khee','KRN-TSP-003','KRN-TSP-008',0),
	 ('KDHW-009','Ka Li Hkee','KRN-TSP-003','KRN-TSP-008',0),
	 ('KDHW-017','Maw','KRN-TSP-003','KRN-TSP-008',0),
	 ('KDHW-018','Meh Ka Tha','KRN-TSP-003','KRN-TSP-008',0),
	 ('KDHW-019','Meh Pra','KRN-TSP-003','KRN-TSP-008',0),
	 ('KDHW-028','Htee Per','KRN-TSP-001','KRN-TSP-014',0),
	 ('KDHW-030','Maw Per Koh/Kler Day(Lay Wah)','KRN-TSP-001','KRN-TSP-011',0),
	 ('KDHW-031','Ler Per Her/Klay Poe Kloe','KRN-TSP-001','KRN-TSP-011',0),
	 ('KDHW-034','Naw Ter Hkee','KRN-TSP-001','KRN-TSP-014',0);
`;
	await prisma.$queryRaw`
INSERT INTO TBL_CLINIC (CLN_ID,CLN_NAME,CLN_TSP,EHO_TSP,CLN_POP) VALUES
	 ('KDHW-035','Ta Moh Kloh','KRN-TSP-001','KRN-TSP-014',0),
	 ('KDHW-041','Baw Way Hta','KRN-TSP-004','KRN-TSP-010',0),
	 ('KDHW-043','Hpaw Bu La Hta','KRN-TSP-004','KRN-TSP-010',0),
	 ('KDHW-050','Maw Poh Kloh','KRN-TSP-004','KRN-TSP-010',0),
	 ('KDHW-051','Meh Ka Neh','KRN-TSP-004','KRN-TSP-010',0),
	 ('KDHW-052','Nya Lee Ah Hta','KRN-TSP-004','KRN-TSP-009',0),
	 ('KDHW-053','Oo Kray Hkee','KRN-TSP-004','KRN-TSP-010',0),
	 ('KDHW-059','Ei Ben','KRN-TSP-002','KRN-TSP-012',0),
	 ('KDHW-061','Htee Gu Thaw','KRN-TSP-002','KRN-TSP-012',0),
	 ('KDHW-062','Ka Toh Hta','KRN-TSP-002','KRN-TSP-010',0);
`;
	await prisma.$queryRaw`
INSERT INTO TBL_CLINIC (CLN_ID,CLN_NAME,CLN_TSP,EHO_TSP,CLN_POP) VALUES
	 ('KDHW-063','Kaw Nwet','KRN-TSP-002','KRN-TSP-010',0),
	 ('KDHW-064','Tha Lewl Taw','KRN-TSP-002','KRN-TSP-012',0),
	 ('KDHW-065','Ta Dan Kyi','KRN-TSP-002','KRN-TSP-012',0),
	 ('KDHW-066','Tha Ya Koh','KRN-TSP-002','KRN-TSP-009',0),
	 ('KDHW-067','Toh Kaw Koh','KRN-TSP-002','KRN-TSP-009',0),
	 ('KDHW-068','Dawna Seven3','KRN-TSP-003','KRN-TSP-008',0),
	 ('KDHW-070','Lay Wah','KRN-TSP-001','KRN-TSP-011',0),
	 ('KDHW-071','Day Bu Noh','KRN-TSP-007','KRN-TSP-016',0),
	 ('KDHW-072','Naw Yoe Hta','KRN-TSP-007','KRN-TSP-016',0),
	 ('KDHW-074','Htee Haw Hta','KRN-TSP-007','KRN-TSP-016',0);
`;
	await prisma.$queryRaw`
INSERT INTO TBL_CLINIC (CLN_ID,CLN_NAME,CLN_TSP,EHO_TSP,CLN_POP) VALUES
	 ('KDHW-075','Keh Pa','KRN-TSP-007','KRN-TSP-016',0),
	 ('KDHW-077','Ta Oh Der','KRN-TSP-007','KRN-TSP-016',0),
	 ('KDHW-079','Tha Thwe Der','KRN-TSP-007','KRN-TSP-017',0),
	 ('KDHW-080','Toe Thay Der','KRN-TSP-007','KRN-TSP-016',0),
	 ('KDHW-081','Ka Na Der','KRN-TSP-007','KRN-TSP-017',0),
	 ('KDHW-082','Khaw Pu','KRN-TSP-007','KRN-TSP-017',0),
	 ('KDHW-083','Ei Tu Ta','KRN-TSP-007','KRN-TSP-017',0),
	 ('KDHW-084','Kyaw Pa','KRN-TSP-007','KRN-TSP-017',0),
	 ('KDHW-086','Wah Ka Der','KRN-TSP-007','KRN-TSP-018',0),
	 ('KDHW-087','Ma Lay Ler','KRN-TSP-007','KRN-TSP-018',0);
`;
	await prisma.$queryRaw`
INSERT INTO TBL_CLINIC (CLN_ID,CLN_NAME,CLN_TSP,EHO_TSP,CLN_POP) VALUES
	 ('KDHW-089','Kay Pu','KRN-TSP-007','KRN-TSP-016',0),
	 ('KDHW-090','Mae Plet Wah Khee','KRN-TSP-004','KRN-TSP-009',0),
	 ('KDHW-092','Lay Kaw Hti','KRN-TSP-007',NULL,0),
	 ('KDHW-097','Mu Khee','KRN-TSP-007',NULL,0),
	 ('KDHW-098','Yeh Mu Pa law','KRN-TSP-007',NULL,0),
	 ('KDHW-099','Ohm Na Pin','KRN-TSP-003','KRN-TSP-012',0),
	 ('KDHW-100','Paing KaLar Do','KRN-TSP-003','KRN-TSP-010',0),
	 ('KDHW-101','Lay Phar Taw','KRN-TSP-003','KRN-TSP-008',0),
	 ('KDHW-102','Kwee Law Ploe','KRN-TSP-001','KRN-TSP-011',0),
	 ('KDHW-103','Ka Law Waw','KRN-TSP-004','KRN-TSP-010',0);
`;
	await prisma.$queryRaw`
INSERT INTO TBL_CLINIC (CLN_ID,CLN_NAME,CLN_TSP,EHO_TSP,CLN_POP) VALUES
	 ('KDHW-104','Tha Khaw Thar/ Tha Waw Thaw','KRN-TSP-004','KRN-TSP-010',0),
	 ('KDHW-105','Ta Eain Shay','KRN-TSP-003','KRN-TSP-010',0),
	 ('KDHW-106','Loh Boe','KRN-TSP-004','KRN-TSP-009',0),
	 ('KDHW-107','Yan Aung/Htoo Lu','BGO-TSP-001','KRN-TSP-015',0),
	 ('KDHW-108','Ker Gaw','KRN-TSP-004','KRN-TSP-009',0),
	 ('KDHW-109','Htee Thel Lel','KRN-TSP-004','KRN-TSP-010',0),
	 ('KDHW-110','A Paung','KRN-TSP-001','KRN-TSP-014',0),
	 ('KDHW-111','Htee Ka Haw','KRN-TSP-001','KRN-TSP-011',0),
	 ('KDHW-112','Ta Mae Kee','MON-TSP-003','KRN-TSP-006',0),
	 ('KDHW-113','Gaw Htee Kee','MON-TSP-003','MON-TSP-003',0);
`;
	await prisma.$queryRaw`
INSERT INTO TBL_CLINIC (CLN_ID,CLN_NAME,CLN_TSP,EHO_TSP,CLN_POP) VALUES
	 ('KDHW-114','Yoe Kalar','KRN-TSP-006','MON-TSP-003',0),
	 ('KDHW-115','Kaw Hie','MON-TSP-003','KRN-TSP-006',0),
	 ('KDHW-116','Lay Ger Kler','KRN-TSP-006','KRN-TSP-006',0),
	 ('KDHW-117','Taw Ta Htu/Hoe Hkee','KRN-TSP-005','KRN-TSP-020',0),
	 ('KDHW-118','Shoe Koh/Htee Tha Saw','KRN-TSP-005','KRN-TSP-020',0),
	 ('KDHW-119','Htee Mu Hta','BGO-TSP-002','KRN-TSP-025',0),
	 ('KDHW-120','Kaw Mu Der','BGO-TSP-001','KRN-TSP-015',0),
	 ('KDHW-122','Nwe Lay Koh','BGO-TSP-002','KRN-TSP-025',0),
	 ('KDHW-123','Kaser Doh','TNT-TSP-001','TNT-TSP-008',0),
	 ('KDHW-125','Amlar Hta','TNT-TSP-001','TNT-TSP-007',0);
`;
	await prisma.$queryRaw`
INSERT INTO TBL_CLINIC (CLN_ID,CLN_NAME,CLN_TSP,EHO_TSP,CLN_POP) VALUES
	 ('KDHW-126','Klaid Tode','MON-TSP-001','KRN-TSP-013',0),
	 ('KDHW-128','Htaw Ta Htu','KRN-TSP-005','KRN-TSP-019',0),
	 ('KDHW-129','Hta Law','KRN-TSP-004','KRN-TSP-009',0),
	 ('KDHW-160','Kaw Thoolei Long Term Care Hospital','KRN-TSP-001','KRN-TSP-011',0),
	 ('KDHW-161','Htee Tha Blut Hta','KRN-TSP-001','KRN-TSP-011',0),
	 ('KDHW-166','Lay Kay Kaw','KRN-TSP-004','KRN-TSP-010',0),
	 ('KDHW-168','Kwee Ka Saw Si','KRN-TSP-003','KRN-TSP-013',0),
	 ('KDHW-170','Naw Yo Hta/Thaw Tu Hkee','KRN-TSP-007','KRN-TSP-016',0),
	 ('KDHW-900','Kawkareik township health office','KRN-TSP-002',NULL,0),
	 ('KDHW-901','Myawaddy township health office','KRN-TSP-004',NULL,0);
`;
	await prisma.$queryRaw`
INSERT INTO TBL_CLINIC (CLN_ID,CLN_NAME,CLN_TSP,EHO_TSP,CLN_POP) VALUES
	 ('KDHW-902','Hlaing Bwe township health office','KRN-TSP-001',NULL,0),
	 ('KDHW-999','Hpa-an VTHC','KRN-TSP-006',NULL,0),
	 ('KEHOC-190','Lay Wah Plow','KRN-TSP-003',NULL,0),
	 ('KEHOC-191','Kyaing Doe','KRN-TSP-003',NULL,0),
	 ('KEHOC-192','Htee Hta Baung','KRN-TSP-003',NULL,0),
	 ('KEHOC-193','Mi Ka Thit','MON-TSP-006',NULL,0),
	 ('KEHOC-194','Ta Kwee Htoo','KRN-TSP-004',NULL,0),
	 ('KEHOC-195','Lu Baw','KRN-TSP-004',NULL,0),
	 ('KEHOC-196','Kyauk Ket','KRN-TSP-004',NULL,0),
	 ('KEHOC-197','P Lu lay','KRN-TSP-004',NULL,0);
`;
	await prisma.$queryRaw`
INSERT INTO TBL_CLINIC (CLN_ID,CLN_NAME,CLN_TSP,EHO_TSP,CLN_POP) VALUES
	 ('KEHOC-198','Htee Thi Mu Lay','KRN-TSP-006',NULL,0),
	 ('KEHOC-199','Ler Ka Sah','MON-TSP-003',NULL,0),
	 ('KEHOC-200','Nwa Lay Koh','BGO-TSP-003',NULL,0),
	 ('KEHOC-201','Saw Ka Daw Hta','TNT-TSP-004',NULL,0),
	 ('KEHOC-202','Bu Thaw Plaw','TNT-TSP-004',NULL,0),
	 ('KEHOC-203','Htoh Kaw Koe','KRN-TSP-002',NULL,0),
	 ('KEHOC-204','Wally TC','KRN-TSP-004',NULL,0),
	 ('KEHOC-207','Kwee Kyel','KRN-TSP-001',NULL,0),
	 ('KEHOC-208','Mae Ta Raw','KRN-TSP-003',NULL,0),
	 ('KrBC-001','KrBC Hospital','YGN-TSP-001',NULL,0);
`;
	await prisma.$queryRaw`
INSERT INTO TBL_CLINIC (CLN_ID,CLN_NAME,CLN_TSP,EHO_TSP,CLN_POP) VALUES
	 ('KrBC-002','DMKBA Covid center','TNT-TSP-001',NULL,0),
	 ('KrBC-003','PMA Covid center','AYA-TSP-002',NULL,0),
	 ('KrBC-004','Hinthada Covid center','AYA-TSP-008',NULL,0),
	 ('KrBC-005','DMKBA Covid center 2','TNT-TSP-001',NULL,0),
	 ('LTLHC-001','Loi Tai Li Referral Center','SHN-TSP-006',NULL,0),
	 ('LTLHC-002','Ho Kaw VTHC','SHN-TSP-006',NULL,0),
	 ('LTLHC-003','Ho Pong VTHC','SHN-TSP-009',NULL,0),
	 ('LTLHC-004','Nar Keng VTHC','SHN-TSP-006',NULL,0),
	 ('LTLHC-005','Maing Khay VTHC','SHN-TSP-012',NULL,0),
	 ('LTLHC-999','Loi Tai Li Head Office','SHN-TSP-006',NULL,0);
`;
	await prisma.$queryRaw`
INSERT INTO TBL_CLINIC (CLN_ID,CLN_NAME,CLN_TSP,EHO_TSP,CLN_POP) VALUES
	 ('MNHC-001','Planing Japan','KRN-TSP-003',NULL,0),
	 ('MNHC-002','Gue Bole','KRN-TSP-003',NULL,0),
	 ('MNHC-003','Jhoe Ha Plu','KRN-TSP-003',NULL,0),
	 ('MNHC-004','Ta Deine','KRN-TSP-003',NULL,0),
	 ('MNHC-005','Ha Eain Gu','KRN-TSP-003',NULL,0),
	 ('MNHC-006','Halokhani','KRN-TSP-003',NULL,0),
	 ('MNHC-007','Bala Don Bhake','KRN-TSP-003',NULL,0),
	 ('MNHC-008','Chare Deik','MON-TSP-001',NULL,0),
	 ('MNHC-009','Tmoah Kaparng','MON-TSP-001',NULL,0),
	 ('MNHC-010','Panag Bein','MON-TSP-001',NULL,0);
`;
	await prisma.$queryRaw`
INSERT INTO TBL_CLINIC (CLN_ID,CLN_NAME,CLN_TSP,EHO_TSP,CLN_POP) VALUES
	 ('MNHC-011','Jhoe Kha Prout','MON-TSP-001',NULL,0),
	 ('MNHC-012','Soug Wona Phoone','MON-TSP-001',NULL,0),
	 ('MNHC-013','Wge Zin','MON-TSP-001',NULL,0),
	 ('MNHC-014','Pla Tharao','TNT-TSP-005',NULL,0),
	 ('MNHC-015','Maroah Chai','TNT-TSP-005',NULL,0),
	 ('MNHC-016','Taw Lawee','TNT-TSP-005',NULL,0),
	 ('MNHC-017','Wang Nike','TNT-TSP-005',NULL,0),
	 ('MNHC-018','Krein Baing','TNT-TSP-005',NULL,0),
	 ('MNHC-019','Palaing Tamoh','KRN-TSP-002',NULL,0),
	 ('MNHC-020','Koh Tangik','KRN-TSP-002',NULL,0);
`;
	await prisma.$queryRaw`
INSERT INTO TBL_CLINIC (CLN_ID,CLN_NAME,CLN_TSP,EHO_TSP,CLN_POP) VALUES
	 ('MNHC-021','Koh Dine','KRN-TSP-002',NULL,0),
	 ('MNHC-022','Koh Palaing','KRN-TSP-002',NULL,0),
	 ('KDHW-127','Toh Lwee Wah','BGO-TSP-002','KRN-TSP-019',0),
	 ('KDHW-130','Naw Ta Ya','KRN-TSP-002','KRN-TSP-009',0),
	 ('SBPHWT-236','Kaung san','SHN-TSP-004',NULL,0),
	 ('SBPHWT-237','Wan Lao','SHN-TSP-006',NULL,0),
	 ('KCHBP-001','Kachin(BP)(Sumprabum)','KCH-TSP-001',NULL,0),
	 ('KCHBP-002','Kachin(BP)(Hpakant)','KCH-TSP-003',NULL,0),
	 ('KCHBP-003','Kachin(BP)( Tanai)','KCH-TSP-004',NULL,0),
	 ('KCHBP-008','Man Pang','KCH-TSP-003',NULL,0);
`;
	await prisma.$queryRaw`
INSERT INTO TBL_CLINIC (CLN_ID,CLN_NAME,CLN_TSP,EHO_TSP,CLN_POP) VALUES
	 ('KCHBP-009','Pa Dauk Myaing(Pa La Na)-II','KCH-TSP-007',NULL,0),
	 ('KCHBP-010','San Pya ','KCH-TSP-003',NULL,0),
	 ('KCHBP-022','Kachin(BP)(Puta-O)','KCH-TSP-013',NULL,0),
	 ('KCHBP-231','Wa Ra Zup clinic','KCH-TSP-003',NULL,0),
	 ('KCHBP-232','Dum Bang clinic','KCH-TSP-003',NULL,0),
	 ('KCHBP-233','Mai Htawng clinic','KCH-TSP-001',NULL,0),
	 ('KCHBP-234','Hka garan Yang Clinic','KCH-TSP-001',NULL,0),
	 ('KCHBP-235','Kachin(BP)(Waing Maw)','KCH-TSP-005',NULL,0),
	 ('KDHW-124','Mae Wah','TNT-TSP-004','TNT-TSP-009',0),
	 ('KDHW-162','Nel Soe','TNT-TSP-004','KRN-TSP-024',0);
`;
	await prisma.$queryRaw`
INSERT INTO TBL_CLINIC (CLN_ID,CLN_NAME,CLN_TSP,EHO_TSP,CLN_POP) VALUES
	 ('KDHW-169','Kyauk Khet','KRN-TSP-004','KRN-TSP-010',0),
	 ('KDHW-172','Htee Moo Klo','BGO-TSP-002','KRN-TSP-019',0),
	 ('KDHW-248','Win Ka Secondary Care Hospital','KRN-TSP-002',NULL,0),
	 ('KEHOC-249','Lan Pan','KRN-TSP-003',NULL,0),
	 ('NTC-01','NaeThitClinic1','YGN-TSP-050',NULL,0),
	 ('NTC-02','NaeThitClinic2','YGN-TSP-050',NULL,0),
	 ('NTC-03','TeleHealth(EqualHealth)','THL-TSP-002',NULL,0),
	 ('NTC-05','BKKee Clinic','YGN-TSP-050',NULL,0),
	 ('KDHW-246','Kyaw Kay Hta','KRN-TSP-001',NULL,0),
	 ('KEHOC-247','Hue Mu Dar','KRN-TSP-005',NULL,0);
`;
	await prisma.$queryRaw`
INSERT INTO TBL_CLINIC (CLN_ID,CLN_NAME,CLN_TSP,EHO_TSP,CLN_POP) VALUES
	 ('KDHW-250','Ler Gaw','KRN-TSP-004','KRN-TSP-004',0),
	 ('KDHW-251','Ma Reh Hta','MON-TSP-001','MON-TSP-001',0),
	 ('TWG-252','Trinity','KRN-TSP-005','KRN-TSP-005',0),
	 ('TWG-253','St Gorge','KRN-TSP-005','KRN-TSP-005',0),
	 ('KDHW-316','Ta U Ni','MON-TSP-003','MON-TSP-003',0),
	 ('KDHW-317','Kaw Yu Kaw Swae','KRN-TSP-005','KRN-TSP-019',0),
	 ('KDHW-318','Ka Mar Day','KRN-TSP-005','KRN-TSP-020',0),
	 ('KDHW-319','Ni Tha Blay','KRN-TSP-005','KRN-TSP-020',0),
	 ('KDHW-320','Hsa Thaw Thi','KRN-TSP-005','KRN-TSP-020',0),
	 ('KDHW-321','Law Mu Thaw','BGO-TSP-003','KRN-TSP-025',0);
`;
	await prisma.$queryRaw`
INSERT INTO TBL_CLINIC (CLN_ID,CLN_NAME,CLN_TSP,EHO_TSP,CLN_POP) VALUES
	 ('KDHW-254','Mae Praw Hta','BGO-TSP-001','BGO-TSP-001',0),
	 ('MNHC-023','Koh Tar','KRN-TSP-002',NULL,0),
	 ('MNHC-024','Laing','KRN-TSP-002',NULL,0),
	 ('MNHC-025','Yit Chaung','MON-TSP-001',NULL,0),
	 ('MNHC-026','Abroing','MON-TSP-001',NULL,0),
	 ('MNHC-027','Hdomapala','MON-TSP-001',NULL,0),
	 ('MNHC-028','Phalarn Pai Krein','MON-TSP-001',NULL,0),
	 ('MNHC-029','Baing','MON-TSP-001',NULL,0),
	 ('MNHC-030','Naingoh','MON-TSP-001',NULL,0),
	 ('MNHC-031','Ga Nee','MON-TSP-001',NULL,0);
`;
	await prisma.$queryRaw`
INSERT INTO TBL_CLINIC (CLN_ID,CLN_NAME,CLN_TSP,EHO_TSP,CLN_POP) VALUES
	 ('MNHC-032','Koh Eang Htaw','KRN-TSP-003',NULL,0),
	 ('MNHC-033','Qwake Kweak','KRN-TSP-003',NULL,0),
	 ('MNHC-034','Wge Klong','KRN-TSP-003',NULL,0),
	 ('MNHC-035','Kun Pa Daw','KRN-TSP-003',NULL,0),
	 ('MNHC-036','Mi Prang 1','KRN-TSP-003',NULL,0),
	 ('MNHC-037','Wang Sapoe','KRN-TSP-003',NULL,0),
	 ('MNHC-038','Line Ga Nee','KRN-TSP-003',NULL,0),
	 ('MNHC-039','Klop Priat','KRN-TSP-003',NULL,0),
	 ('MNHC-040','Snik Wa','KRN-TSP-003',NULL,0),
	 ('MNHC-041','Kaw Dune Mring','KRN-TSP-003',NULL,0);
`;
	await prisma.$queryRaw`
INSERT INTO TBL_CLINIC (CLN_ID,CLN_NAME,CLN_TSP,EHO_TSP,CLN_POP) VALUES
	 ('MNHC-042','Central','MON-TSP-001',NULL,0),
	 ('MNHC-043','Htee Paw Klo','KRN-TSP-003',NULL,0),
	 ('MNHC-044','Wge Zin TC','MON-TSP-001',NULL,0),
	 ('MNHC-045','Taung Pauk','KRN-TSP-003',NULL,0),
	 ('MNHC-046','Nyi Sar','MON-TSP-001',NULL,0),
	 ('MNHC-047','Lope Dein','MON-TSP-001',NULL,0),
	 ('MNHC-048','Ta Moh Ka Omg','KRN-TSP-003',NULL,0),
	 ('OTH-888','OtherClinic','OTH-TSP-001',NULL,0),
	 ('SBPHWT-217','Hsan Ha','SHN-TSP-008',NULL,0),
	 ('SBPHWT-218','Wan Hway Long','SHN-TSP-008',NULL,0);
`;
	await prisma.$queryRaw`
INSERT INTO TBL_CLINIC (CLN_ID,CLN_NAME,CLN_TSP,EHO_TSP,CLN_POP) VALUES
	 ('SBPHWT-219','Mong Yum','SHN-TSP-008',NULL,0),
	 ('SBPHWT-220','Mong Khun','SHN-TSP-008',NULL,0),
	 ('SBPHWT-221','Wan Fai','SHN-TSP-006',NULL,0);
`;

	//console.log('Clinic seeded successfully.');
}
