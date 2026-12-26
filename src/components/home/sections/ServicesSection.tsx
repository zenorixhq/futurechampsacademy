"use client";

import React, { useRef } from "react";
import styles from "./ServicesSection.module.css";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import { scrollReveal } from "@/lib/motion";
import CourseCard, { type CourseCardData } from "@/components/courses/CourseCard";

interface ServicesSectionProps {
  courses: CourseCardData[];
}

export default function ServicesSection({ courses }: ServicesSectionProps) {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      scrollReveal(".services-header-anim", {
        trigger: containerRef.current,
        stagger: 0.12,
      });

      scrollReveal(".services-card-anim", {
        trigger: containerRef.current,
        start: "top 75%",
        stagger: 0.12,
        from: { y: 50 },
      });
    },
    { scope: containerRef }
  );

  return (
    <section ref={containerRef} className={styles.servicesSection} id="course">
      <div className={styles.container}>
        {/* Header Row */}
        <div className={styles.headerRow}>
          <div className={`${styles.titleColumn} services-header-anim`}>
            <div className={styles.sectionTitleWrapper}>
              <h2 className={styles.sectionSubtitle}>OUR COURSES</h2>
              <h2 className={styles.sectionTitle}>Programs Built for Sport</h2>
            </div>
          </div>

          <div className={`${styles.buttonColumn} services-header-anim`}>
            <p className={styles.description}>
              Explore practical diplomas and specialized programs designed with real clubs, live fieldwork, and industry mentors.
            </p>
            <div className={styles.buttonWrapper}>
              <Link href="/course" className={styles.primaryButton}>
                <span className={styles.buttonIcon}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="7" y1="17" x2="17" y2="7" />
                    <polyline points="7 7 17 7 17 17" />
                  </svg>
                </span>
                <span className={styles.buttonText}>View All Courses</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Courses Grid */}
        {courses.length === 0 ? (
          <div
            style={{
              border: "1px solid var(--color-border)",
              borderRadius: "20px",
              padding: "48px 24px",
              textAlign: "center",
              color: "var(--color-text-muted)",
            }}
          >
            New programs are coming soon.
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(310px, 1fr))",
              gap: "28px",
              width: "100%",
            }}
          >
            {courses.map((course) => (
              <CourseCard
                key={course.slug}
                course={course}
                className="services-card-anim"
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
