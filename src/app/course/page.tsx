import React from "react";
import type { Metadata } from "next";
import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";
import CourseHeroSection from "@/components/inner-pages/CourseHeroSection";
import CourseCatalogAccordion, {
  type ExpandableCourseItem,
} from "@/components/courses/CourseCatalogAccordion";
import HowItWorkSection from "@/components/home/sections/HowItWorkSection";
import EditorialCTASection from "@/components/inner-pages/EditorialCTASection";
import { courseData } from "@/data/content";
import prisma from "@/lib/prisma";
import { parseCurriculum } from "@/lib/courses";
import { getSiteImages, sitePhoto } from "@/lib/site-images";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Courses — Future Champs Digital Academy",
  description:
    "Explore practical diplomas and specialized programs in sports digital marketing, media relations, broadcast production, and athlete branding.",
};

const fallbackCourse: ExpandableCourseItem = {
  id: "default-diploma",
  slug: "diploma-in-sports-digital-marketing-multimedia",
  title: "Diploma in Sports Digital Marketing & Multimedia",
  subtitle: "3-Month Regular Program",
  shortDescription:
    "An intensive 3-month diploma designed to equip you with the practical skills needed to thrive in modern sports broadcasting, marketing, and media.",
  overview: courseData.overview,
  quote:
    "Sports organizations are actively looking for skilled digital marketing and multimedia professionals.",
  image: "/assets/images/kannur-warriors-champions.jpg",
  highlights: [
    "Mode: Offline & Online / Hybrid",
    "Stadium Fieldwork & Matchday Access",
    "Live Industry Expert Sessions",
    "Placement & Interview Preparation",
  ],
  practicalExperience: courseData.practicalExperience,
  careerOpportunities: courseData.careerOpportunities,
  modules: courseData.curriculum,
};

export default async function CoursesPage({
  searchParams,
}: {
  searchParams: Promise<{ course?: string }>;
}) {
  const [{ course: initialCourse }, rawCourses, photos] = await Promise.all([
    searchParams,
    prisma.course.findMany({
      where: { published: true },
      orderBy: [{ order: "asc" }, { createdAt: "asc" }],
    }),
    getSiteImages(["course-careers", "course-editorial"]),
  ]);

  const courses: ExpandableCourseItem[] =
    rawCourses.length > 0
      ? rawCourses.map((c) => ({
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
        }))
      : [fallbackCourse];

  return (
    <>
      <Header />
      <main>
        <CourseHeroSection />
        <CourseCatalogAccordion
          courses={courses}
          careersImageSrc={sitePhoto(photos, "course-careers")}
          initialSlug={initialCourse}
        />
        <HowItWorkSection />
        <EditorialCTASection imageSrc={sitePhoto(photos, "course-editorial")} />
      </main>
      <Footer />
    </>
  );
}
