import Link from "next/link";
import { redirect } from "next/navigation";
import prisma from "@/lib/prisma";
import { getSession } from "@/lib/session";
import { deleteLeader, importDefaultLeaders } from "./actions";

export const dynamic = "force-dynamic";

export default async function AdminLeadershipPage() {
  const session = await getSession();
  if (!session) redirect("/admin/login");

  const leaders = await prisma.leader.findMany({
    orderBy: [{ order: "asc" }, { createdAt: "asc" }],
  });

  return (
    <>
      <div className="adminHeaderRow">
        <div>
          <h1 className="adminPageTitle">Leadership</h1>
          <p className="adminPageSub" style={{ marginBottom: 0 }}>
            Manage the leadership team shown on the About page.
          </p>
        </div>
        <Link href="/admin/leadership/new" className="adminBtn">
          New leader
        </Link>
      </div>

      {leaders.length === 0 ? (
        <div className="adminPanel">
          <p className="adminEmpty" style={{ marginBottom: 16 }}>
            No custom leadership entries yet (currently showing the default 3 founders on /about).
          </p>
          <form action={importDefaultLeaders}>
            <button type="submit" className="adminBtn adminBtnSecondary">
              Import Default Leaders
            </button>
          </form>
        </div>
      ) : (
        <div className="adminPanel">
          <table className="adminTable">
            <thead>
              <tr>
                <th>Photo</th>
                <th>Name</th>
                <th>Role</th>
                <th>Order</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {leaders.map((leader) => (
                <tr key={leader.id}>
                  <td>
                    {leader.image ? (
                      <img src={leader.image} alt="" className="adminThumb" />
                    ) : (
                      <div
                        className="adminThumb"
                        style={{ display: "flex", alignItems: "center", justifyContent: "center" }}
                      >
                        <span className="adminMuted">None</span>
                      </div>
                    )}
                  </td>
                  <td style={{ fontWeight: 600 }}>{leader.name}</td>
                  <td className="adminMuted">{leader.role}</td>
                  <td>{leader.order}</td>
                  <td>
                    <div className="adminRowActions">
                      <Link
                        href={`/admin/leadership/${leader.id}/edit`}
                        className="adminBtn adminBtnSecondary adminBtnSmall"
                      >
                        Edit
                      </Link>
                      <form action={deleteLeader.bind(null, leader.id)}>
                        <button type="submit" className="adminBtn adminBtnDanger adminBtnSmall">
                          Delete
                        </button>
                      </form>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
