"use client";

import React, { useEffect, useState } from "react";
import Asterisk from "@/components/common/Asterisk";
import CourseCard from "./CourseCard";
import CourseOverviewSection from "@/components/inner-pages/CourseOverviewSection";
import CurriculumAccordion from "@/components/inner-pages/CurriculumAccordion";
import CareerOutcomesSection from "@/components/inner-pages/CareerOutcomesSection";
import type { CourseModule } from "@/lib/courses";
import styles from "./CoursesGridSection.module.css";

export interface ExpandableCourseItem {
  id: string;
  slug: string;
  title: string;
  subtitle: string | null;
  shortDescription: string | null;
  overview: string;
  quote: string | null;
  image: string | null;
  highlights: string[];
  practicalExperience: string[];
  careerOpportunities: string[];
  modules: CourseModule[];
}

interface CourseCatalogAccordionProps {
  courses: ExpandableCourseItem[];
  careersImageSrc?: string | null;
}

export default function CourseCatalogAccordion({
  courses,
  careersImageSrc,
}: CourseCatalogAccordionProps) {
  const [expandedSlug, setExpandedSlug] = useState<string | null>(
    courses[0]?.slug ?? null
  );

  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, "");
    if (hash && courses.some((c) => c.slug === hash)) {
      setExpandedSlug(hash);
      const el = document.getElementById(hash);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [courses]);

  const activeCourse = courses.find((c) => c.slug === expandedSlug) ?? null;

  return (
    <>
      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.header}>
            <span className={styles.eyebrow}>
              <Asterisk /> OUR PROGRAMS
            </span>
            <h2 className={styles.title}>Explore Our Courses</h2>
            <p className={styles.desc}>
              Click any program below to expand its full overview, curriculum modules, and career opportunities.
            </p>
          </div>

          {courses.length === 0 ? (
            <div className={styles.empty}>
              <p>New programs are coming soon. Check back shortly!</p>
            </div>
          ) : (
            <div className={styles.grid}>
              {courses.map((course) => {
                const isExpanded = expandedSlug === course.slug;
                return (
                  <div key={course.id} id={course.slug}>
                    <CourseCard
                      course={course}
                      isExpanded={isExpanded}
                      onToggle={() =>
                        setExpandedSlug((prev) =>
                          prev === course.slug ? null : course.slug
                        )
                      }
                    />
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {activeCourse && (
        <div
          id={`details-${activeCourse.slug}`}
          style={{
            borderTop: "1px solid var(--color-border)",
            background: "rgba(4, 12, 20, 0.55)",
          }}
        >
          <CourseOverviewSection
            overview={activeCourse.overview}
            quote={activeCourse.quote}
            practicalExperience={activeCourse.practicalExperience}
          />
          {activeCourse.modules.length > 0 && (
            <CurriculumAccordion modules={activeCourse.modules} />
          )}
          <CareerOutcomesSection
            imageSrc={careersImageSrc}
            opportunities={activeCourse.careerOpportunities}
          />
        </div>
      )}
    </>
  );
}
