'use server';

import { unstable_noStore as noStore, revalidatePath } from 'next/cache';
import { getErrorMessage } from '@/lib/handle-error';
import prisma from '@/prisma/client';
import { CreateVillageSchema } from './validations';
import { Village } from '@/types';

export async function createVillage(input: CreateVillageSchema) {
  noStore();
  try {
    const {
      // id,
      villageCode,
      villageName,
      villageNameMM,
      villageMalePop,
      villageFemalePop,
      villageLatitude,
      villageLongitude,
      villageHousehold,
      tspId,
      tspIdeho,
      villageStatus,
    } = input;

    const village = await prisma.village.create({
      data: {
        // id,
        villageCode,
        villageName,
        villageNameMM,
        villageMalePop,
        villageFemalePop,
        villageLatitude,
        villageLongitude,
        villageHousehold,
        tspId,
        tspIdeho,
        villageStatus,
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

export async function updateVillage(
  input: CreateVillageSchema & { id: number }
) {
  let updateData: any = {
    id: input.id,
    villageCode: input.villageCode,
    villageName: input.villageName,
    villageNameMM: input.villageNameMM,
    villageMalePop: input.villageMalePop,
    villageFemalePop: input.villageFemalePop,
    villageLatitude: input.villageLatitude,
    villageLongitude: input.villageLongitude,
    villageHousehold: input.villageHousehold,
    tspId: input.tspId,
    tspIdeho: input.tspIdeho,
    villageStatus: input.villageStatus,
  };

  noStore();
  try {
    await prisma.village.update({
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

export async function deleteVillage(input: { id: string }) {
  try {
    const deletedVillage = await prisma.village.delete({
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

export async function deleteVillages(input: { ids: number[] }) {
  try {
    const deletedVillages = await prisma.village.deleteMany({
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
