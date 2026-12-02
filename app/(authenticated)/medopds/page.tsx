import * as React from 'react';
import { SimpleMedopdPage } from './_components/simple-medopds-table';
import { getCookie } from '@/lib/serverUtils';
import NotAuthorized from '@/components/not-authorized';

export default async function IndexPage() {
  // for secoundry level
  // Project access check removed (was: cookie-based projectId === P-990)
  return <SimpleMedopdPage />;
}

// 'use memo';

// import * as React from 'react';
// import type { SearchParams } from '@/types';
// import { Skeleton } from '@/components/ui/skeleton';
// import { DataTableSkeleton } from '@/components/data-table/data-table-skeleton';
// import { DateRangePicker } from '@/components/date-range-picker';
// import { Shell } from '@/components/shell';
// import { searchMedopdParamsSchema } from './_lib/validations';
// import { getMedopds } from './_lib/queries';
// import { MedopdsTableProvider } from './_components/medopds-table-provider';
// import { MedopdsTable } from './_components/medopds-table';
// import { getCookie } from '@/lib/serverUtils';
// import NotAuthorized from '@/components/not-authorized';

// export interface IndexPageProps {
//   searchParams: SearchParams;
// }

// export default async function IndexMedopdPage({
//   searchParams,
// }: IndexPageProps) {
//   const search = searchMedopdParamsSchema.parse(await searchParams);
//   // for secoundry level
//   if ((await getCookie('projectId')) !== 'P-990')
//     return <NotAuthorized></NotAuthorized>;

//   const medopdsPromise = getMedopds(search);

//   return (
//     <Shell className="gap-2">
//       {/**
//        * The `MedopdsTableProvider` is use to enable some feature flags for the `MedopdsTable` component.
//        * Feel free to remove this, as it's not required for the `MedopdsTable` component to work.
//        */}
//       <MedopdsTableProvider>
//         {/**
//          * The `DateRangePicker` component is used to render the date range picker UI.
//          * It is used to filter the medopds based on the selected date range it was created at.
//          * The business logic for filtering the medopds based on the selected date range is handled inside the component.
//          */}
//         <React.Suspense fallback={<Skeleton className="h-7 w-52" />}>
//           <DateRangePicker
//             triggerSize="sm"
//             triggerClassName="ml-auto w-56 sm:w-60"
//             align="end"
//           />
//         </React.Suspense>
//         <React.Suspense
//           fallback={
//             <DataTableSkeleton
//               columnCount={5}
//               searchableColumnCount={1}
//               filterableColumnCount={2}
//               cellWidths={['20rem', '10rem', '12rem', '12rem', '8rem']}
//               shrinkZero
//             />
//           }
//         >
//           {/**
//            * Passing promises and consuming them using React.use for triggering the suspense fallback.
//            * @see https://react.dev/reference/react/use
//            */}
//           <MedopdsTable medopdsPromise={medopdsPromise} />
//         </React.Suspense>
//       </MedopdsTableProvider>
//     </Shell>
//   );
// }
