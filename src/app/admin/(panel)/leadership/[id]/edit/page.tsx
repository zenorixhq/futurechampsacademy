import { notFound, redirect } from "next/navigation";
import prisma from "@/lib/prisma";
import { getSession } from "@/lib/session";
import LeaderForm from "../../LeaderForm";
import { updateLeader } from "../../actions";

export const dynamic = "force-dynamic";

type EditLeaderPageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditLeaderPage({ params }: EditLeaderPageProps) {
  const session = await getSession();
  if (!session) redirect("/admin/login");

  const { id } = await params;
  const leader = await prisma.leader.findUnique({ where: { id } });
  if (!leader) notFound();

  return (
    <>
      <h1 className="adminPageTitle">Edit leader</h1>
      <p className="adminPageSub">{leader.name}</p>
      <div className="adminPanel">
        <LeaderForm action={updateLeader} leader={leader} />
      </div>
    </>
  );
}
