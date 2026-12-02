import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ModeToggle } from '@/components/layouts/mode-toggle';
import { FormUiToggle } from '@/components/layouts/form-ui-toggle';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Guest, SignOut } from '@/components/ui/auth-component';
import MchMemuBar from '@/components/kdhw-mch-nav-bar';
import { authSession } from '@/lib/serverUtils';

import Image from 'next/image';
import type { ReactNode } from 'react';

export default async function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const session = await authSession();
  /*remove project because of new meeting */
  //
  // const projectName = await getCookie('projectName');

  // if (
  //   !projectId ||
  //   projectId === 'undefined' ||
  //   projectId === 'null' ||
  //   projectId.trim() === ''
  // ) {
  //   //show to choose select project

  //   return <SelectAppProjectDialog></SelectAppProjectDialog>;
  // }

  const displayName = session?.user?.name ?? '';
  const initials = displayName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-40 border-b bg-background/90 shadow-sm backdrop-blur-md">
        <div className="h-1 bg-gradient-to-r from-primary via-secondary to-primary/30" />
        <div className="flex w-full items-center justify-between gap-3 px-4 py-2.5">
          <Link href="/" className="flex shrink-0 items-center gap-2">
            <Image
              alt="logo"
              src="/kdhw_logo.png"
              width={28}
              height={28}
              className="h-7 w-7"
            />
            <span className="hidden text-base font-bold tracking-tight xl:inline">
              {process.env.APP_NAME}
            </span>
          </Link>

          <MchMemuBar authUser={session?.user}></MchMemuBar>

          <div className="flex items-center gap-1.5">
            <FormUiToggle />
            <ModeToggle />
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  className="h-11 gap-2 rounded-full px-1.5 pr-3"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                    {initials || 'U'}
                  </span>
                  <span className="hidden max-w-[7rem] truncate text-sm font-medium xl:inline">
                    {displayName}
                  </span>
                  <span className="sr-only">User menu</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-52 rounded-xl">
                <DropdownMenuLabel className="truncate">
                  {displayName}
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href={'/account/sessions'}>My Sessions</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href={'/change-password'}>Change Password</Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  {session.user ? <SignOut /> : <Guest />}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      <main className="flex-grow container mx-auto px-4 py-8">{children}</main>

      <footer className="border-t bg-muted/40">
        <div className="container mx-auto px-4 py-6 text-sm text-muted-foreground">
          {/* <div>Project : {projectName}</div> */}
          <div>
            © {new Date().getFullYear()} {process.env.APP_NAME}. All rights
            reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
