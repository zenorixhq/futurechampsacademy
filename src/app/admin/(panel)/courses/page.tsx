import Link from "next/link";
import { redirect } from "next/navigation";
import prisma from "@/lib/prisma";
import { getSession } from "@/lib/session";
import { parseCurriculum } from "@/lib/courses";
import { deleteCourse } from "./actions";
import DeleteCourseButton from "./DeleteCourseButton";

export const dynamic = "force-dynamic";

export default async function AdminCoursesPage() {
  const session = await getSession();
  if (!session) redirect("/admin/login");

  const courses = await prisma.course.findMany({
    orderBy: [{ order: "asc" }, { createdAt: "asc" }],
  });

  return (
    <>
      <div className="adminHeaderRow">
        <div>
          <h1 className="adminPageTitle">Courses</h1>
          <p className="adminPageSub" style={{ marginBottom: 0 }}>
            Manage programs shown on the home page and /course.
          </p>
        </div>
        <Link href="/admin/courses/new" className="adminBtn">
          New course
        </Link>
      </div>

      {courses.length === 0 ? (
        <div className="adminPanel">
          <p className="adminEmpty">No courses yet. Click &quot;New course&quot; to add one.</p>
        </div>
      ) : (
        <div className="adminPanel">
          <table className="adminTable">
            <thead>
              <tr>
                <th>Image</th>
                <th>Title</th>
                <th>Status</th>
                <th>Modules</th>
                <th>Order</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {courses.map((course) => {
                const moduleCount = parseCurriculum(course.curriculum).length;
                return (
                  <tr key={course.id}>
                    <td>
                      {course.image ? (
                        <img src={course.image} alt="" className="adminThumb" />
                      ) : (
                        <div className="adminThumb" style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <span className="adminMuted">None</span>
                        </div>
                      )}
                    </td>
                    <td>
                      <div style={{ fontWeight: 600 }}>{course.title}</div>
                      {course.subtitle && <div className="adminMuted">{course.subtitle}</div>}
                    </td>
                    <td>
                      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                        <span className={course.published ? "adminBadge adminBadgeUnread" : "adminBadge"}>
                          {course.published ? "Published" : "Draft"}
                        </span>
                        {course.showOnHome && <span className="adminBadge">Home</span>}
                      </div>
                    </td>
                    <td>
                      {moduleCount}
                      {course.published && moduleCount === 0 && (
                        <div className="adminMuted" style={{ fontSize: 12 }}>
                          No modules
                        </div>
                      )}
                    </td>
                    <td>{course.order}</td>
                    <td>
                      <div className="adminRowActions">
                        {course.published && (
                          <Link
                            href={`/course?course=${encodeURIComponent(course.slug)}#programs`}
                            target="_blank"
                            className="adminBtn adminBtnSecondary adminBtnSmall"
                          >
                            View
                          </Link>
                        )}
                        <Link
                          href={`/admin/courses/${course.id}/edit`}
                          className="adminBtn adminBtnSecondary adminBtnSmall"
                        >
                          Edit
                        </Link>
                        <DeleteCourseButton action={deleteCourse.bind(null, course.id)} />
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
