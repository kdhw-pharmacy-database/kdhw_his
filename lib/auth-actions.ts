'use server';
import { revalidatePath } from 'next/cache';
import { authSession } from './serverUtils';
import prisma from '@/prisma/client';
import { getUserFromDb } from './utils';
import { updatePassword } from '@/app/(authenticated)/users/_lib/actions';

// This is a placeholder for your actual authentication logic
// You would typically use your auth provider's API or database here
export async function changePassword(
  currentPassword: string,
  newPassword: string
): Promise<{ success: boolean; error?: string }> {
  try {
    // 1. Get the current user session

    const authUser = await authSession();
    if (authUser?.user.name === undefined || authUser?.user.name === null) {
      //console.log('No auth user found');
      return { success: false };
    }
    const user = await prisma.user.findUnique({
      where: { userName: authUser?.user.name },
    });

    // 2. Verify the current password
    const pass = await getUserFromDb(
      authUser?.user.name + '',
      currentPassword + ''
    );
    if (!pass) {
      throw new Error('Invalid user name or password');
    }

    if (!pass) {
      return { success: false, error: 'Current password is incorrect' };
    }

    // 3. Update the password
    const passwordChange = await updatePassword({
      username: authUser.user.name,
      password: newPassword,
    });

    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Password successfully changed
    revalidatePath('/change-password');
    return { success: true };
  } catch (error) {
    console.error('Error changing password:', error);
    return {
      success: false,
      error: 'Failed to change password. Please try again later.',
    };
  }
}
