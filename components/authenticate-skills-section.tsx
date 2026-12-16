import Image from "next/image";

export default function AuthenticateSkillsSection() {
  return (
    <section className="py-10 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left side images */}
          <div className="relative w-full md:w-1/3 h-[300px] md:h-[360px]">
            <div className="absolute top-0 left-0 w-[75%] h-[78%] transform -rotate-6 hover:rotate-0 transition-transform duration-300 z-10 shadow-lg rounded-lg overflow-hidden">
              <Image
                src="/images/homepage/skills_1.png"
                alt="Professional working at night"
                width={350}
                height={420}
                className="object-cover w-full h-full"
              />
            </div>
            <div className="absolute bottom-0 right-2 w-[75%] h-[78%] transform rotate-3 hover:rotate-0 transition-transform duration-300 shadow-lg rounded-lg overflow-hidden">
              <Image
                src="/images/homepage/skills_2.png"
                alt="Professional in tech environment"
                width={350}
                height={420}
                className="object-cover w-full h-full"
              />
            </div>
          </div>

          {/* Center content */}
          <div className="w-full md:w-1/3 text-center my-4 md:my-0 z-20 px-2">
            <h2 className="text-3xl font-bold text-[#00418d] mb-3">
              Authenticate Skills,
              <br />
              Simplify Hiring
            </h2>
            <p className="text-gray-700 text-sm md:text-base leading-relaxed">
              SkillKwiz ensures professionals are evaluated accurately in their
              chosen fields. Our secure testing centers provide authenticated
              skill assessments, giving you instant access to verified
              reports—eliminating the need for lengthy technical interviews.
            </p>
          </div>

          {/* Right side images */}
          <div className="relative w-full md:w-1/3 h-[300px] md:h-[360px]">
            <div className="absolute top-0 right-0 w-[75%] h-[78%] transform rotate-6 hover:rotate-0 transition-transform duration-300 z-10 shadow-lg rounded-lg overflow-hidden">
              <Image
                src="/images/homepage/skills_3.png"
                alt="Professional at workstation"
                width={350}
                height={420}
                className="object-cover w-full h-full"
              />
            </div>
            <div className="absolute bottom-0 left-2 w-[75%] h-[78%] transform -rotate-3 hover:rotate-0 transition-transform duration-300 shadow-lg rounded-lg overflow-hidden">
              <Image
                src="/images/homepage/skills_4.png"
                alt="Business professional looking at digital interface"
                width={350}
                height={420}
                className="object-cover w-full h-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}