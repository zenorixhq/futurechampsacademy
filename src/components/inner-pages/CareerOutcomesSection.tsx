"use client";
import GreyPlaceholder from "@/components/common/GreyPlaceholder";

import React, { useRef } from "react";
import styles from "./CareerOutcomesSection.module.css";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Asterisk from "@/components/common/Asterisk";
import Image from "next/image";

import { prefersReducedMotion } from "@/lib/motion";

interface CareerOutcomesSectionProps {
  imageSrc?: string | null;
  opportunities: string[];
  animateOnMount?: boolean;
}

export default function CareerOutcomesSection({
  imageSrc,
  opportunities,
  animateOnMount = false,
}: CareerOutcomesSectionProps) {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.registerPlugin(ScrollTrigger);

      gsap.fromTo(
        ".career-anim",
        { y: animateOnMount ? 20 : 40, opacity: 0 },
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
          duration: animateOnMount ? 0.5 : 0.9,
          stagger: animateOnMount ? 0.06 : 0.12,
          ease: "power2.out",
        }
      );
    },
    { scope: containerRef, dependencies: [animateOnMount] }
  );

  if (opportunities.length === 0) return null;

  return (
    <section ref={containerRef} className={styles.careerSection}>
      <div className={styles.container}>
        
        <div className={styles.grid}>
          <div className={styles.imageCol}>
            <div className={`${styles.imageWrapper} career-anim`}>
              {imageSrc ? (
                <Image src={imageSrc} alt="Careers Image" fill style={{ objectFit: 'cover' }} />
              ) : (
                <GreyPlaceholder label="Careers Image" />
              )}
            </div>
          </div>
          
          <div className={styles.contentCol}>
            <span className={`${styles.eyebrow} career-anim`}>
              <Asterisk /> CAREER OPPORTUNITIES
            </span>
            <h2 className={`${styles.title} career-anim`}>Work With:</h2>
            
            <div className={styles.careerList}>
              {opportunities.map((opportunity, idx) => (
                <div key={idx} className={`${styles.careerItem} career-anim`}>
                  <div className={styles.careerNumber}>{String(idx + 1).padStart(2, "0")}</div>
                  <div>
                    <h3 className={styles.careerTitle}>{opportunity}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
