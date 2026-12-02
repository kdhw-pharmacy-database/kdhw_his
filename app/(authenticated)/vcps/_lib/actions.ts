'use server';

import { unstable_noStore as noStore, revalidatePath } from 'next/cache';

import { customAlphabet } from 'nanoid';

import { getErrorMessage } from '@/lib/handle-error';

import prisma from '@/prisma/client';
import { CreateVillageOrgProjSchema } from './validations';
import { KDHWORGCODE } from '@/lib/constants';

export async function createVillageOrgProj(input: CreateVillageOrgProjSchema) {
  noStore();
  try {
    // Assuming `input` contains the data to create the record
    const {
      // id,
      villageCode,
      // orgCode,
      projCode,
      // tspCode,
      clnCode,
      // vopStatus,
      // vopInsert,
      // vopUpdate,
      // vopRemark,
      // vopVlt,
      // vopInfomx,
      // vopMpop,
      // vopFpop,
      // vopHhold,
    } = input;

    const villageOrgProj = await prisma.villageOrgProj.create({
      data: {
        // id, // Required, though typically auto-incremented by Prisma
        villageCode, // Optional, nullable string
        orgCode: KDHWORGCODE, // Optional, nullable string
        projCode, // Optional, nullable string
        // tspCode, // Optional, nullable string
        clnCode, // Optional, nullable string
        // vopStatus, // Optional, nullable number (defaults to 0 in schema)
        // vopInsert, // Optional, nullable Date
        // vopUpdate, // Optional, nullable Date
        // vopRemark, // Optional, nullable string
        // vopVlt, // Optional, nullable number (defaults to 0 in schema)
        // vopInfomx, // Optional, nullable number (defaults to 0 in schema)
        // vopMpop, // Optional, nullable number
        // vopFpop, // Optional, nullable number
        // vopHhold, // Optional, nullable number
      },
    });

    revalidatePath('/');

    return {
      data: null,
      error: null,
    };
  } catch (err) {
    return {
      data: null,
      error: getErrorMessage(err),
    };
  }
}

export async function updateVillageOrgProj(
  input: CreateVillageOrgProjSchema & { id: number }
) {
  let updateData: any = {
    villageCode: input.villageCode,
    orgCode: KDHWORGCODE,
    projCode: input.projCode,
    // tspCode: input.tspCode,
    clnCode: input.clnCode,
    // vopStatus: input.vopStatus,
    // vopInsert: input.vopInsert,
    // vopUpdate: input.vopUpdate,
    // vopRemark: input.vopRemark,
    // vopVlt: input.vopVlt,
    // vopInfomx: input.vopInfomx,
    // vopMpop: input.vopMpop,
    // vopFpop: input.vopFpop,
    // vopHhold: input.vopHhold,
  };

  noStore();
  try {
    await prisma.villageOrgProj.update({
      where: { id: input.id },
      data: updateData,
    });

    revalidatePath('/');

    return {
      data: null,
      error: null,
    };
  } catch (err) {
    return {
      data: null,
      error: getErrorMessage(err),
    };
  }
}

export async function deleteVillageOrgProj(input: { id: string }) {
  try {
    const deletedVillageOrgProj = await prisma.villageOrgProj.delete({
      where: {
        id: +input.id,
      },
    });

    revalidatePath('/');
  } catch (err) {
    return {
      data: null,
      error: getErrorMessage(err),
    };
  }
}

export async function deleteVillageOrgProjs(input: { ids: number[] }) {
  try {
    const deletedVillageOrgProjs = await prisma.villageOrgProj.deleteMany({
      where: {
        id: {
          in: input.ids,
        },
      },
    });

    revalidatePath('/');

    return {
      data: null,
      error: null,
    };
  } catch (err) {
    return {
      data: null,
      error: getErrorMessage(err),
    };
  }
}
