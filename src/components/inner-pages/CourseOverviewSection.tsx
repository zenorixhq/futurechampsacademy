"use client";

import React, { useRef } from "react";
import styles from "./CourseOverviewSection.module.css";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Asterisk from "@/components/common/Asterisk";

interface CourseOverviewSectionProps {
  overview: string;
  quote?: string | null;
  practicalExperience: string[];
}

export default function CourseOverviewSection({
  overview,
  quote,
  practicalExperience,
}: CourseOverviewSectionProps) {
  const containerRef = useRef<HTMLElement>(null);
  
  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);

    gsap.fromTo(".overview-anim", 
      { y: 50, opacity: 0 },
      {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 70%",
        },
        y: 0,
        opacity: 1,
        duration: 1.2,
        stagger: 0.2,
        ease: "power3.out",
      }
    );
  }, { scope: containerRef });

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
