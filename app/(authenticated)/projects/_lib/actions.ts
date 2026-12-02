'use server';

import { unstable_noStore as noStore, revalidatePath } from 'next/cache';

import { customAlphabet } from 'nanoid';

import { getErrorMessage } from '@/lib/handle-error';

import prisma from '@/prisma/client';
import { CreateProjectSchema } from './validations';
import { formatedLocalDate } from '@/lib/utils';

export async function createProject(input: CreateProjectSchema) {
  noStore();
  try {
    const {
      projectId,
      projectName,
      donorId,
      projectStartDate,
      projectEndDate,
      projectDescription,
      projectStatus,
    } = input;

    const project = await prisma.project.create({
      data: {
        projectId,
        projectName,
        donorId,
        projectStartDate: projectStartDate
          ? formatedLocalDate(projectStartDate)
          : undefined,
        projectEndDate: projectEndDate
          ? formatedLocalDate(projectEndDate)
          : undefined,
        projectDescription,
        projectStatus,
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

export async function updateProject(
  input: CreateProjectSchema & { id: string }
) {
  let updateData: any = {
    projectId: input.projectId,
    projectName: input.projectName,
    donorId: input.donorId,
    projectStartDate: input.projectStartDate
      ? formatedLocalDate(input.projectStartDate)
      : undefined,
    projectEndDate: input.projectEndDate
      ? formatedLocalDate(input.projectEndDate)
      : undefined,
    projectDescription: input.projectDescription,
    projectStatus: input.projectStatus,
  };

  noStore();
  try {
    await prisma.project.update({
      where: { projectId: input.projectId },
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

export async function deleteProject(input: { id: string }) {
  try {
    const deletedProject = await prisma.project.delete({
      where: {
        projectId: input.id,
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

export async function deleteProjects(input: { ids: string[] }) {
  try {
    const deletedProjects = await prisma.project.deleteMany({
      where: {
        projectId: {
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
