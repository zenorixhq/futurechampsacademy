"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import prisma from "@/lib/prisma";
import { getSession } from "@/lib/session";
import { storeImage } from "@/lib/storage";
import { parseCurriculum, slugify } from "@/lib/courses";

export type CourseFormState = { error?: string } | undefined;

async function requireSession() {
  const session = await getSession();
  if (!session) redirect("/admin/login");
}

function isUniqueSlugError(e: unknown): boolean {
  return (
    typeof e === "object" &&
    e !== null &&
    (e as { code?: string }).code === "P2002"
  );
}

async function resolveImage(formData: FormData): Promise<{ url?: string | null; error?: string }> {
  const file = formData.get("imageFile");
  if (file instanceof File && file.size > 0) {
    try {
      return { url: await storeImage(file, "courses") };
    } catch (e) {
      return { error: e instanceof Error ? e.message : "Image upload failed." };
    }
  }
  if (formData.get("removeImage") === "on") {
    return { url: null };
  }
  const current = String(formData.get("currentImage") ?? "").trim();
  return { url: current || null };
}

function parseLines(raw: FormDataEntryValue | null): string[] {
  return String(raw ?? "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

function parseCourseForm(formData: FormData) {
  const title = String(formData.get("title") ?? "").trim();
  const rawSlug = String(formData.get("slug") ?? "").trim();
  const slug = slugify(rawSlug || title);
  const subtitle = String(formData.get("subtitle") ?? "").trim() || null;
  const shortDescription = String(formData.get("shortDescription") ?? "").trim() || null;
  const overview = String(formData.get("overview") ?? "").trim();
  const quote = String(formData.get("quote") ?? "").trim() || null;
  const highlights = parseLines(formData.get("highlights"));
  const practicalExperience = parseLines(formData.get("practicalExperience"));
  const careerOpportunities = parseLines(formData.get("careerOpportunities"));
  const orderRaw = parseInt(String(formData.get("order") ?? "0"), 10);
  const order = Number.isNaN(orderRaw) ? 0 : orderRaw;
  const published = formData.get("published") === "on";
  const showOnHome = formData.get("showOnHome") === "on";

  let curriculumRaw: unknown = [];
  const curriculumJson = String(formData.get("curriculumJson") ?? "").trim();
  if (curriculumJson) {
    try {
      curriculumRaw = JSON.parse(curriculumJson);
    } catch {
      curriculumRaw = [];
    }
  }
  const curriculum = parseCurriculum(curriculumRaw);

  return {
    title,
    slug,
    subtitle,
    shortDescription,
    overview,
    quote,
    highlights,
    practicalExperience,
    careerOpportunities,
    curriculum,
    order,
    published,
    showOnHome,
  };
}

function revalidateCourses() {
  revalidatePath("/");
  revalidatePath("/course");
  revalidatePath("/course/[slug]", "page");
  revalidatePath("/admin/courses");
  revalidatePath("/sitemap.xml");
}

export async function createCourse(
  _prevState: CourseFormState,
  formData: FormData
): Promise<CourseFormState> {
  await requireSession();

  const data = parseCourseForm(formData);
  if (!data.title || !data.slug || !data.overview) {
    return { error: "Title, slug, and overview are required." };
  }

  const image = await resolveImage(formData);
  if (image.error) return { error: image.error };

  try {
    await prisma.course.create({
      data: {
        ...data,
        curriculum: data.curriculum as unknown as object[],
        image: image.url ?? null,
      },
    });
  } catch (e) {
    if (isUniqueSlugError(e)) {
      return { error: "That slug is already used by another course." };
    }
    console.error(e);
    return { error: "Could not save the course. Please try again." };
  }

  revalidateCourses();
  redirect("/admin/courses");
}

export async function updateCourse(
  _prevState: CourseFormState,
  formData: FormData
): Promise<CourseFormState> {
  await requireSession();

  const id = String(formData.get("id") ?? "").trim();
  if (!id) return { error: "Missing course id." };

  const data = parseCourseForm(formData);
  if (!data.title || !data.slug || !data.overview) {
    return { error: "Title, slug, and overview are required." };
  }

  const image = await resolveImage(formData);
  if (image.error) return { error: image.error };

  try {
    await prisma.course.update({
      where: { id },
      data: {
        ...data,
        curriculum: data.curriculum as unknown as object[],
        image: image.url ?? null,
      },
    });
  } catch (e) {
    if (isUniqueSlugError(e)) {
      return { error: "That slug is already used by another course." };
    }
    console.error(e);
    return { error: "Could not update the course. Please try again." };
  }

  revalidateCourses();
  redirect("/admin/courses");
}

export async function deleteCourse(id: string) {
  await requireSession();
  await prisma.course.delete({ where: { id } }).catch(() => null);
  revalidateCourses();
}
