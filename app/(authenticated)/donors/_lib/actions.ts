'use server';

import { unstable_noStore as noStore, revalidatePath } from 'next/cache';

import { customAlphabet } from 'nanoid';

import { getErrorMessage } from '@/lib/handle-error';

import prisma from '@/prisma/client';
import { CreateDonorSchema } from './validations';
import { formatedLocalDate } from '@/lib/utils';

export async function createDonor(input: CreateDonorSchema) {
  noStore();
  try {
    const {
      donorId,
      donorName,
      donorShortName,
      grantName,
      // startDate,
      // endDate,
    } = input;

    const donor = await prisma.donor.create({
      data: {
        donorId,
        donorName,
        donorShortName,
        grantName,
        // startDate: formatedLocalDate(startDate),
        // endDate: formatedLocalDate(endDate),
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

export async function updateDonor(input: CreateDonorSchema & { id: string }) {
  let updateData: any = {
    donorId: input.donorId,
    donorName: input.donorName,
    donorShortName: input.donorShortName,
    grantName: input.grantName,
    // startDate: formatedLocalDate(input.startDate),
    // endDate: formatedLocalDate(input.endDate),
  };

  noStore();
  try {
    await prisma.donor.update({
      where: { donorId: input.id }, // Changed to donorId since it’s the @id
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

export async function deleteDonor(input: { id: string }) {
  try {
    const deletedDonor = await prisma.donor.delete({
      where: {
        donorId: input.id,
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

export async function deleteDonors(input: { ids: string[] }) {
  try {
    const deletedDonors = await prisma.donor.deleteMany({
      where: {
        donorId: {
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
