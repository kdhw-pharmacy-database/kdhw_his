'use client';
import { useState } from 'react';
import Link from 'next/link';

const SimpleNavigation = () => {
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  const toggleMenu = (menu: any) => {
    setOpenMenu(openMenu === menu ? null : menu);
  };

  return (
    <nav className="bg-blue-600 text-white">
      {/* <ul className="flex space-x-6 p-4">
        <li className="relative">
          <Link href="/" className="hover:underline">
            Home
          </Link>
        </li>
        <li
          className="relative"
          onMouseEnter={() => setOpenMenu('services')}
          onMouseLeave={() => setOpenMenu(null)}
        >
          <button
            className="hover:underline"
            onClick={() => toggleMenu('services')}
          >
            Services
          </button>
          {openMenu === 'services' && (
            <ul className="absolute left-0 mt-2 bg-white text-black shadow-md rounded w-48">
              <li className="hover:bg-gray-200">
                <Link href="/web-development" className="block px-4 py-2">
                  Web Development
                </Link>
              </li>
              <li className="hover:bg-gray-200">
                <Link href="/seo" className="block px-4 py-2">
                  SEO
                </Link>
              </li>
              <li className="hover:bg-gray-200">
                <Link href="/marketing" className="block px-4 py-2">
                  Digital Marketing
                </Link>
              </li>
            </ul>
          )}
        </li>
        <li className="relative">
          <Link href="/about" className="hover:underline">
            About
          </Link>
        </li>
        <li
          className="relative"
          onMouseEnter={() => setOpenMenu('contact')}
          onMouseLeave={() => setOpenMenu(null)}
        >
          <button
            className="hover:underline"
            onClick={() => toggleMenu('contact')}
          >
            Contact
          </button>
          {openMenu === 'contact' && (
            <ul className="absolute left-0 mt-2 bg-white text-black shadow-md rounded w-48">
              <li className="hover:bg-gray-200">
                <Link href="/email" className="block px-4 py-2">
                  Email Us
                </Link>
              </li>
              <li className="hover:bg-gray-200">
                <Link href="/locations" className="block px-4 py-2">
                  Our Locations
                </Link>
              </li>
            </ul>
          )}
        </li>
      </ul> */}
    </nav>
  );
};

export default SimpleNavigation;
