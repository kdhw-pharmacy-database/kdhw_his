'use client';
import { getLocalstoreValue } from '@/lib/utils';

import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
} from '@/components/ui/menubar';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import { Menu } from 'lucide-react';

type NavLink = { link: string; name: string };
type NavGroup = {
  link?: string;
  name?: string;
  title?: string;
  short?: string;
  items?: NavLink[];
};

function isCurrent(pathname: string, href: string) {
  if (pathname === href) return true;
  if (!pathname.startsWith(`${href}/`)) return false;
  const rest = pathname.slice(href.length + 1);
  return (
    rest !== 'create' &&
    !rest.startsWith('create/') &&
    rest !== 'export' &&
    !rest.startsWith('export/')
  );
}

export default function MchMemuBar({ authUser }: any) {
  const router = useRouter();
  const pathname = usePathname();
  const [project] = useState(getLocalstoreValue('projectName'));
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (project == '') {
      router.push('/login');
    }
  }, [project, router]);

  const isSecondary = project === 'Secondary Level';

  const generalServices: NavGroup = isSecondary
    ? {
        title: 'General Services',
        short: 'General',
        items: [
          { link: '/gms/create', name: 'GM Service' },
          { link: '/medopds/create', name: 'OPD Service' },
          { link: '/surgopds/create', name: 'Surgery Service' },
          { link: '/ipds/create', name: 'IPD Service' },
        ],
      }
    : {
        title: 'General Services',
        short: 'General',
        items: [{ link: '/gms/create', name: 'GM Service' }],
      };

  const navs: NavGroup[] = [
    {
      link: '/patients/create',
      name: 'Register',
      short: 'Register',
    },
    {
      title: 'Maternal Health',
      short: 'Maternal',
      items: [
        { link: '/ancs/create', name: 'ANC Service' },
        { link: '/deliverys/create', name: 'Del Service' },
        { link: '/pncs/create', name: 'PNC Service' },
        { link: '/mdsr', name: 'MDSR Report' },
      ],
    },
    {
      title: 'SRH Services',
      short: 'SRH',
      items: [
        { link: '/fps/create', name: 'FP Service' },
        { link: '/rhs/create', name: 'RH Service' },
      ],
    },
    generalServices,
    {
      title: 'Cross Cutting',
      short: 'Cross',
      items: [
        { link: '/cfrms/create', name: 'CFRM' },
        { link: '/health-edu', name: 'RH Awareness' },
        { link: '/vhc', name: 'Village Health Committee' },
        { link: '/vcm', name: 'Health Committee Meeting' },
      ],
    },
    {
      title: 'Reports & Export',
      short: 'Reports',
      items: [
        { link: '/ancs/export', name: 'ANC Reports' },
        { link: '/deliverys/export', name: 'Delivery Reports' },
        { link: '/pncs/export', name: 'PNC Reports' },
        { link: '/fps/export', name: 'FP Reports' },
        { link: '/rhs/export', name: 'RH Reports' },
        { link: '/gms/export', name: 'GM Reports' },
        ...(isSecondary
          ? [
              { link: '/surgopds/export', name: 'Surgery Reports' },
              { link: '/medopds/export', name: 'OPD Reports' },
              { link: '/ipds/export', name: 'IPD Reports' },
            ]
          : []),
        { link: '/cfrms/export', name: 'CFRM Reports' },
        { link: '/health-edu', name: 'RH Awareness Reports' },
        { link: '/patients/export', name: 'Reg Reports' },
        { link: '/dataset/export', name: 'Dataset Export' },
        ...(['admin', 'super-admin'].includes(authUser?.role)
          ? [{ link: '/export', name: 'Backup' }]
          : []),
      ],
    },
    {
      title: 'Edit/Show Records',
      short: 'Records',
      items: [
        { link: '/patients', name: 'Patient' },
        { link: '/ancs', name: 'ANC' },
        { link: '/deliverys', name: 'Delivery' },
        { link: '/pncs', name: 'PNC' },
        { link: '/fps', name: 'FP' },
        { link: '/rhs', name: 'RH' },
        { link: '/gms', name: 'GM' },
        ...(isSecondary
          ? [
              { link: '/surgopds', name: 'Surgery' },
              { link: '/medopds', name: 'OPD' },
              { link: '/ipds', name: 'IPD' },
            ]
          : []),
        { link: '/cfrms', name: 'CFRM' },
      ],
    },
  ];

  if (['admin', 'super-admin'].includes(authUser?.role)) {
    navs.push({
      title: 'Setting',
      short: 'Setting',
      items: [
        { link: '/users', name: 'Users' },
        ...(authUser?.role === 'super-admin'
          ? [{ link: '/admin/security', name: 'Login Sessions' }]
          : []),
        { link: '/dashboard/inserted', name: 'User Inserted' },
        { link: '/dashboard/useractions', name: 'User Actions' },
        { link: '/donors', name: 'Donors' },
        { link: '/projects', name: 'Projects' },
        { link: '/clinics', name: 'Clinics' },
        { link: '/villages', name: 'Villages' },
        { link: '/vcps', name: 'Village Clinics' },
        { link: '/import', name: 'Import Data' },
        { link: '/duplicates', name: 'Duplicate Records' },
        { link: '/ancs/visit-timing', name: 'ANC Visit Timing' },
      ],
    });
  }

  return (
    <div className="flex min-w-0 flex-1 items-center justify-start lg:justify-center">
      <Menubar className="hidden lg:flex">
        {navs.map((navItem, index) => (
          <MenubarMenu key={navItem.title ?? navItem.link ?? index}>
            {navItem.items ? (
              <>
                <MenubarTrigger className="text-sm font-bold hover:bg-primary/90 hover:text-primary-foreground focus:bg-primary/90 focus:text-primary-foreground">
                  {navItem.title}
                </MenubarTrigger>
                <MenubarContent>
                  {navItem.items.map((subItem) => (
                    <MenubarItem
                      key={subItem.link + subItem.name}
                      className="hover:bg-primary/90 hover:text-primary-foreground focus:bg-primary/90 focus:text-primary-foreground"
                    >
                      <Link href={subItem.link} className="w-full">
                        <span className="ml-2 w-full text-sm font-bold">
                          {subItem.name}
                        </span>
                      </Link>
                    </MenubarItem>
                  ))}
                </MenubarContent>
              </>
            ) : (
              <Link
                href={navItem.link ?? '#'}
                className="hover:bg-primary/90 hover:text-primary-foreground focus:bg-primary/90 focus:text-primary-foreground"
              >
                <MenubarTrigger className="flex items-center hover:bg-primary/90 hover:text-primary-foreground focus:bg-primary/90 focus:text-primary-foreground">
                  <span className="ml-2 flex w-full items-center text-sm font-bold">
                    {navItem.name}
                  </span>
                </MenubarTrigger>
              </Link>
            )}
          </MenubarMenu>
        ))}
      </Menubar>

      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetTrigger asChild>
          <Button
            variant="outline"
            size="icon"
            className="h-9 w-9 rounded-full lg:hidden"
          >
            <Menu className="h-4 w-4" />
            <span className="sr-only">Open menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-[19rem] overflow-y-auto">
          <SheetHeader>
            <SheetTitle>Menu</SheetTitle>
          </SheetHeader>
          <nav className="mt-4 flex flex-col gap-4">
            {navs.map((navItem) => {
              if (!navItem.items && navItem.link) {
                return (
                  <Link
                    key={navItem.link}
                    href={navItem.link}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      'rounded-md px-3 py-2.5 text-base font-bold hover:bg-primary/10 hover:text-primary',
                      isCurrent(pathname, navItem.link) &&
                        'bg-primary/10 text-primary'
                    )}
                  >
                    {navItem.name}
                  </Link>
                );
              }
              return (
                <div key={navItem.title} className="space-y-1">
                  <div className="px-1 text-sm font-bold uppercase tracking-wide text-muted-foreground">
                    {navItem.title}
                  </div>
                  {navItem.items?.map((subItem) => (
                    <Link
                      key={subItem.link + subItem.name}
                      href={subItem.link}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        'block rounded-lg px-3 py-2 text-base font-semibold hover:bg-primary/10 hover:text-primary',
                        isCurrent(pathname, subItem.link) &&
                          'bg-primary/10 text-primary'
                      )}
                    >
                      {subItem.name}
                    </Link>
                  ))}
                </div>
              );
            })}
          </nav>
        </SheetContent>
      </Sheet>
    </div>
  );
}
