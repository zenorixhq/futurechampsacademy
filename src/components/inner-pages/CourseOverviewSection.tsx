"use client";

import React, { useRef } from "react";
import styles from "./CourseOverviewSection.module.css";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Asterisk from "@/components/common/Asterisk";

import { prefersReducedMotion } from "@/lib/motion";

interface CourseOverviewSectionProps {
  overview: string;
  quote?: string | null;
  practicalExperience: string[];
  animateOnMount?: boolean;
}

export default function CourseOverviewSection({
  overview,
  quote,
  practicalExperience,
  animateOnMount = false,
}: CourseOverviewSectionProps) {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.registerPlugin(ScrollTrigger);

      gsap.fromTo(
        ".overview-anim",
        { y: animateOnMount ? 24 : 50, opacity: 0 },
        {
          ...(animateOnMount
            ? {}
            : {
                scrollTrigger: {
                  trigger: containerRef.current,
                  start: "top 90%",
                },
              }),
          y: 0,
          opacity: 1,
          duration: animateOnMount ? 0.55 : 1.0,
          stagger: animateOnMount ? 0.08 : 0.15,
          ease: "power3.out",
        }
      );
    },
    { scope: containerRef, dependencies: [animateOnMount] }
  );

  return (
    <section ref={containerRef} className={styles.overviewSection}>
      <div className={styles.container}>
        <div className={styles.grid}>
          
          <div className={styles.contentCol}>
            <span className={`${styles.eyebrow} overview-anim`}>
              <Asterisk /> WHY THIS COURSE?
            </span>
            <h2 className={`${styles.title} overview-anim`}>The Industry Demands It.</h2>
            
            <p className={`${styles.desc} overview-anim`}>
              {overview}
            </p>
            
            {quote && (
              <p className={`${styles.quote} overview-anim`}>
                &quot;{quote}&quot;
              </p>
            )}
          </div>

          {practicalExperience.length > 0 && (
            <div className={`${styles.listCol} overview-anim`}>
              <h3 className={styles.listTitle}>PRACTICAL EXPERIENCE</h3>
              <ul className={styles.practicalList}>
                {practicalExperience.map((item, idx) => (
                  <li key={idx} className={styles.practicalItem}>
                    <Asterisk /> <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

        </div>
      </div>
    </section>
  );
}
