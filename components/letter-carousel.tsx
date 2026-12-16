"use client";

import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

interface CarouselSlide {
  letters: string[];
  title: string;
  description: string;
  backgroundImage: string;
}

const slides: CarouselSlide[] = [
  {
    letters: ["S", "K", "I", "L", "L"],
    title: "Skill Assessment",
    description: "Evaluate your knowledge with our comprehensive skill tests",
    backgroundImage: "/images/homepage/Carousel/Drivers License.jpg",
  },
  {
    letters: ["Q", "U", "I", "Z"],
    title: "Quiz Excellence",
    description: "Interactive quizzes designed by industry experts",
    backgroundImage: "/images/homepage/Carousel/Pick - Laptop.jpg",
  },
  {
    letters: ["L", "E", "A", "R", "N"],
    title: "Learning Journey",
    description: "Continuous improvement through personalized feedback",
    backgroundImage: "/images/homepage/Carousel/Secure Center.jpg",
  },
  {
    letters: ["H", "I", "R", "E"],
    title: "Hiring Simplified",
    description: "Connect verified skills with the right opportunities",
    backgroundImage: "/images/homepage/Carousel/Skill Library.jpg",
  },
];

export default function LetterCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  }, []);

  useEffect(() => {
    const interval = setInterval(nextSlide, 4500);
    return () => clearInterval(interval);
  }, [nextSlide]);

  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="relative overflow-hidden rounded-2xl bg-white shadow-xl border border-gray-100">
        <div className="relative h-[360px] md:h-[400px] w-full">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`absolute inset-0 w-full h-full transition-all duration-700 ease-in-out ${
                index === currentSlide
                  ? "opacity-100 translate-x-0 z-10"
                  : index < currentSlide
                  ? "opacity-0 -translate-x-full z-0"
                  : "opacity-0 translate-x-full z-0"
              }`}
            >
              {/* Clear, unblurred Background Image */}
              <div className="absolute inset-0 z-0">
                <Image
                  src={slide.backgroundImage}
                  alt={`${slide.title} background`}
                  fill
                  className="object-cover object-center"
                  priority={index === 0}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/40 to-black/30" />
              </div>

              <div className="flex flex-col justify-center items-center h-full relative z-10 px-6">
                {/* Animated Letters Row */}
                <div className="flex justify-center items-center mb-6 gap-3 md:gap-4">
                  {slide.letters.map((letter, letterIndex) => (
                    <div
                      key={letterIndex}
                      className="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 flex items-center justify-center bg-gradient-to-br from-[#00418d] to-[#0066cc] text-white text-2xl sm:text-3xl md:text-4xl font-bold rounded-xl shadow-lg transform hover:scale-110 transition-transform duration-300"
                    >
                      {letter}
                    </div>
                  ))}
                </div>

                {/* Slide Text */}
                <div className="text-center max-w-2xl">
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-2 drop-shadow">
                    {slide.title}
                  </h3>
                  <p className="text-base md:text-lg text-white/95 drop-shadow">
                    {slide.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation buttons */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2.5 rounded-full shadow-md z-20 transition-transform hover:scale-105"
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-6 w-6 text-[#00418d]" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2.5 rounded-full shadow-md z-20 transition-transform hover:scale-105"
          aria-label="Next slide"
        >
          <ChevronRight className="h-6 w-6 text-[#00418d]" />
        </button>

        {/* Indicators */}
        <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-20">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-2.5 rounded-full transition-all ${
                index === currentSlide ? "bg-[#f73e5d] w-8" : "bg-white/80 w-2.5"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}