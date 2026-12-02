'use memo';

import * as React from 'react';
import type { SearchParams } from '@/types';
import { SimplePatientPage } from './_components/simple-patients-table';
import { authSession } from '@/lib/serverUtils';

export interface IndexPageProps {
  searchParams: Promise<SearchParams>;
}

export default async function IndexPage() {
  const authUser = await authSession();
  return <SimplePatientPage role={authUser?.user.role}></SimplePatientPage>;
}
