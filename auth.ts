import NextAuth, { CredentialsSignin } from 'next-auth';
import credentials from 'next-auth/providers/credentials';
import { getUserFromDb } from './lib/utils';

class InvalidLoginError extends CredentialsSignin {
  code = 'Invalid identifier or password';
}

class InactiveAccountError extends CredentialsSignin {
  code = 'This account is inactive';
}

function authUserFormatter(authUser: any) {
  if (!authUser) return null;
  return {
    id: String(authUser.userId ?? authUser.id ?? ''),
    name: authUser.userFullName as string | null,
    username: (authUser.userName ?? authUser.username) as string | null,
    role: authUser.role?.name as string | undefined,
    permissions: authUser.role?.permissions.map((perm: any) => perm.name),
    project: 'projectId',
    donor: 'donorId',
  };
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  session: {
    strategy: 'jwt',
  },
  secret: process.env.AUTH_SECRET,
  pages: {
    signIn: '/login',
  },
  // adapter: PrismaAdapter(prisma),
  providers: [
    credentials({
      credentials: {
        username: { label: 'User Name' },
        password: { label: 'Password', type: 'password' },
      },
      authorize: async (credentials, request) => {
        const username = String(credentials?.username ?? '');
        try {
          const authUser = await getUserFromDb(
            username,
            String(credentials?.password ?? '')
          );
          if (!authUser) {
            throw new InvalidLoginError();
          }
          const user = authUserFormatter(authUser);
          if (!user?.id) {
            throw new InvalidLoginError();
          }
          let sessionId: string | undefined;
          try {
            const { describeClient } = await import('./lib/security/client-info');
            const { openUserSession } = await import('./lib/security/sessions');
            const info = await describeClient(request);
            sessionId = await openUserSession({
              userId: Number(user.id),
              userName: user.username ?? null,
              info,
            });
          } catch (error) {
            console.error('Could not record login session', error);
          }
          return { ...user, sessionId } as any;
        } catch (error) {
          try {
            const { describeClient } = await import('./lib/security/client-info');
            const { recordLoginFailure } = await import('./lib/security/sessions');
            const info = await describeClient(request);
            const inactive =
              error instanceof Error &&
              (error as Error & { code?: string }).code === 'inactive';
            await recordLoginFailure({
              userName: username,
              detail: inactive ? 'inactive' : 'invalid',
              info,
            });
          } catch (auditError) {
            console.error('Could not record failed login', auditError);
          }
          if (
            error instanceof Error &&
            (error as Error & { code?: string }).code === 'inactive'
          ) {
            throw new InactiveAccountError();
          }
          if (error instanceof CredentialsSignin) {
            throw error;
          }
          throw new InvalidLoginError();
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role;
        token.permissions = user.permissions;
        token.username = user.username;
        if (user.sessionId) token.sessionId = user.sessionId;
      }
      if (typeof token.sessionId === 'string' && process.env.NEXT_RUNTIME === 'nodejs') {
        try {
          const { touchSession } = await import('./lib/security/sessions');
          const active = await touchSession(token.sessionId);
          if (!active) return null;
        } catch (error) {
          console.error('Could not check login session', error);
        }
      }
      return token;
    },
    session({ session, token }) {
      if (token) {
        session.user.name = token.name as string;
        session.user.role = token.role as string;
        session.user.permissions = token.permissions as string;
        if (token.sub) {
          session.user.id = token.sub;
        }
        session.user.username = token.username as string;
        session.user.sessionId =
          typeof token.sessionId === 'string' ? token.sessionId : undefined;
      }
      return session;
    },
  },
  events: {
    async signOut(message) {
      if (!('token' in message) || !message.token?.sessionId) return;
      if (process.env.NEXT_RUNTIME !== 'nodejs') return;
      try {
        const { closeUserSession } = await import('./lib/security/sessions');
        await closeUserSession(String(message.token.sessionId), 'logout');
      } catch (error) {
        console.error('Could not close login session', error);
      }
    },
  },
});
