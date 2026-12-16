"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

const bannerSlides = [
  {
    id: 1,
    title: "Assessments in Secure Centers",
    description:
      "Verified, proctored skill evaluations conducted in secure testing centers for complete hiring confidence.",
    image: "/images/homepage/Carousel/Secure Center.jpg",
    ctaText: "Get Started",
    ctaLink: "#login-section",
  },
  {
    id: 2,
    title: "Comprehensive Skill Library",
    description:
      "Evaluate candidates across hundreds of technical, domain, and behavioral skills tailored to your industry.",
    image: "/images/homepage/Carousel/Skill Library.jpg",
    ctaText: "Explore Skills",
    ctaLink: "/services",
  },
  {
    id: 3,
    title: "Flexible & Convenient Scheduling",
    description:
      "Candidates pick their preferred date, time, and test center seamlessly with automated reminders.",
    image: "/images/homepage/Carousel/Pick - Laptop.jpg",
    ctaText: "Schedule Now",
    ctaLink: "#login-section",
  },
  {
    id: 4,
    title: "Authenticated Candidate Identity",
    description:
      "Strict multi-factor and government ID verification ensures every skill score belongs to the right candidate.",
    image: "/images/homepage/Carousel/Drivers License.jpg",
    ctaText: "Learn More",
    ctaLink: "/about",
  },
];

export default function Banner() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % bannerSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + bannerSlides.length) % bannerSlides.length
    );
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % bannerSlides.length);
  };

  const slide = bannerSlides[currentSlide];

  return (
    <section className="relative w-full pt-20 md:pt-24 bg-[#0b192c]">
      <div className="relative w-full h-[460px] md:h-[560px] lg:h-[620px] overflow-hidden">
        {/* Background Slide Image */}
        <Image
          src={slide.image}
          alt={slide.title}
          fill
          priority
          className="object-cover object-center transition-all duration-700"
        />

        {/* Dark Gradient Overlay for Text Contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#081529]/90 via-[#081529]/65 to-transparent" />

        {/* Slide Content */}
        <div className="relative z-10 max-w-7xl mx-auto h-full flex items-center px-6 md:px-12">
          <div className="max-w-2xl text-white">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4">
              {slide.title}
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-gray-200 mb-8 leading-relaxed">
              {slide.description}
            </p>
            <Link
              href={slide.ctaLink}
              className="inline-block text-white font-semibold py-3 px-8 rounded-full bg-[#f73d5c] text-base md:text-lg hover:bg-[#e02d4b] transition-colors shadow-lg"
            >
              {slide.ctaText}
            </Link>
          </div>
        </div>

        {/* Left / Right Navigation Arrows */}
        <button
          onClick={prevSlide}
          aria-label="Previous slide"
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-black/40 text-white hover:bg-black/70 transition-colors"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={nextSlide}
          aria-label="Next slide"
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-black/40 text-white hover:bg-black/70 transition-colors"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* 4 Slide Indicator Dots */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3">
          {bannerSlides.map((s, idx) => (
            <button
              key={s.id}
              onClick={() => setCurrentSlide(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-3 rounded-full transition-all ${
                idx === currentSlide
                  ? "w-8 bg-[#f73d5c]"
                  : "w-3 bg-white/60 hover:bg-white"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}