import prisma from '@/prisma/client';

export async function labService(data: any) {
  //   //console.log('labService data: ', data);
  //   const lab: any = await prisma.lab.findFirst({
  //     where: {
  //       id: data.id,
  //       labOrg: data.labOrg,
  //       labSsource: data.labSsource,
  //     },
  //   });
  //   //console.log('labService get: ', lab);
  //   if (!lab) {
  //     delete data.id;
  //     //console.log('labService remove id : ', data);
  //   }
  //console.log('lab data : ', data);
  try {
    await prisma.lab.upsert({
      where: {
        id: data.id,
        labOrg: data.labOrg,
        labSsource: data.labSsource,
      },
      create: data,
      update: data,
    });
  } catch (err) {
    console.error('error lab : ', err);
  }
}
