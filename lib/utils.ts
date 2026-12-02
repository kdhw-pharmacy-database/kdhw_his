import prisma from '@/prisma/client';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
const moment = require('moment-timezone');
const bcrypt = require('bcryptjs');
import * as XLSX from 'xlsx';
import { toast } from 'sonner';
//describe age
import {
  addYears,
  addMonths,
  differenceInYears,
  differenceInMonths,
  differenceInDays,
  format,
} from 'date-fns';
import { authSession } from './serverUtils';
import { Console } from 'console';
import { Anc } from '@prisma/client';
import { Row } from '@tanstack/react-table';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(
  date: Date | string | number,
  opts: Intl.DateTimeFormatOptions = {}
) {
  return new Intl.DateTimeFormat('en-US', {
    month: opts.month ?? 'long',
    day: opts.day ?? 'numeric',
    year: opts.year ?? 'numeric',
    ...opts,
  }).format(new Date(date));
}

/**
 * Stole this from the @radix-ui/primitive
 * @see https://github.com/radix-ui/primitives/blob/main/packages/core/primitive/src/primitive.tsx
 */
export function composeEventHandlers<E>(
  originalEventHandler?: (event: E) => void,
  ourEventHandler?: (event: E) => void,
  { checkForDefaultPrevented = true } = {}
) {
  return function handleEvent(event: E) {
    originalEventHandler?.(event);

    if (
      checkForDefaultPrevented === false ||
      !(event as unknown as Event).defaultPrevented
    ) {
      return ourEventHandler?.(event);
    }
  };
}

export async function hashPassword(password: string) {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
}

/*
passowrd verify 
user password and hashed password
*/
export async function verifyPassword(password: string, hashedPassword: string) {
  return bcrypt.compare(password, hashedPassword);
}

/*
select auth user from db and verify password
*/
export async function getUserFromDb(username: string, password: string) {
  try {
    // Find user by username
    const user = await prisma.user.findFirst({
      where: {
        userName: username.toLowerCase(),
      },
      include: { role: { include: { permissions: true } } },
    });

    if (!user) {
      return null;
    }

    const isPasswordValid = await verifyPassword(
      password,
      user.userPassword + ''
    );

    if (!isPasswordValid) {
      return null;
    }

    if (user.userStatus !== 1) {
      const inactive = new Error('This account is inactive');
      (inactive as Error & { code?: string }).code = 'inactive';
      throw inactive;
    }

    return user;
  } catch (error) {
    if (
      error instanceof Error &&
      (error as Error & { code?: string }).code === 'inactive'
    ) {
      throw error;
    }
    console.error('Error fetching user from DB:', error);
    throw new Error('Failed to fetch user');
  }
}

// Assign permissions to a role
export async function assignPermissionsToRole(
  roleId: number,
  permissionIds: number[]
) {
  try {
    // Update the role with the new permissions
    const updatedRole = await prisma.role.update({
      where: { id: roleId },
      data: {
        permissions: {
          connect: permissionIds.map((id) => ({ id })), // Connect the permissions to the role
        },
      },
    });

    return updatedRole;
  } catch (error) {
    console.error('Error assigning permissions to role:', error);
    throw error;
  }
}

// Assign a role to a user
async function assignRoleToUser(userId: number, roleId: number) {
  try {
    // Update the user with the new role
    const updatedUser = await prisma.user.update({
      where: { userId: userId },
      data: {
        role: {
          connect: { id: roleId }, // Connect the role to the user
        },
      },
    });

    return updatedUser;
  } catch (error) {
    console.error('Error assigning role to user:', error);
    throw error;
  }
}

// import { differenceInDays, differenceInYears, differenceInMonths } from 'date-fns';

