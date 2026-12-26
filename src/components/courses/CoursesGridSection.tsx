"use client";

import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { scrollReveal } from "@/lib/motion";
import Asterisk from "@/components/common/Asterisk";
import CourseCard, { type CourseCardData } from "./CourseCard";
import CourseRowArrows from "./CourseRowArrows";
import styles from "./CoursesGridSection.module.css";

interface CoursesGridSectionProps {
  courses: CourseCardData[];
  id?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  hideWhenEmpty?: boolean;
}

export default function CoursesGridSection({
  courses,
  id,
  eyebrow = "OUR PROGRAMS",
  title = "Explore Our Courses",
  description = "Choose a program designed with real clubs, live fieldwork, and industry mentors.",
  hideWhenEmpty = false,
}: CoursesGridSectionProps) {
  const containerRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (hideWhenEmpty && courses.length === 0) return;
      scrollReveal(".courses-header-anim", { trigger: containerRef.current });
      scrollReveal(".course-card-anim", {
        trigger: containerRef.current,
        start: "top 75%",
        stagger: 0.12,
        from: { y: 50 },
      });
    },
    { scope: containerRef }
  );

  if (hideWhenEmpty && courses.length === 0) {
    return null;
  }

  return (
    <section ref={containerRef} id={id} className={styles.section}>
      <div className={styles.container}>
        <div className={`${styles.headerRow} courses-header-anim`}>
          <div className={styles.header}>
            <span className={styles.eyebrow}>
              <Asterisk /> {eyebrow}
            </span>
            <h2 className={styles.title}>{title}</h2>
            <p className={styles.desc}>{description}</p>
          </div>
          <CourseRowArrows gridRef={gridRef} itemCount={courses.length} />
        </div>

        {courses.length === 0 ? (
          <div className={styles.empty}>
            <p>New programs are coming soon. Check back shortly!</p>
          </div>
        ) : (
          <div ref={gridRef} className={styles.grid}>
            {courses.map((course) => (
              <CourseCard
                key={course.slug}
                course={course}
                className="course-card-anim"
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
