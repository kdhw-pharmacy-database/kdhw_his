import Spinner from '@/components/spinner';
import { CreatePncCard } from '../_components/create-pnc-page';
import { Suspense } from 'react';

export default function PncCreatePage() {
  return (
    <>
      <Suspense fallback={<Spinner></Spinner>}>
        <CreatePncCard></CreatePncCard>
      </Suspense>
    </>
  );
}
