import { PasswordChangeDialog } from '@/components/account/password-change-dialog';

export default function AccountPage() {
  return (
    <div className="container py-10">
      <div className="max-w-md space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Account Settings</h1>
          <p className="text-muted-foreground">
            Manage your account settings and preferences.
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Security</h2>
          <div className="flex items-center justify-between rounded-lg border p-4">
            <div>
              <h3 className="font-medium">Password</h3>
              <p className="text-sm text-muted-foreground">
                Update your password regularly to keep your account secure.
              </p>
            </div>
            <PasswordChangeDialog />
          </div>
        </div>
      </div>
    </div>
  );
}
