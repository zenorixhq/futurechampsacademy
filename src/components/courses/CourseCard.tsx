"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "./CourseCard.module.css";

export interface CourseCardData {
  slug: string;
  title: string;
  subtitle?: string | null;
  image?: string | null;
  highlights: string[];
}

interface CourseCardProps {
  course: CourseCardData;
  className?: string;
  onToggle?: () => void;
  isExpanded?: boolean;
  href?: string;
}

export default function CourseCard({
  course,
  className = "",
  onToggle,
  isExpanded = false,
  href,
}: CourseCardProps) {
  const inner = (
    <>
      {course.image && (
        <Image
          src={course.image}
          alt={course.title}
          fill
          className={styles.bgImage}
          sizes="(max-width: 767px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      )}
      <div className={styles.overlay} aria-hidden="true" />

      <div className={styles.content}>
        <div className={styles.header}>
          <h3 className={styles.title}>{course.title}</h3>
          {course.subtitle && (
            <p className={styles.subtitle}>{course.subtitle}</p>
          )}
        </div>

        {course.highlights.length > 0 && (
          <ul className={styles.highlights}>
            {course.highlights.map((item, idx) => (
              <li key={idx} className={styles.highlightRow}>
                <svg
                  className={styles.checkIcon}
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}

        <div className={styles.footer}>
          <span className={styles.cta}>
            {onToggle ? (isExpanded ? "Viewing Details" : "See More") : "See More"}
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              style={
                onToggle
                  ? {
                      transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)",
                      transition: "transform 0.25s ease",
                    }
                  : undefined
              }
            >
              {onToggle ? (
                <polyline points="6 9 12 15 18 9" />
              ) : (
                <>
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </>
              )}
            </svg>
          </span>
        </div>
      </div>
    </>
  );

  if (onToggle) {
    return (
      <button
        type="button"
        onClick={onToggle}
        className={`${styles.card} ${isExpanded ? styles.cardActive : ""} ${className}`}
        aria-pressed={isExpanded}
        style={{ textAlign: "left", cursor: "pointer", font: "inherit" }}
      >
        {inner}
      </button>
    );
  }

  return (
    <Link
      href={href ?? `/course?course=${encodeURIComponent(course.slug)}#programs`}
      className={`${styles.card} ${className}`}
      aria-label={`View details for ${course.title}`}
    >
      {inner}
    </Link>
  );
}
