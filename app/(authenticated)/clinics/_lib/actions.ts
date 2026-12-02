'use server';

import { unstable_noStore as noStore, revalidatePath } from 'next/cache';

import { customAlphabet } from 'nanoid';

import { getErrorMessage } from '@/lib/handle-error';

import prisma from '@/prisma/client';
import { CreateClinicSchema } from './validations';

export async function createClinic(input: CreateClinicSchema) {
  noStore();
  try {
    const { clnId, clnName, clnTsp, ehoTsp, clnPop } = input;
    const clinic = await prisma.clinic.create({
      data: {
        clnId,
        clnName,
        clnTsp,
        ehoTsp,
        clnPop,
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

export async function updateClinic(input: CreateClinicSchema & { id: number }) {
  let updateData: any = {
    clnId: input.clnId,
    clnName: input.clnName,
    clnTsp: input.clnTsp,
    ehoTsp: input.ehoTsp,
    clnPop: input.clnPop,
  };

  noStore();
  try {
    await prisma.clinic.update({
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

export async function deleteClinic(input: { id: string }) {
  try {
    const deletedClinic = await prisma.clinic.delete({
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

export async function deleteClinics(input: { ids: number[] }) {
  try {
    const deletedClinics = await prisma.clinic.deleteMany({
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
