import { notFound, redirect } from "next/navigation";
import prisma from "@/lib/prisma";
import { getSession } from "@/lib/session";
import CourseForm from "../../CourseForm";
import { updateCourse } from "../../actions";

export const dynamic = "force-dynamic";

export default async function EditCoursePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await getSession();
  if (!session) redirect("/admin/login");

  const { id } = await params;
  const course = await prisma.course.findUnique({ where: { id } });
  if (!course) notFound();

  return (
    <>
      <h1 className="adminPageTitle">Edit course</h1>
      <p className="adminPageSub">{course.title}</p>
      <div className="adminPanel">
        <CourseForm action={updateCourse} course={course} />
      </div>
    </>
  );
}
