import Spinner from '@/components/spinner';
import { CreateAncCard } from '../_components/create-anc-page';
import { Suspense } from 'react';

export default function AncCreatePage() {
  return (
    <>
      <Suspense fallback={'loading....'}>
        <CreateAncCard></CreateAncCard>
      </Suspense>
    </>
  );
}
