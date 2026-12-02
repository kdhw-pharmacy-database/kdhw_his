import { NextResponse } from 'next/server';
import { useSession } from 'next-auth/react';
import { signIn } from 'next-auth/react';

export async function POST(request: Request) {
  const { username, password } = await request.json();
  //console.log(`username : ${username}, password : ${password}`);
  try {
    const response: any = await signIn('credentials', {
      username,
      password,
      redirect: false,
    });
    if (!response?.error) {
      return NextResponse.json({ error: 'Failed to update session' });
    }

    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    // Process response here
    if (response.error) {
      return NextResponse.json({ error: 'Failed to login' });
    } else {
      return NextResponse.json({ error: 'welcome' });
    }
  } catch (error: any) {
    return NextResponse.json(error);
  }
}
