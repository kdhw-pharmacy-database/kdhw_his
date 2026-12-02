import { SearchInput } from './compoments/search-input';
import { UserActionsFilter } from './compoments/user-action-filter';
import { UserActionsTable } from './compoments/user-actions-table';

export default async function UserActionsPage() {
  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-6">User Actions</h1>

      <UserActionsTable />
    </div>
  );
}
