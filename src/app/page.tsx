import React from "react";
import type { Metadata } from "next";
import Header from "@/components/home/Header";
import MainContent from "@/components/home/MainContent";
import Footer from "@/components/home/Footer";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Future Champs Digital Academy | Sports Digital Marketing & Media Programs",
  description: "Practical diplomas and specialized programs in sports digital marketing, media relations, and multimedia production with Kannur Warriors FC fieldwork.",
  keywords: ["Sports Digital Marketing", "Football Media", "Kannur Warriors FC", "Sports Management", "Digital Academy"],
  openGraph: {
    title: "Future Champs Digital Academy",
    description: "Turn your passion for sports into a profession with practical sports digital marketing and multimedia programs.",
    images: ["/assets/images/kannur-warriors-logo.png"],
  },
};

export default function HomePage() {
  return (
    <>
      <Header />
      <MainContent />
      <Footer />
    </>
  );
}
