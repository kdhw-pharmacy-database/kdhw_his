'use client';
import {
  cn,
  getDonorNameFromLocal,
  getLocalstoreValue,
  getProjectNameFromLocal,
} from '@/lib/utils';

import {
  Baby,
  BookHeart,
  Dna,
  HandHeart,
  Home,
  Mailbox,
  NotebookPen,
  PillBottle,
  Slice,
  SmilePlus,
  UserCircle,
  Worm,
} from 'lucide-react';
import Link from 'next/link';
import { redirect, usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function SideNav({ authUser }: any) {
  const router = useRouter();
  const [project, setProject] = useState(getLocalstoreValue('projectName'));
  useEffect(() => {
    if (project == '') {
      router.push('/login');
    }
  }, [project]);

  roleBaseNav(authUser?.role);

  const generalServices =
    project === 'Secondary Level'
      ? {
          title: 'General Services',
          items: [
            {
              link: '/gms',
              name: 'GM Service',
              icon: <Worm className="w-4 h-4" />,
            },
            {
              link: '/medopds',
              name: 'OPD Service',
              icon: <NotebookPen className="w-4 h-4" />,
            },
            {
              link: '/surgopds',
              name: 'Surgery Service',
              icon: <Slice className="w-4 h-4" />,
            },
            {
              link: '/ipds',
              name: 'IPD Service',
              icon: <HandHeart className="w-4 h-4" />,
            },
          ],
        }
      : {
          title: 'General Services',
          items: [
            {
              link: '/gms',
              name: 'GM Service',
              icon: <Worm className="w-4 h-4" />,
            },
          ],
        };

  const navs = [
    {
      link: '/',
      name: 'Dashboard',
      icon: <Home className="w-4 h-4" />,
    },
    {
      link: '/patients',
      name: 'Register',
      icon: <UserCircle className="w-4 h-4" />,
    },
    {
      title: 'Maternal Health',
      items: [
        {
          link: '/ancs',
          name: 'ANC Service',
          icon: <Baby className="w-4 h-4" />,
        },
        {
          link: '/deliverys',
          name: 'Del Service',
          icon: <SmilePlus className="w-4 h-4" />,
        },
        {
          link: '/pncs',
          name: 'PNC Service',
          icon: <PillBottle className="w-4 h-4" />,
        },
      ],
    },
    {
      title: 'SHR Services',
      items: [
        {
          link: '/fps',
          name: 'FP Service',
          icon: <BookHeart className="w-4 h-4" />,
        },
        {
          link: '/rhs',
          name: 'RH Service',
          icon: <Dna className="w-4 h-4" />,
        },
      ],
    },
    generalServices,
    {
      title: 'Cross Cutting',
      items: [
        {
          link: '/cfrms',
          name: 'CFRM',
          icon: <Mailbox className="w-4 h-4" />,
        },
      ],
    },
  ];
  const pathname = usePathname();
  return (
    <>
      <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
        {navs.map((nav: any) => {
          if (nav.title) {
            return (
              <div key={nav.title}>
                <h4 className="px-3 py-2 text-xs font-semibold text-muted-foreground">
                  {nav.title}
                </h4>
                {nav.items.map(({ link, name, icon }: any) => (
                  <Link
                    key={link}
                    href={pathname === link ? '#' : link}
                    className={cn(
                      pathname === link || pathname.startsWith(`${link}/`)
                        ? 'bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground'
                        : 'text-muted-foreground hover:bg-transparent hover:underline hover:text-primary',
                      'flex items-center gap-3 rounded-lg px-3 py-2 transition-all'
                    )}
                  >
                    {icon}
                    {name}
                  </Link>
                ))}
              </div>
            );
          }

          return (
            <Link
              key={nav.link}
              href={nav.link ? (pathname === nav.link ? '#' : nav.link) : '#'} // Fallback to '#' if nav.link is undefined
              className={cn(
                pathname === nav.link || pathname.startsWith(`${nav.link}/`)
                  ? 'bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground'
                  : 'text-muted-foreground hover:bg-transparent hover:underline hover:text-primary',
                'flex items-center gap-3 rounded-lg px-3 py-2 transition-all'
              )}
            >
              {nav.icon}
              {nav.name}
            </Link>
          );
        })}
      </nav>
    </>
  );
}

const roleBaseNav = (role: string | undefined) => {
  // //console.log(role);
};
