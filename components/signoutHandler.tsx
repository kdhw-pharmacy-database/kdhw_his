// / components/AutoSignOut.tsx
'use client';

import { useEffect } from 'react';
import { signOut } from 'next-auth/react'; // Client-side signOut

export function AutoSignOut({ shouldSignOut = false }) {
  useEffect(() => {
    if (shouldSignOut) {
      signOut({ callbackUrl: '/login' }); // Client-side signOut
    }
  }, [shouldSignOut]);
  //console.log('auto signout');
  return null; // No UI needed
}