export function calculateAge({
  regDate,
  regAge,
  regAgeUnit,
  providedDate = null,
  isGetUnit = false,
  withUnit = false,
}: any) {
  const currentDate = providedDate ? new Date(providedDate) : new Date();
  const registrationDate = new Date(regDate);

  // Calculate the initial age in days based on the registration date and regAge
  let daysSinceRegistration;

  if (regAgeUnit === 365) {
    //'Year'
    daysSinceRegistration =
      differenceInDays(currentDate, registrationDate) + regAge * 365;
  } else if (regAgeUnit === 30) {
    //'Month'
    daysSinceRegistration =
      differenceInDays(currentDate, registrationDate) + regAge * 30;
  } else {
    daysSinceRegistration =
      differenceInDays(currentDate, registrationDate) + regAge;
  }

  let age;
  let ageUnit;

  if (daysSinceRegistration >= 365) {
    age = Math.trunc(daysSinceRegistration / 365);
    ageUnit = 'Year';
  } else if (daysSinceRegistration >= 30) {
    age = Math.trunc(daysSinceRegistration / 30);
    ageUnit = 'Month';
  } else {
    age = Math.trunc(daysSinceRegistration);
    ageUnit = 'Day';
  }

  if (providedDate) {
    // (tt.DELIProvidedDate - b.regDate) + (b.regAge * b.regAgeUnit) AS ageinday,
  }

  if (isGetUnit) {
    return ageUnit;
  } else if (withUnit) {
    return `${age} ${ageUnit}(s)`; //10 Year(s)
  }
  return `${age}`; // ${ageUnit}(s)
}

export const getFormattedDate = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0'); // Months are 0-based
  const day = String(now.getDate()).padStart(2, '0');
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');

  return `${year}-${month}-${day}_${hours}-${minutes}-${seconds}`;
};

export const getProjectNameFromLocal = () => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('project') || '';
  }
  return '';
};

export const getDonorNameFromLocal = () => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('donor') || '';
  }
  return '';
};

export const getLocalstoreValue = (key: string) => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem(key) || '';
  }
  return '';
};

export const formatedLocalDate = (selectedDate: any) => {
  const timeZoneOffset = 6.5 * 60 * 60 * 1000; // Offset for Asia/Yangon
  const utcDate = new Date(new Date(selectedDate).getTime() + timeZoneOffset);
  const yangonTime = moment
    .utc(utcDate)
    .tz('Asia/Yangon')
    .format('YYYY-MM-DDT00:00:00[Z]');
  return yangonTime;
};
export const getDateOnyYMDFormat = (isoDate: String) => {
  const dateOnly = isoDate.split('T')[0];
  return dateOnly;
};

export const getPojectNameById = (projects: any, projectId: any) => {
  const data =
    projects.find((option: any) => option.value === projectId)?.label ||
    'Unknown';
  return data;
};

export const calculateBMI = ({ weight, height }: any) => {
  if (weight > 0 && height > 0) {
    let w = weight;
    let h = height * 0.01;
    const bmi = w / (h * h);
    return bmi.toFixed(2);
  }
  return '-';
};

// export const requireUnitIfNotNull = (field: string, unitField: string) => ({
//   validate: (data: any) =>
//     data[field] === 0 ||
//     (data[unitField] !== undefined && data[unitField] !== 0),
//   message: `Unit is required when value is not null`,
//   path: [unitField],
// });

export function requireUnitIfNotNull(valueKey: string, unitKey: string) {
  return {
    validate: (data: any) => {
      const value = data[valueKey];
      const unit = data[unitKey];
      if (
        value !== null &&
        value !== undefined &&
        (unit === null || unit === undefined)
      ) {
        return false; // Fail if value is present but unit is missing
      }
      return true;
    },
    message: `You must choose a unit for ${valueKey}`,
    path: [unitKey],
  };
}

export function isAgeTenYearsOrMore(age: string) {
  // Extract the numeric part and unit (Year(s) or Month(s))
  const [number, unit] = age.split(' ');

  // Check if the unit is years and the number is at least 12
  if (age.toLowerCase().includes('year') && parseInt(number) >= 12) {
    return true;
  }

  return false;
}

export const getLabelFromOptionByValue = (options: any, value: string) => {
  return options.find((option: any) => option.value === value)?.label;
};

export const toYYYYMMDDFormat = (adate: string) => {
  const date = new Date(adate);
  const formattedDate = date.toISOString().split('T')[0];
  // //console.log(formattedDate); // Output: 2024-11-01
  return formattedDate;
};

