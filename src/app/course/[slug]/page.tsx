import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";
import InnerHero from "@/components/inner-pages/InnerHero";
import CourseOverviewSection from "@/components/inner-pages/CourseOverviewSection";
import CurriculumAccordion from "@/components/inner-pages/CurriculumAccordion";
import CareerOutcomesSection from "@/components/inner-pages/CareerOutcomesSection";
import HowItWorkSection from "@/components/home/sections/HowItWorkSection";
import EditorialCTASection from "@/components/inner-pages/EditorialCTASection";
import prisma from "@/lib/prisma";
import { parseCurriculum } from "@/lib/courses";
import { getSiteImages, sitePhoto } from "@/lib/site-images";

export const revalidate = 60;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const course = await prisma.course.findUnique({ where: { slug } });

  if (!course || !course.published) {
    return { title: "Course Not Found — Future Champs Digital Academy" };
  }

  return {
    title: `${course.title} — Future Champs Digital Academy`,
    description: course.shortDescription || course.overview,
  };
}

export default async function CourseDetailPage({ params }: Props) {
  const { slug } = await params;
  const [course, photos] = await Promise.all([
    prisma.course.findUnique({ where: { slug } }),
    getSiteImages(["course-careers", "course-editorial"]),
  ]);

  if (!course || !course.published) {
    notFound();
  }

  const modules = parseCurriculum(course.curriculum);

  return (
    <>
      <Header />
      <main>
        <InnerHero
          eyebrow={course.subtitle || "Course Details"}
          titleTop={course.title}
          desc={course.shortDescription || course.overview}
          ghost="COURSE"
          placeholderLabel="Course Image"
          {...(course.image ? { imageSrc: course.image, imageAlt: course.title } : {})}
        />

        <CourseOverviewSection
          overview={course.overview}
          quote={course.quote}
          practicalExperience={course.practicalExperience}
        />

        {modules.length > 0 && <CurriculumAccordion modules={modules} />}

        <CareerOutcomesSection
          imageSrc={sitePhoto(photos, "course-careers")}
          opportunities={course.careerOpportunities}
        />

        <HowItWorkSection />

        <EditorialCTASection imageSrc={sitePhoto(photos, "course-editorial")} />
      </main>
      <Footer />
    </>
  );
}
