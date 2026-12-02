import { LockClosedIcon } from '@radix-ui/react-icons';
import Link from 'next/link';
import React from 'react';

const NotAuthorized = () => {
  return (
    <div className="w-lg text-center bg-white p-6 rounded-lg shadow-lg w-full">
      <div className="flex justify-center mb-4">
        <LockClosedIcon className="w-16 h-16 text-red-500" />
      </div>
      <h1 className="text-2xl font-bold text-gray-800 mb-2">Access Denied</h1>
      <p className="text-gray-600 mb-4">
        You are not authorized to access this page. Please contact your
        administrator if you believe this is a mistake.
      </p>
      <Link
        href="/dashboard"
        className="inline-block px-6 py-2 bg-blue-600 text-white font-medium text-sm rounded hover:bg-blue-700 transition"
      >
        Go to Dashboard
      </Link>
    </div>
  );
};

export default NotAuthorized;
