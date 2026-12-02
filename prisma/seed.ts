import { createDelivery } from '@/app/(authenticated)/deliverys/_lib/actions';
import prisma from './client';
import { createAncViewSeeder } from './seeders/createANCViewsSeeder';
import { createPNCViewSeeder } from './seeders/createPNCViewsSeeder';
import { createREGViewSeeder } from './seeders/createREGViewSeeder';
import { tblClinicSeeder } from './seeders/tblClinicSeeder';
import { tblDiagnosisSeeder } from './seeders/tblDiagnosisSeeder';
import { tblDiseaseSeeder } from './seeders/tblDiseaseSeeder';
import { tblDistrictSeeder } from './seeders/tblDistrictSeeder';
import { tblOrgAndProjectSeeder } from './seeders/tblOrgAndPorjectSeeder';
import { tblTownshipSeeder } from './seeders/tblTownshipSeeder';
import { tblVillageProjectOrgSeeder } from './seeders/tblVillageProjectOrgSeeder';
import { tblVillageSeeder } from './seeders/tblVillageSeeder';
import { createDeliveryViewSeeder } from './seeders/createDeliViewsSeeder';
import { createCFRMViewSeeder } from './seeders/createCFRMViewSeeder';
import { createGMViewSeeder } from './seeders/createGMViewSeeder';
import { createFpViewSeeder } from './seeders/createFPViewSeeder';
import { createMEDOPDViewSeeder } from './seeders/createMEDOPDViewSeeder';
import { createSURGOPDViewSeeder } from './seeders/createSurgopdViewSeeder';
import { createIPDViewSeeder } from './seeders/createIPDViewSeeder';
import { createRHViewSeeder } from './seeders/createRHViewSeeder';

async function main() {
  // Seed roles
  const roles = ['super-admin', 'admin', 'user', 'guest'];

  for (const role of roles) {
    await prisma.role.upsert({
      where: { name: role },
      update: {},
      create: { name: role },
    });
  }
  //console.log('Roles seeded successfully.');
}

async function userCreate() {
  // Seed a user
  await prisma.user.create({
    data: {
      userId: 3,
      userFullName: 'Saw Eh Khu',
      userOrg: null,
      userName: 'ehkhu',
      userType: null,
      userPassword:
        '$2a$10$rsRojUsS5Lkc62PXI98vw.g1pWwT5n/m.8eukmAv5kjHGiPpeOX9e',
      createdBy: null,
      createdDate: null,
      userStatus: 1,
      userSalt: null,
      userExpired: null,
      userCln: null,
      roleId: 1,
    },
  });
  //console.log('User seeded successfully.');
}

async function runSeed() {
  try {
    // await main(); // Seed roles
    // await userCreate(); // Seed user
    // await tblDiseaseSeeder(); // seed disease
    // await tblDiagnosisSeeder();
    // await tblDistrictSeeder();
    // await tblTownshipSeeder();
    // await tblVillageSeeder();
    // await tblClinicSeeder();
    // await tblVillageProjectOrgSeeder();
    // await tblOrgAndProjectSeeder();
    await createAncViewSeeder();
    await createPNCViewSeeder();
    await createDeliveryViewSeeder();
    await createCFRMViewSeeder();
    await createGMViewSeeder();
    await createFpViewSeeder();
    await createREGViewSeeder();
    await createMEDOPDViewSeeder();
    await createSURGOPDViewSeeder();
    await createIPDViewSeeder();
    await createRHViewSeeder();
  } catch (e) {
    console.error(e);
    process.exit(1); // Exit with failure code if an error occurs
  } finally {
    await prisma.$disconnect(); // Ensure Prisma client is disconnected properly
  }
}

runSeed();
