import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import CredentialsForm from "./CredentialsForm";
import { updateAdminCredentials } from "./actions";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const session = await getSession();
  if (!session) redirect("/admin/login");

  return (
    <>
      <h1 className="adminPageTitle">Account settings</h1>
      <p className="adminPageSub">
        Update your admin login email or reset your password.
      </p>
      <div className="adminPanel" style={{ maxWidth: 520 }}>
        <CredentialsForm
          currentEmail={session.email}
          action={updateAdminCredentials}
        />
      </div>
    </>
  );
}
