import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import LeaderForm from "../LeaderForm";
import { createLeader } from "../actions";

export const dynamic = "force-dynamic";

export default async function NewLeaderPage() {
  const session = await getSession();
  if (!session) redirect("/admin/login");

  return (
    <>
      <h1 className="adminPageTitle">New leader</h1>
      <p className="adminPageSub">Add a member to the leadership section on /about.</p>
      <div className="adminPanel">
        <LeaderForm action={createLeader} />
      </div>
    </>
  );
}
