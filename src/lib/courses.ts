import type { Prisma } from "@prisma/client";

export interface CourseModule {
  title: string;
  points: string[];
  assignment?: string;
}

/** Safely parses a Course's JSON curriculum field into typed modules. */
export function parseCurriculum(raw: Prisma.JsonValue | unknown): CourseModule[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .map((item): CourseModule | null => {
      if (!item || typeof item !== "object") return null;
      const obj = item as Record<string, unknown>;
      const title = typeof obj.title === "string" ? obj.title.trim() : "";
      if (!title) return null;
      const points = Array.isArray(obj.points)
        ? obj.points
            .map((p) => (typeof p === "string" ? p.trim() : ""))
            .filter(Boolean)
        : [];
      const assignment =
        typeof obj.assignment === "string" && obj.assignment.trim()
          ? obj.assignment.trim()
          : undefined;
      return assignment ? { title, points, assignment } : { title, points };
    })
    .filter((m): m is CourseModule => m !== null);
}

/** Converts a course title into a URL-safe lowercase slug. */
export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}
