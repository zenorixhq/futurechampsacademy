import React from "react";
import type { Metadata } from "next";
import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";
import CourseHeroSection from "@/components/inner-pages/CourseHeroSection";
import CourseCatalogAccordion from "@/components/courses/CourseCatalogAccordion";
import HowItWorkSection from "@/components/home/sections/HowItWorkSection";
import EditorialCTASection from "@/components/inner-pages/EditorialCTASection";
import prisma from "@/lib/prisma";
import { parseCurriculum } from "@/lib/courses";
import { getSiteImages, sitePhoto } from "@/lib/site-images";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Courses — Future Champs Digital Academy",
  description:
    "Explore practical diplomas and specialized programs in sports digital marketing, media relations, broadcast production, and athlete branding.",
};

export default async function CoursesPage() {
  const [rawCourses, photos] = await Promise.all([
    prisma.course.findMany({
      where: { published: true },
      orderBy: [{ order: "asc" }, { createdAt: "asc" }],
    }),
    getSiteImages(["course-careers", "course-editorial"]),
  ]);

  const courses = rawCourses.map((c) => ({
    id: c.id,
    slug: c.slug,
    title: c.title,
    subtitle: c.subtitle,
    shortDescription: c.shortDescription,
    overview: c.overview,
    quote: c.quote,
    image: c.image,
    highlights: c.highlights,
    practicalExperience: c.practicalExperience,
    careerOpportunities: c.careerOpportunities,
    modules: parseCurriculum(c.curriculum),
  }));

  return (
    <>
      <Header />
      <main>
        <CourseHeroSection />
        <CourseCatalogAccordion
          courses={courses}
          careersImageSrc={sitePhoto(photos, "course-careers")}
        />
        <HowItWorkSection />
        <EditorialCTASection imageSrc={sitePhoto(photos, "course-editorial")} />
      </main>
      <Footer />
    </>
  );
}
