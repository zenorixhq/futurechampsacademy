import React from "react";
import HeroSection from "./sections/HeroSection";
import TickerSection from "./sections/TickerSection";
import CertificationSection from "./sections/CertificationSection";
import AboutAgencySection from "./sections/AboutAgencySection";
import CoursesGridSection from "@/components/courses/CoursesGridSection";
import ServicesSection from "./sections/ServicesSection";
import FacultySection from "./sections/FacultySection";
import WhyChooseUsSection from "./sections/WhyChooseUsSection";
import JoinAgencySection from "./sections/JoinAgencySection";
import HowItWorkSection from "./sections/HowItWorkSection";
import FeaturesSection from "./sections/FeaturesSection";
import AgencyBenefitsSection from "./sections/AgencyBenefitsSection";
import LatestNewsSection from "./sections/LatestNewsSection";
import prisma from "@/lib/prisma";
import { getSiteImage, isRealImage } from "@/lib/site-images";

export default async function MainContent() {
  const [projects, partnerImg, facultyData, courses] = await Promise.all([
    prisma.project.findMany({ orderBy: { order: "asc" } }),
    getSiteImage("partner-photo"),
    prisma.faculty.findMany({
      where: { category: { in: ["core", "guest"] } },
      orderBy: { order: "asc" },
    }),
    prisma.course.findMany({
      where: { published: true, showOnHome: true },
      orderBy: [{ order: "asc" }, { createdAt: "asc" }],
      select: {
        slug: true,
        title: true,
        subtitle: true,
        image: true,
        highlights: true,
      },
    }),
  ]);

  return (
    <main>
      <HeroSection />
      <TickerSection />
      <CertificationSection />
      <AboutAgencySection />
      <CoursesGridSection
        id="programs"
        courses={courses}
        eyebrow="OUR PROGRAMS"
        title="Programs Built for Sport"
        description="Explore practical diplomas and specialized programs designed with real clubs, live fieldwork, and industry mentors."
        hideWhenEmpty
      />
      <ServicesSection />
      <FacultySection facultyData={facultyData} />
      <WhyChooseUsSection partnerPhoto={isRealImage(partnerImg?.url) ? partnerImg.url : undefined} />
      <JoinAgencySection />
      <HowItWorkSection />
      <FeaturesSection
        projects={projects.map((p) => ({
          id: p.id,
          title: p.title,
          categories: p.categories,
          image: isRealImage(p.image) ? p.image : null,
          imageAlt: p.imageAlt,
        }))}
      />
      <AgencyBenefitsSection />
      <LatestNewsSection />
    </main>
  );
}
