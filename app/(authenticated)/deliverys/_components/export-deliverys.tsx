import { getFormattedDate } from '@/lib/utils';

import * as XLSX from 'xlsx';

/* load 'fs' for readFile and writeFile support */
import * as fs from 'fs';

import { toast } from 'sonner';

export default async function exportDeliveryToExcel(
  from: any,
  to: any,
  townships: any,
  clinics: any
) {
  // Function to fetch data from an API
  if (!from || !to) {
    return toast.error('Please select date');
  }
  const fetchDataFromAPI = async () => {
    const url =
      `api/exportDeli?from=${from}&to=${to}` +
      (townships ? `&townships=${townships}` : '') +
      (clinics ? `&clinics=${clinics}` : '');
    const raw_data = await (await fetch(url)).json();
    if (raw_data.length === 0) {
      throw new Error('Failed to fetch data'); // If the request fails
    }

    const rows = raw_data;
    const worksheet = XLSX.utils.json_to_sheet(rows);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Deli');
    XLSX.writeFile(workbook, 'Deli' + getFormattedDate() + '.xlsx', {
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
}
