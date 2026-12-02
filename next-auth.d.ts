import { DefaultUser } from 'next-auth';

declare module 'next-auth' {
  interface User extends DefaultUser {
    role?: string; // or whatever type your role is (string, enum, etc.)
    permissions?: string;
    username?: string;
    sessionId?: string;
  }

  interface Session {
    user: User;
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    role?: string;
    permissions?: string;
    username?: string;
    sessionId?: string;
  }
}
