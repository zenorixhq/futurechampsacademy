"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Asterisk from "@/components/common/Asterisk";
import CourseCard from "./CourseCard";
import CourseRowArrows from "./CourseRowArrows";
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
  initialSlug?: string;
}

export default function CourseCatalogAccordion({
  courses,
  careersImageSrc,
  initialSlug,
}: CourseCatalogAccordionProps) {
  const validInitial =
    initialSlug && courses.some((c) => c.slug === initialSlug)
      ? initialSlug
      : courses[0]?.slug ?? null;

  const [activeSlug, setActiveSlug] = useState<string | null>(validInitial);
  const [hasSwitched, setHasSwitched] = useState(false);

  const didInitRef = React.useRef(false);
  const gridRef = React.useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (didInitRef.current) return;
    didInitRef.current = true;

    const params = new URLSearchParams(window.location.search);
    const queryCourse = params.get("course");
    const hash = window.location.hash.replace(/^#/, "");
    const targetSlug =
      (queryCourse && courses.some((c) => c.slug === queryCourse) && queryCourse) ||
      (hash && hash !== "programs" && courses.some((c) => c.slug === hash) && hash) ||
      null;

    if (!targetSlug) return;

    const timer = window.setTimeout(() => {
      setActiveSlug((prev) => {
        if (targetSlug !== prev) {
          setHasSwitched(true);
          return targetSlug;
        }
        return prev;
      });

      window.requestAnimationFrame(() => {
        const cardEl = document.getElementById(targetSlug);
        const gridEl = cardEl?.parentElement;
        if (cardEl && gridEl && gridEl.scrollWidth > gridEl.clientWidth) {
          gridEl.scrollTo({ left: cardEl.offsetLeft, behavior: "smooth" });
        }

        const detailsEl = document.getElementById("course-details");
        if (!detailsEl) return;

        if (window.matchMedia("(max-width: 767px)").matches) {
          detailsEl.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
          const detailsTop = detailsEl.getBoundingClientRect().top + window.scrollY;
          const targetY = Math.max(0, detailsTop - window.innerHeight * 0.48);
          window.scrollTo({ top: targetY, behavior: "smooth" });
        }
      });
    }, 50);

    return () => window.clearTimeout(timer);
  }, [courses]);

  useEffect(() => {
    if (!hasSwitched) return;
    gsap.registerPlugin(ScrollTrigger);
    const timer = window.setTimeout(() => ScrollTrigger.refresh(), 120);
    return () => window.clearTimeout(timer);
  }, [activeSlug, hasSwitched]);

  const activeCourse =
    courses.find((c) => c.slug === activeSlug) ?? courses[0] ?? null;

  const handleSelectCourse = (slug: string) => {
    if (slug !== activeCourse?.slug) {
      setHasSwitched(true);
      setActiveSlug(slug);
      window.history.replaceState(null, "", `?course=${encodeURIComponent(slug)}#programs`);
    }
    window.requestAnimationFrame(() => {
      const el = document.getElementById("course-details");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  if (!activeCourse) return null;

  const showSelector = courses.length > 1;

  return (
    <>
      {showSelector && (
        <section
          id="programs"
          className={styles.section}
          aria-label="Course selector"
          style={{ scrollMarginTop: "80px" }}
        >
          <div className={styles.container}>
            <div className={styles.headerRow}>
              <div className={styles.header}>
                <span className={styles.eyebrow}>
                  <Asterisk /> OUR PROGRAMS
                </span>
                <h2 className={styles.title}>Explore Our Courses</h2>
                <p className={styles.desc}>
                  Select a program below to view its full overview, curriculum modules, and career opportunities.
                </p>
              </div>
              <CourseRowArrows gridRef={gridRef} itemCount={courses.length} />
            </div>

            <div ref={gridRef} className={styles.grid}>
              {courses.map((course) => {
                const isSelected = activeCourse.slug === course.slug;
                return (
                  <div key={course.id} id={course.slug}>
                    <CourseCard
                      course={course}
                      isExpanded={isSelected}
                      onToggle={() => handleSelectCourse(course.slug)}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <div
        id="course-details"
        key={activeCourse.id}
        style={{
          scrollMarginTop: "80px",
          borderTop: showSelector ? "1px solid var(--color-border)" : undefined,
          background: showSelector ? "rgba(4, 12, 20, 0.55)" : undefined,
        }}
      >
        {showSelector && (
          <div
            style={{
              maxWidth: "1300px",
              margin: "0 auto",
              padding: "clamp(48px, 6vw, 72px) clamp(20px, 5vw, 40px) 0",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "flex-end",
              justifyContent: "space-between",
              gap: "20px",
            }}
          >
            <div>
              {activeCourse.subtitle && (
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    fontSize: "13px",
                    fontWeight: 700,
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    color: "var(--color-accent)",
                    marginBottom: "12px",
                  }}
                >
                  <Asterisk /> {activeCourse.subtitle}
                </span>
              )}
              <h2
                style={{
                  fontSize: "clamp(28px, 4vw, 44px)",
                  fontWeight: 700,
                  lineHeight: 1.12,
                  letterSpacing: "-0.02em",
                  color: "#fff",
                  margin: 0,
                }}
              >
                {activeCourse.title}
              </h2>
            </div>

            <Link href="/contact" className="btn-primary">
              <span>Enquire About This Course</span>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>
          </div>
        )}

        <CourseOverviewSection
          overview={activeCourse.overview}
          quote={activeCourse.quote}
          practicalExperience={activeCourse.practicalExperience}
          animateOnMount={hasSwitched}
        />

        {activeCourse.modules.length > 0 ? (
          <CurriculumAccordion
            modules={activeCourse.modules}
            animateOnMount={hasSwitched}
          />
        ) : (
          <section
            style={{
              padding: "clamp(60px, 8vw, 100px) clamp(20px, 5vw, 40px)",
              maxWidth: "1300px",
              margin: "0 auto",
            }}
          >
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                fontSize: "14px",
                fontWeight: 700,
                letterSpacing: "2px",
                textTransform: "uppercase",
                color: "var(--color-accent)",
                marginBottom: "16px",
              }}
            >
              <Asterisk /> CURRICULUM
            </span>
            <h2
              style={{
                fontSize: "clamp(32px, 4vw, 48px)",
                fontWeight: 700,
                color: "#fff",
                margin: "0 0 14px 0",
              }}
            >
              What you&apos;ll learn
            </h2>
            <p
              style={{
                color: "var(--color-text-muted)",
                fontSize: "17px",
                lineHeight: 1.6,
                margin: "0 0 24px 0",
                maxWidth: "640px",
              }}
            >
              Curriculum modules for this program are being finalized. Get in touch with our team for the latest syllabus.
            </p>
            <Link href="/contact" className="btn-secondary">
              Request Syllabus
            </Link>
          </section>
        )}

        <CareerOutcomesSection
          imageSrc={careersImageSrc}
          opportunities={activeCourse.careerOpportunities}
          animateOnMount={hasSwitched}
        />

        {!showSelector && (
          <div
            style={{
              maxWidth: "1300px",
              margin: "0 auto",
              padding: "0 clamp(20px, 5vw, 40px) clamp(40px, 6vw, 72px)",
            }}
          >
            <Link href="/contact" className="btn-primary">
              <span>Enquire About This Course</span>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
