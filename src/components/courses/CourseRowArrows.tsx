"use client";

import React, { useCallback, useEffect, useState } from "react";
import styles from "./CoursesGridSection.module.css";

interface CourseRowArrowsProps {
  gridRef: React.RefObject<HTMLDivElement | null>;
  itemCount: number;
}

export default function CourseRowArrows({ gridRef, itemCount }: CourseRowArrowsProps) {
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(itemCount > 2);

  const updateScrollState = useCallback(() => {
    const el = gridRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(maxScroll > 4 && el.scrollLeft < maxScroll - 4);
  }, [gridRef]);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;

    const raf = window.requestAnimationFrame(updateScrollState);
    el.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);

    return () => {
      window.cancelAnimationFrame(raf);
      el.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [gridRef, updateScrollState, itemCount]);

  if (itemCount <= 2) return null;

  const scrollByTwo = (dir: -1 | 1) => {
    const el = gridRef.current;
    if (!el) return;
    const gap = parseFloat(window.getComputedStyle(el).columnGap || "28") || 28;
    const step = el.clientWidth + gap;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <div className={styles.arrowControls} aria-label="Scroll courses">
      <button
        type="button"
        onClick={() => scrollByTwo(-1)}
        disabled={!canPrev}
        className={styles.arrowBtn}
        aria-label="Previous courses"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <line x1="19" y1="12" x2="5" y2="12" />
          <polyline points="12 19 5 12 12 5" />
        </svg>
      </button>
      <button
        type="button"
        onClick={() => scrollByTwo(1)}
        disabled={!canNext}
        className={styles.arrowBtn}
        aria-label="Next courses"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <line x1="5" y1="12" x2="19" y2="12" />
          <polyline points="12 5 19 12 12 19" />
        </svg>
      </button>
    </div>
  );
}
