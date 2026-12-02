'use server';

import { unstable_noStore as noStore, revalidatePath } from 'next/cache';

import { customAlphabet } from 'nanoid';

import { getErrorMessage } from '@/lib/handle-error';

import prisma from '@/prisma/client';
import { CreateUserSchema } from './validations';
import { User } from '@/types';
import { hashPassword } from '@/lib/utils';

async function protectedAccountMessage(input: {
  id?: number;
  userName?: string;
  roleId?: number;
}) {
  if (input.userName?.toLowerCase() === 'ehkhu') {
    return 'This account cannot be changed';
  }

  if (input.roleId) {
    const role = await prisma.role.findUnique({ where: { id: input.roleId } });
    if (role?.name === 'super-admin') {
      return 'Super admin cannot be assigned';
    }
  }

  if (input.id) {
    const existing = await prisma.user.findUnique({
      where: { userId: input.id },
      include: { role: true },
    });
    if (
      existing?.userName?.toLowerCase() === 'ehkhu' ||
      existing?.role?.name === 'super-admin'
    ) {
      return 'This account cannot be changed';
    }
  }

  return null;
}

export async function createUser(input: CreateUserSchema) {
  noStore();
  try {
    const { userFullName, userName, userPassword, roleId, userStatus } = input;
    const blocked = await protectedAccountMessage({ userName, roleId });
    if (blocked) {
      return { data: null, error: blocked };
    }
    let password = await process.env.DEFAULT_PASSWORD;
    if (userPassword) {
      password = userPassword;
    }
    const hashedPassword = await hashPassword(password + '');

    const user = await prisma.user.create({
      data: {
        userFullName,
        userName,
        userPassword: hashedPassword,
        roleId,
        userStatus,
        createdDate: new Date(),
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

export async function updateUser(input: CreateUserSchema & { id: number }) {
  const blocked = await protectedAccountMessage({
    id: input.id,
    userName: input.userName,
    roleId: input.roleId,
  });
  if (blocked) {
    return { data: null, error: blocked };
  }

  let updateData: any = {
    userFullName: input.userFullName,
    userName: input.userName,
    roleId: input.roleId,
    userStatus: input.userStatus,
  };

  if (input.userPassword) {
    const hashedPassword = await hashPassword(input.userPassword + '');
    updateData.userPassword = hashedPassword;
  }

  noStore();
  try {
    await prisma.user.update({
      where: { userId: input.id },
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

export async function updatePassword(input: {
  username: string;
  password: string;
}) {
  let updateData: any = {};

  if (input.password) {
    const hashedPassword = await hashPassword(input.password + '');
    updateData.userPassword = hashedPassword;
  }

  noStore();
  try {
    await prisma.user.update({
      where: { userName: input.username },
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

export async function updateUsers(input: {
  ids: number[];
  userFullName?: User['userFullName'];
  username?: User['userName'];
}) {
  noStore();
  try {
    await prisma.user.updateMany({
      where: {
        userId: {
          in: input.ids,
        },
      },
      data: {
        userFullName: input.userFullName,
        userName: input.username,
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

export async function deleteUser(input: { id: string }) {
  try {
    const blocked = await protectedAccountMessage({ id: +input.id });
    if (blocked) {
      return { data: null, error: blocked };
    }
    const deletedUser = await prisma.user.delete({
      where: {
        userId: +input.id,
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

export async function deleteUsers(input: { ids: number[] }) {
  try {
    const protectedUsers = await prisma.user.findMany({
      where: {
        userId: { in: input.ids },
        OR: [
          { userName: 'ehkhu' },
          { role: { is: { name: 'super-admin' } } },
        ],
      },
      select: { userId: true },
    });
    const protectedIds = new Set(protectedUsers.map((user) => user.userId));
    const ids = input.ids.filter((id) => !protectedIds.has(id));
    if (ids.length === 0) {
      return { data: null, error: 'This account cannot be changed' };
    }

    await prisma.user.deleteMany({
      where: {
        userId: {
          in: ids,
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

export async function getChunkedUsers(input: { chunkSize?: number } = {}) {
  try {
    const chunkSize = input.chunkSize ?? 1000;

    let totalUsers = 0;
    await prisma.user.count().then((count) => {
      totalUsers = count;
    });

    const totalChunks = Math.ceil(totalUsers / chunkSize);

    let chunkedUsers;

    for (let i = 0; i < totalChunks; i++) {
      chunkedUsers = await prisma.user
        .findMany({
          take: chunkSize,
          skip: i * chunkSize,
        })
        .then((users) =>
          users.map((user) => ({
            ...user,
            // createdAt: user.createdAt.toString(),
            // updatedAt: user.updatedAt?.toString(),
          }))
        );
    }

    return {
      data: chunkedUsers,
      error: null,
    };
  } catch (err) {
    return {
      data: null,
      error: getErrorMessage(err),
    };
  }
}
