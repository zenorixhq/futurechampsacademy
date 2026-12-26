import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import CourseForm from "../CourseForm";
import { createCourse } from "../actions";

export default async function NewCoursePage() {
  const session = await getSession();
  if (!session) redirect("/admin/login");

  return (
    <>
      <h1 className="adminPageTitle">New course</h1>
      <p className="adminPageSub">Create a program with highlights and curriculum modules.</p>
      <div className="adminPanel">
        <CourseForm action={createCourse} />
      </div>
    </>
  );
}
