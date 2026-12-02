import { authSession } from '@/lib/serverUtils';
import { CreatePatientCard } from '../_components/create-patient-page';

export default async function PatientCreatePage() {
  return (
    <>
      <CreatePatientCard></CreatePatientCard>
    </>
  );
}
