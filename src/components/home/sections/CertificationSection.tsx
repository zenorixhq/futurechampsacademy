"use client";

import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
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
            <Image
              src="/assets/images/itti-logo.png"
              alt="ITTI Sports Institute Barcelona"
              width={490}
              height={753}
              className={styles.sealLogo}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
