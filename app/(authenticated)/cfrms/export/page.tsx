'use memo';
import { getCookie } from '@/lib/serverUtils';
import { SimpleCfrmExportPage } from '../_components/simple-cfrms-export';
import * as React from 'react';
import prisma from '@/prisma/client';

export default async function DeliExportPage() {
  return <SimpleCfrmExportPage />;
}
