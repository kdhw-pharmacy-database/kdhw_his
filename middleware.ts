// export { auth as middleware } from './auth';

// export const config = {
//   matcher: ['/((?!_next/static|_next/image|favicon.ico).*)', '/protect'],
// };

import { NextRequest, NextResponse } from 'next/server';
import { auth } from './auth'; // Adjust based on your auth setup

export async function middleware(req: NextRequest) {
  // const isMaintenance = await process.env.IS_MAINTENANCE;

  // // If maintenance mode is active, redirect all requests
  // if (isMaintenance === 'true') {
  //   //console.log('in maintain' + isMaintenance);
  //   return NextResponse.redirect(new URL('/maintenance', req.url));
  // } else {
  //   //console.log('not in maintain' + isMaintenance);
  // }

  // Allow unauthenticated access to /api/auth/
  if (req.nextUrl.pathname.startsWith('/api/auth/')) {
    return NextResponse.next();
  }
  const session = await auth();
  // Check if the user is authenticated
  if (!session?.user) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  return NextResponse.next(); // Allow request to continue
}

// Apply middleware only to API routes
export const config = {
  matcher: '/api/:path*',
};
