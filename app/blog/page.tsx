"use client";
import Image from "next/image";
import { useState } from "react";

export default function BlogPage() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const handleDownloadArticle = (title: string, subtitle: string) => {
    const content = `SkillKwiz Knowledge Resource (Sample Download)
================================================
Title   : ${title}
Category: ${subtitle}
Source  : SkillKwiz Skill Assessment Insights

Summary:
Continuous skill verification and structured assessments help organizations and professionals benchmark real-world capabilities accurately.
`;
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${title.slice(0, 30).replace(/[^a-zA-Z0-9]+/g, "_")}_SkillKwiz.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const indicatorClasses = (index: number) =>
    `h-1.5 rounded-full transition-all duration-300 ${
      hoveredIndex === index ? "w-64 bg-[#00418d]" : "w-24 bg-[#c3dfff]"
    }`;

  const blogPosts = [
    {
      img: "/images/blogpage/1.png",
      title: "The Importance of Upskilling in Today's Job Market",
      subtitle: "Why Upskilling Matters in 2025",
    },
    {
      img: "/images/blogpage/2.png",
      title: "How Gamified Learning Enhances Skill Retention",
      subtitle: "The Psychology Behind Gamification",
    },
    {
      img: "/images/blogpage/3.png",
      title: "Soft Skills vs. Hard Skills: What Matters More?",
      subtitle: "The Difference Between Soft and Hard Skills",
    },
  ];

  const knowledgeArticles = [
    {
      img: "/images/blogpage/6.png",
      alt: "Online learning",
      tag: "Trends to Watch in 2025",
      title: "The Future of Online Learning",
    },
    {
      img: "/images/blogpage/7.png",
      alt: "Career skills",
      tag: "Trends to Watch in 2025",
      title: "5 Essential Skills to Boost Your Career in 2025",
    },
    {
      img: "/images/blogpage/8.png",
      alt: "Gamification",
      tag: "Trends to Watch in 2025",
      title: "How Gamification Enhances Learning & Engagement",
    },
    {
      img: "/images/blogpage/1.png",
      alt: "Career boost",
      tag: "Trends to Watch in 2025",
      title: "5 Essential Skills to Boost Your Career in 2025",
    },
    {
      img: "/images/blogpage/4.png",
      alt: "Microlearning",
      tag: "Trends to Watch in 2025",
      title: "The Power of Microlearning",
    },
    {
      img: "/images/blogpage/2.png",
      alt: "Learning revolution",
      tag: "Trends to Watch in 2025",
      title: "Revolutionizing the Way We Learn",
    },
  ];

  return (
    <section className="w-full bg-white pt-28 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-center mb-3">
            Mastering Knowledge &amp; Growth
          </h2>
          <p className="text-center max-w-3xl mx-auto mb-6 text-gray-600">
            In a world of constant change, continuous learning is the key to
            success. Click any blue link below to download a sample resource.
          </p>

          {/* Indicators */}
          <div className="flex justify-center gap-2 mb-8">
            {blogPosts.map((_, index) => (
              <div key={index} className={indicatorClasses(index)} />
            ))}
          </div>

          {/* Featured Blog Posts */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {blogPosts.map((post, index) => (
              <div
                key={index}
                className="flex flex-col group"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div className="relative mb-3 overflow-hidden rounded-lg">
                  <Image
                    src={post.img}
                    alt={post.title}
                    width={380}
                    height={240}
                    className="w-full h-auto object-cover"
                  />
                </div>
                <h3 className="text-lg font-bold mb-1">{post.title}</h3>
                <button
                  type="button"
                  onClick={() => handleDownloadArticle(post.title, post.subtitle)}
                  className="text-left text-sm text-[#00418d] hover:underline font-semibold cursor-pointer"
                >
                  {post.subtitle}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Secondary Blog Posts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="flex flex-col h-full">
            <div className="relative h-60 mb-3 rounded-lg overflow-hidden">
              <Image
                src="/images/blogpage/4.png"
                alt="Tech skills"
                width={580}
                height={240}
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="text-xl font-bold mb-1">
              Top 10 Tech Skills That Can Land You a High-Paying Job
            </h3>
            <button
              type="button"
              onClick={() =>
                handleDownloadArticle(
                  "Top 10 Tech Skills That Can Land You a High-Paying Job",
                  "Why Tech Skills Are Essential in 2025"
                )
              }
              className="text-left text-sm text-[#00418d] hover:underline font-semibold cursor-pointer"
            >
              Why Tech Skills Are Essential in 2025
            </button>
          </div>

          <div className="flex flex-col h-full">
            <div className="relative h-60 mb-3 rounded-lg overflow-hidden">
              <Image
                src="/images/blogpage/5.png"
                alt="Learning motivation"
                width={580}
                height={240}
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="text-xl font-bold mb-1">
              How to Stay Motivated While Learning New Skills
            </h3>
            <button
              type="button"
              onClick={() =>
                handleDownloadArticle(
                  "How to Stay Motivated While Learning New Skills",
                  "Why Motivation Is Key to Skill Development"
                )
              }
              className="text-left text-sm text-[#00418d] hover:underline font-semibold cursor-pointer"
            >
              Why Motivation Is Key to Skill Development
            </button>
          </div>
        </div>

        {/* Knowledge Articles */}
        <div>
          <h2 className="text-3xl font-bold mb-3">
            Mastering Knowledge &amp; Growth
          </h2>
          <p className="max-w-4xl mb-8 text-gray-600">
            Knowledge is the foundation of growth. Embrace new ideas, sharpen
            your skills, and stay inspired with insights that empower you to
            achieve more in both your personal and professional journey.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {knowledgeArticles.map((article, idx) => (
              <div key={idx} className="flex gap-4 items-center">
                <div className="w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden">
                  <Image
                    src={article.img}
                    alt={article.alt}
                    width={96}
                    height={96}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <button
                    type="button"
                    onClick={() =>
                      handleDownloadArticle(article.title, article.tag)
                    }
                    className="text-left text-sm text-[#00418d] hover:underline font-semibold mb-1 cursor-pointer block"
                  >
                    {article.tag}
                  </button>
                  <h3 className="text-lg font-bold">{article.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}