import { PasswordChangeForm } from '@/components/account/password-change-form';

export default function ChangePasswordPage() {
  return (
    <div className="container max-w-md py-10">
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Change Password</h1>
          <p className="text-muted-foreground">
            Update your password to keep your account secure.
          </p>
        </div>
        <PasswordChangeForm />
      </div>
    </div>
  );
}
