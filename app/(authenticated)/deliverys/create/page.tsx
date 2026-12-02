import Spinner from '@/components/spinner';
import { CreateDeliveryCard } from '../_components/create-delivery-page';
import { Suspense } from 'react';

export default function DeliveryCreatePage() {
  return (
    <>
      <Suspense fallback={'loading...'}>
        <CreateDeliveryCard></CreateDeliveryCard>
      </Suspense>
    </>
  );
}
