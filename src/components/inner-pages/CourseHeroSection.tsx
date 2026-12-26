import InnerHero from "./InnerHero";
import { getSiteImage, isRealImage } from "@/lib/site-images";

export default async function CourseHeroSection() {
  const img = await getSiteImage("course-hero");
  return (
    <InnerHero
      eyebrow="Our Courses"
      titleTop="Programs built for"
      titleBottom="the business of sport."
      desc="Explore practical diplomas and specialized programs designed to equip you with the skills needed to thrive in modern sports broadcasting, marketing, and media."
      ghost="COURSES"
      placeholderLabel="Course Hero Image"
      {...(isRealImage(img?.url) ? { imageSrc: img.url, imageAlt: img.alt ?? "Courses" } : {})}
    />
  );
}
