import { auth } from '@/auth';
import { NextResponse } from 'next/server';
import { useSession } from 'next-auth/react';

export async function POST(request: Request) {
  // const { data: session, update } = useSession();
  const { project, donor } = await request.json();
  //console.log('project and donor : ', project, donor);
  // return NextResponse.json({ error: 'Failed to update session' });
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: 'Please Login In.' });
    } else {
      // You can use a JWT update method here, or update the session in a database
      //console.log(`project : ${project}, Donor : ${donor}`);
      const response = await fetch('/api/auth/session?update', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          project: project,
          donor: donor,
        }),
      });

      if (!response.ok) {
        console.error('Failed to set session data');
      } else {
        //console.log('Session updated successfully');
      }
      return NextResponse.json({ message: 'Session updated' });
    }
  } catch (error) {
    console.error('Error update session:', error);
    return NextResponse.json({ error: 'Failed to update session' });
  }
}
