"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import { scrollReveal } from "@/lib/motion";
import Asterisk from "@/components/common/Asterisk";
import styles from "./CertificationSection.module.css";

export default function CertificationSection() {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      scrollReveal(".cert-anim", {
        trigger: containerRef.current,
        start: "top 80%",
        stagger: 0.12,
        from: { y: 40 },
      });
    },
    { scope: containerRef }
  );

  return (
    <section ref={containerRef} className={styles.section} id="certification">
      <div className={styles.container}>
        <div className={`${styles.card} cert-anim`}>
          <div className={styles.glow} aria-hidden="true" />

          <div className={styles.content}>
            <span className={styles.eyebrow}>
              <Asterisk /> EUROPEAN CERTIFICATION
            </span>
            <h2 className={styles.title}>
              Receive European certification from{" "}
              <span className={styles.accent}>Barcelona.</span>
            </h2>
            <p className={styles.desc}>
              Opening doors to international career opportunities across global
              football clubs, sports leagues, agencies, and broadcasting networks.
            </p>
            <div className={styles.actions}>
              <Link href="/course" className="btn-primary">
                <span>Explore Courses</span>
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
          </div>

          <div className={styles.badgeCol}>
            <div className={styles.seal}>
              <span className={styles.sealIcon} aria-hidden="true">
                <svg
                  width="36"
                  height="36"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="8" r="6" />
                  <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
                </svg>
              </span>
              <span className={styles.sealLabel}>BARCELONA · EUROPE</span>
              <strong className={styles.sealTitle}>
                Certified International
                <br />
                Credential
              </strong>
              <span className={styles.sealSub}>Global Sports Recognition</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
