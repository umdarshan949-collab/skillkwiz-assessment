"use client";

import Image from "next/image";
import Link from "next/link";
import { Play } from "lucide-react";
import { useRef, useState } from "react";

export default function AboutPage() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlayVideo = () => {
    if (videoRef.current) {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative w-full bg-[#00418d] text-white overflow-hidden pt-24">
        <video
          className="absolute top-0 left-0 w-full h-full object-cover z-0 opacity-40"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src="/images/homepage/banner_video.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="max-w-7xl mx-auto px-6 py-12 relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">
            ELEVATE YOUR BUSINESS
          </h1>
          <p className="text-center max-w-3xl mx-auto text-sm md:text-base mb-6">
            Skill Assessments Done With The Utmost Knowledge, Integrity, Trust,
            Respect And Security. Our Objective Is To Provide You With Accurate
            Insights Into The Skill Levels Of Your Current And Prospective
            Workforce.
          </p>
          <div className="flex justify-center">
            <Link
              href="/#login-section"
              className="bg-[#f73e5d] text-white px-8 py-3 rounded-md font-medium hover:bg-opacity-90 transition-all shadow-md"
            >
              Sign Up
            </Link>
          </div>
        </div>
        <div className="absolute right-0 top-0 h-full w-1/2 opacity-25 pointer-events-none">
          <Image
            src="/images/homepage/home_globe.gif"
            alt="SkillKwiz assessment platform"
            width={600}
            height={400}
            unoptimized
            className="w-full h-auto object-contain"
          />
        </div>
      </section>

      {/* Features Section (Vision, Mission, Purpose with smooth GIF animations) */}
      <section className="w-full bg-white py-8">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-6">
          <div className="group bg-white hover:bg-[#00418d] transition-all duration-300 p-6 rounded-xl shadow-lg border border-gray-100 flex flex-col items-center text-center">
            <Image
              src="/images/aboutpage/eye.gif"
              alt="Our Vision"
              width={120}
              height={120}
              unoptimized
              className="w-24 h-24 object-contain mb-3 rounded-lg bg-white p-1"
            />
            <h3 className="text-[#272727] font-bold text-lg group-hover:text-white transition-colors duration-300 mb-2">
              OUR VISION
            </h3>
            <p className="text-sm text-gray-600 group-hover:text-white/95 transition-colors duration-300">
              We envision a future where skill assessments empower companies to
              grow confidently by hiring and developing talent based on data,
              not guesswork.
            </p>
          </div>

          <div className="group bg-white hover:bg-[#00418d] transition-all duration-300 p-6 rounded-xl shadow-lg border border-gray-100 flex flex-col items-center text-center">
            <Image
              src="/images/aboutpage/mission.gif"
              alt="Our Mission"
              width={120}
              height={120}
              unoptimized
              className="w-24 h-24 object-contain mb-3 rounded-lg bg-white p-1"
            />
            <h3 className="text-[#272727] font-bold text-lg group-hover:text-white transition-colors duration-300 mb-2">
              OUR MISSION
            </h3>
            <p className="text-sm text-gray-600 group-hover:text-white/95 transition-colors duration-300">
              To deliver secure, standardized, and unbiased skill evaluations
              that connect verified talent with global opportunities.
            </p>
          </div>

          <div className="group bg-white hover:bg-[#00418d] transition-all duration-300 p-6 rounded-xl shadow-lg border border-gray-100 flex flex-col items-center text-center">
            <Image
              src="/images/aboutpage/purpose.gif"
              alt="Our Purpose"
              width={120}
              height={120}
              unoptimized
              className="w-24 h-24 object-contain mb-3 rounded-lg bg-white p-1"
            />
            <h3 className="text-[#272727] font-bold text-lg group-hover:text-white transition-colors duration-300 mb-2">
              OUR PURPOSE
            </h3>
            <p className="text-sm text-gray-600 group-hover:text-white/95 transition-colors duration-300">
              Creating lasting stakeholder value by replacing guesswork in
              recruitment with authenticated, actionable skill intelligence.
            </p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="w-full bg-white py-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="w-full md:w-1/2">
              <h2 className="text-3xl md:text-4xl font-bold text-[#00418d] mb-4">
                Who We Are ?
              </h2>
              <p className="text-[#272727] mb-4">
                We are your partner in skill assessment. Our expertise lies in
                assessing skill levels in people and quantifying them with
                precision and integrity.
              </p>
              <p className="text-sm text-[#272727] italic mb-3">
                &ldquo;SkillKwiz has a single purpose and that is to create
                stakeholder value.&rdquo;
              </p>
              <p className="text-sm font-semibold text-[#272727]">
                - Venugopal B A
                <br />
                <span className="font-normal text-gray-600">CEO, SkillKwiz</span>
              </p>
            </div>

            <div className="w-full md:w-1/2 grid grid-cols-3 gap-4 items-center">
              <Image
                src="/images/aboutpage/about_who_we_are-0.png"
                alt="Team collaboration 1"
                height={240}
                width={180}
                className="rounded-lg w-full h-auto object-cover shadow-md hover:-translate-y-1 transition-transform duration-300"
              />
              <Image
                src="/images/aboutpage/about_who_we_are-1.png"
                alt="Team collaboration 2"
                height={240}
                width={180}
                className="rounded-lg w-full h-auto object-cover shadow-md hover:-translate-y-1 transition-transform duration-300"
              />
              <Image
                src="/images/aboutpage/about_who_we_are-2.png"
                alt="Team collaboration 3"
                height={240}
                width={180}
                className="rounded-lg w-full h-auto object-cover shadow-md hover:-translate-y-1 transition-transform duration-300"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CEO Section */}
      <section className="w-full bg-white py-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="w-full md:w-1/3">
              <div className="relative rounded-lg overflow-hidden shadow-lg">
                <div className="bg-[#f73e5d] p-4">
                  <Image
                    src="/images/aboutpage/Venugopal.png"
                    alt="Venugopal B A - CEO"
                    width={300}
                    height={300}
                    className="w-full h-auto rounded"
                  />
                </div>
                <div className="bg-[#f73e5d] text-white text-center py-2.5 font-bold text-xl">
                  CEO
                </div>
              </div>
            </div>
            <div className="w-full md:w-2/3">
              <p className="text-[#272727] mb-4 leading-relaxed">
                Venugopal B A, a veteran leader in the IT industry with
                experience spanning 24 years in senior leadership roles, has
                chosen to take on the mantle of leading SkillKwiz. His
                understanding of one of the key challenges faced by the services
                sector gave birth to the vision that is SkillKwiz today.
              </p>
              <p className="text-[#272727] leading-relaxed">
                With a rich background in the technology industry, he aims to
                establish SkillKwiz as an AI first and foremost company. He is
                poised to take SkillKwiz to its next level of growth by turning
                it into a company that is shaped entirely by the market it
                serves.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Video Section with Actual Thumbnail & Working Playback */}
      <section className="w-full bg-white py-8">
        <div className="max-w-5xl mx-auto px-6">
          <div className="relative rounded-xl overflow-hidden shadow-xl bg-black">
            <video
              ref={videoRef}
              className="w-full aspect-video object-cover"
              controls
              preload="metadata"
              playsInline
              poster="/images/aboutpage/about_video.png"
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onEnded={() => setIsPlaying(false)}
            >
              <source
                src="/images/aboutpage/about_video.mp4"
                type="video/mp4"
              />
              Your browser does not support the video tag.
            </video>

            {!isPlaying && (
              <div
                onClick={handlePlayVideo}
                className="absolute inset-0 flex items-center justify-center bg-black/25 cursor-pointer group"
              >
                <div className="w-20 h-20 bg-[#f73e5d] group-hover:bg-[#00418d] rounded-full flex items-center justify-center shadow-2xl transition-all transform group-hover:scale-110">
                  <Play className="w-10 h-10 text-white ml-1 fill-white" />
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}