import { auth } from '@/auth';
import { NextRequest, NextResponse } from 'next/server';

export async function withAuth(
  request: NextRequest,
  handler: (request: NextRequest, session: any) => Promise<NextResponse>
) {
  const session = await auth();

  if (!session?.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  return handler(request, session);
}

export function requireRole(allowedRoles: string[]) {
  return (
    request: NextRequest,
    session: any,
    handler: (request: NextRequest, session: any) => Promise<NextResponse>
  ) => {
    if (!allowedRoles.includes(session.user.role)) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }
    return handler(request, session);
  };
}

export function withTenantContext(
  request: NextRequest,
  session: any,
  handler: (request: NextRequest, session: any) => Promise<NextResponse>
) {
  // Add tenant context to request headers for database queries
  const headers = new Headers(request.headers);
  if (session.user.tenantId) {
    headers.set('x-tenant-id', session.user.tenantId);
  }

  const modifiedRequest = new NextRequest(request.url, {
    method: request.method,
    headers,
    body: request.body,
  });

  return handler(modifiedRequest, session);
}