export const exportExcel = async (url: string, fileName: string) => {
  const fetchDataFromAPI = async () => {
    //console.log('url:', url);
    const raw_data = await (await fetch(url)).json();
    if (raw_data.length === 0) {
      throw new Error('Failed to fetch data'); // If the request fails
    }

    const rows = raw_data;
    const worksheet = XLSX.utils.json_to_sheet(rows);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, fileName);
    XLSX.writeFile(workbook, fileName + getFormattedDate() + '.xlsx', {
      compression: true,
    });

    return raw_data;
  };
  const myPromise = fetchDataFromAPI();

  toast.promise(myPromise, {
    loading: 'downloading data...',
    success: (data) => {
      return `Data export successfully!`; // Success message with fetched data
    },
    error: 'Error downloading data', // Error message if the promise is rejected
  });
};

export const exportExcelMultiSheet = async (
  exports: { url: string; sheetName: string }[],
  fileName: string
) => {
  const toastId = toast.loading('Exporting data...');

  try {
    // Create a new workbook
    const workbook = XLSX.utils.book_new();

    // Fetch all data in parallel
    const results = await Promise.all(
      exports.map(async ({ url, sheetName }) => {
        try {
          const response = await fetch(url);
          const data = await response.json();
          return {
            sheetName,
            data: data.length ? data : [{ Message: 'No data available' }],
          };
        } catch (error) {
          console.error(`Error fetching ${sheetName}:`, error);
          return { sheetName, data: [{ Message: 'Fetch Error' }] };
        }
      })
    );

    // Add sheets to workbook
    results.forEach(({ sheetName, data }) => {
      const worksheet = XLSX.utils.json_to_sheet(data);
      XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);
    });

    // Save the workbook
    XLSX.writeFile(workbook, `${fileName}_${getFormattedDate()}.xlsx`, {
      compression: true,
    });

    toast.success('Data exported successfully!', { id: toastId });
  } catch (error) {
    console.error('Export error:', error);
    toast.error('Error exporting data.', { id: toastId });
  }
};

//client
export const v2ExportExcel = async (url: string, fileName: string) => {
  const fetchDataFromAPI = async () => {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error('Failed to fetch data');
    }

    const blob = await response.blob();
    const downloadUrl = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = downloadUrl;
    link.download = `${fileName}_${getFormattedDate()}.xlsx`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(downloadUrl);

    return 'Download started';
  };

  const myPromise = fetchDataFromAPI();

  toast.promise(myPromise, {
    loading: 'Downloading data...',
    success: 'Data exported successfully!',
    error: 'Error downloading data',
  });
};

export const v3ExportExcel = async (url: string, fileName: string) => {
  const fetchDataFromAPI = async () => {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        Accept:
          'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch data');
    }

    const blob = await response.blob();
    const downloadUrl = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = downloadUrl;
    link.download = `${fileName}_${getFormattedDate()}.xlsx`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(downloadUrl);

    return 'Download started';
  };

  const myPromise = fetchDataFromAPI();

  toast.promise(myPromise, {
    loading: 'Downloading data (this may take a while for large files)...',
    success: 'Data exported successfully!',
    error: 'Error downloading data',
  });
};

type FetchPaginatedOptionsParams = {
  endpoint: string; // API endpoint
  search: string; // Search query
  page: number; // Current page
  pageSize?: number; // Page size (default to 10)
  valueKey: string; // Key for value in the resulting option
  labelKey: string; // Key for label in the resulting option
};

type FetchPaginatedOptionsResult = {
  options: { value: any; label: any }[];
  hasMore: boolean;
  additional: { page: number };
};

export const fetchPaginatedOptions = async ({
  endpoint,
  search,
  page,
  pageSize = 10,
  valueKey,
  labelKey,
}: FetchPaginatedOptionsParams): Promise<FetchPaginatedOptionsResult> => {
  const response = await fetch(
    `${endpoint}?search=${encodeURIComponent(search)}&page=${page}&pageSize=${pageSize}`
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch data from ${endpoint}`);
  }

  const data: any = await response.json();

  return {
    options: data.data.map((item: any) => ({
      value: item[valueKey],
      label: item[labelKey],
    })),
    hasMore: page < data.meta.totalPages,
    additional: {
      page: page + 1,
    },
  };
};

// import { PrismaClient } from '@prisma/client';
// const prisma = new PrismaClient();

// Example usage
// v2ExportExcel('/api/exportGM?from=2020-01-01&to=2025-12-31', 'ANC_PNC_Delivery');

// function getFormattedDate() {
//   const today = new Date();
//   return today.toISOString().split('T')[0];
// }
