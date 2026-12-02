import * as React from 'react';
import { SimpleSurgopdPage } from './_components/simple-surgopds-table';
import { getCookie } from '@/lib/serverUtils';
import NotAuthorized from '@/components/not-authorized';

export default async function IndexPage() {
  // for secoundry level
  // Project access check removed (was: cookie-based projectId === P-990)
  return <SimpleSurgopdPage />;
}
