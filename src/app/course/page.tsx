import React from "react";
import type { Metadata } from "next";
import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";
import CourseHeroSection from "@/components/inner-pages/CourseHeroSection";
import CoursesGridSection from "@/components/courses/CoursesGridSection";
import EditorialCTASection from "@/components/inner-pages/EditorialCTASection";
import prisma from "@/lib/prisma";
import { getSiteImages, sitePhoto } from "@/lib/site-images";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Courses — Future Champs Digital Academy",
  description:
    "Explore practical diplomas and specialized programs in sports digital marketing, media relations, broadcast production, and athlete branding.",
};

export default async function CoursesPage() {
  const [courses, photos] = await Promise.all([
    prisma.course.findMany({
      where: { published: true },
      orderBy: [{ order: "asc" }, { createdAt: "asc" }],
      select: {
        slug: true,
        title: true,
        subtitle: true,
        image: true,
        highlights: true,
      },
    }),
    getSiteImages(["course-editorial"]),
  ]);

  return (
    <>
      <Header />
      <main>
        <CourseHeroSection />
        <CoursesGridSection courses={courses} />
        <EditorialCTASection imageSrc={sitePhoto(photos, "course-editorial")} />
      </main>
      <Footer />
    </>
  );
}
