"use client";

import Image from "next/image";
import Banner from "@/components/banner";
import AuthenticateSkillsSection from "@/components/authenticate-skills-section";
import WhyChooseSection from "@/components/why-choose-section";
import LoginSection from "@/components/login-section";
import TestimonialsSection from "@/components/testimonials-section";
import LetterCarousel from "@/components/letter-carousel";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* 4-Slide Hero Banner aligned cleanly below the fixed header */}
      <Banner />

      {/* Highlight Tag & Interactive Letter Carousel */}
      <section className="relative bg-white pt-8 pb-6">
        <div className="max-w-7xl mx-auto px-6 mb-6">
          <div className="bg-[#f6c648] text-[#00418d] py-3 px-6 inline-block transform skew-x-12 shadow-sm">
            <div className="transform -skew-x-12">
              <h2 className="text-lg md:text-xl font-bold">
                SkillKwiz – Verified Skills, Simplified Hiring
              </h2>
            </div>
          </div>
        </div>

        <LetterCarousel />
      </section>

      {/* Main Content Sections with reduced, consistent vertical gaps */}
      <div className="bg-white">
        <AuthenticateSkillsSection />
        <WhyChooseSection />
        <TestimonialsSection />
        <LoginSection />
      </div>
    </div>
  );
}