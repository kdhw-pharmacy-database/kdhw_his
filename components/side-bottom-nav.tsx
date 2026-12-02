'use client';
import { cn, getLocalstoreValue } from '@/lib/utils';
import { DashboardIcon } from '@radix-ui/react-icons';
import { Settings, UserCog } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
let userRole = '';
export default function SideBottonNav({ authUser }: any) {
  userRole = authUser.role;
  const navs = [
    {
      link: '/users',
      name: 'Users',
      icon: <UserCog className="w-4 h-4" />,
      roles: ['super-admin', 'admin'], // Only visible to super admin and admin
    },
    // {
    //   link: '/settings',
    //   name: 'Settings',
    //   icon: <Settings className="w-4 h-4" />,
    //   roles: ['admin', 'user', 'super-admin'], // Visible to all roles
    // },
    // {
    //   link: '/dashboard',
    //   name: 'Dashboard',
    //   icon: <DashboardIcon className="w-4 h-4" />,
    //   roles: ['user', 'admin', 'super-admin'], // Visible to all roles
    // },
  ];
  const pathname = usePathname();
  return (
    <>
      {/*  <Link
              href="/users"
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
            >
              <UserCog className="h-4 w-4" />
              Users
            </Link> */}
      {navs
        .filter(({ roles }) => roles.includes(userRole))
        .map(({ link, name, icon }) => (
          <Link
            key={link}
            href={pathname === link ? '#' : link}
            // className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
            className={cn(
              // buttonVariants({ variant: "ghost" }),
              pathname === link
                ? 'bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground'
                : 'text-muted-foreground hover:bg-transparent hover:underline hover:text-primary',
              'flex items-center gap-3 rounded-lg px-3 py-2 transition-all'
            )}
          >
            {icon}
            {name}
          </Link>
        ))}
    </>
  );
}

//for active
//remove class 'text-muted-foreground'
//add calss 'bg-muted'
