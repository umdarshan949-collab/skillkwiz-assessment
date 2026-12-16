"use client";

import { useState } from "react";
import { Upload, CheckCircle2, X } from "lucide-react";

export default function EmployerAssessmentRequest() {
  const [selectedSkills, setSelectedSkills] = useState<string[]>([
    "C++",
    "Python",
  ]);
  const [resumeName, setResumeName] = useState<string>("");
  const [showThankYou, setShowThankYou] = useState(false);

  const toggleSkill = (skill: string) => {
    if (selectedSkills.includes(skill)) {
      setSelectedSkills(selectedSkills.filter((s) => s !== skill));
    } else {
      setSelectedSkills([...selectedSkills, skill]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowThankYou(true);
  };

  return (
    <div className="text-white">
      <h1 className="text-3xl font-semibold text-center mb-2">
        Employer Skill
      </h1>
      <h1 className="text-3xl font-semibold text-center mb-6">
        Assessment Request
      </h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Candidate Name */}
        <div>
          <label className="block mb-2">Candidate Name</label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              required
              placeholder="First Name"
              className="w-full bg-[#333333] rounded px-4 py-3 text-white placeholder-gray-400 focus:outline-none"
            />
            <input
              type="text"
              required
              placeholder="Last Name"
              className="w-full bg-[#333333] rounded px-4 py-3 text-white placeholder-gray-400 focus:outline-none"
            />
          </div>
        </div>

        {/* Candidate Email */}
        <div>
          <label className="block mb-2">Candidate Email</label>
          <input
            type="email"
            required
            placeholder="Enter Email"
            className="w-full bg-[#333333] rounded px-4 py-3 text-white placeholder-gray-400 focus:outline-none"
          />
        </div>

        {/* Candidate Phone */}
        <div>
          <label className="block mb-2">Candidate Phone</label>
          <input
            type="tel"
            required
            placeholder="Enter Phone No."
            className="w-full bg-[#333333] rounded px-4 py-3 text-white placeholder-gray-400 focus:outline-none"
          />
        </div>

        {/* Candidate ID */}
        <div>
          <label className="block mb-2">Candidate ID</label>
          <select className="w-full bg-[#333333] rounded px-4 py-3 text-white focus:outline-none">
            <option>PAN Card</option>
            <option>Aadhar Card</option>
            <option>Voter ID</option>
            <option>Passport</option>
          </select>
        </div>

        {/* Upload Resume */}
        <div>
          <label className="block mb-2">
            Upload Resume <span className="text-red-500">*</span>
          </label>
          <label className="w-full bg-[#333333] rounded px-4 py-3 text-white hover:bg-[#444444] flex items-center cursor-pointer">
            <Upload className="w-5 h-5 mr-2" />
            <span>{resumeName || "Upload your Resume"}</span>
            <input
              type="file"
              className="hidden"
              accept=".pdf,.doc,.docx"
              onChange={(e) =>
                setResumeName(e.target.files?.[0]?.name || "")
              }
            />
          </label>
        </div>

        {/* Skills */}
        <div>
          <label className="block mb-2">Skills</label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <select className="w-full bg-[#333333] rounded px-4 py-3 text-white focus:outline-none">
              <option>Job Family</option>
              <option>IT</option>
              <option>Accounting</option>
              <option>Finance</option>
              <option>Law</option>
              <option>Pharmacy</option>
              <option>Architecture</option>
            </select>
            <select className="w-full bg-[#333333] rounded px-4 py-3 text-white focus:outline-none">
              <option>Skills Family</option>
              <option>Programming Languages</option>
              <option>Frameworks</option>
              <option>Databases</option>
            </select>
          </div>

          <div className="bg-[#333333] rounded p-4">
            <div className="flex flex-wrap gap-2">
              {["C++", "Python", "Java", "React", "SQL"].map((skill) => {
                const active = selectedSkills.includes(skill);
                return (
                  <button
                    type="button"
                    key={skill}
                    onClick={() => toggleSkill(skill)}
                    className={`px-3 py-1 rounded-full text-sm transition-colors ${
                      active
                        ? "bg-white text-black font-medium"
                        : "bg-gray-600 text-gray-200"
                    }`}
                  >
                    {skill}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Cost Unit */}
        <div>
          <label className="block mb-2">Cost Unit</label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <select className="w-full bg-[#333333] rounded px-4 py-3 text-white focus:outline-none">
              <option>HR</option>
              <option>Finance</option>
              <option>Operations</option>
            </select>
            <select className="w-full bg-[#333333] rounded px-4 py-3 text-white focus:outline-none">
              <option>Talent Acquisition</option>
              <option>Recruitment</option>
              <option>Staffing</option>
            </select>
          </div>

          <select className="w-full bg-[#333333] rounded px-4 py-3 text-white focus:outline-none">
            <option>TA-BU1</option>
            <option>TA-BU2</option>
            <option>TA-BU3</option>
          </select>
        </div>

        {/* Credit Cards */}
        <div>
          <label className="block mb-2">Credit Cards</label>
          <select className="w-full bg-[#333333] rounded px-4 py-3 text-white focus:outline-none">
            <option>ICICI Card</option>
            <option>HDFC Card</option>
            <option>SBI Card</option>
            <option>Axis Card</option>
          </select>
        </div>

        {/* Authorization Text */}
        <div className="text-center text-sm">
          <p>
            I authorize Delos Infosystems Private Limited to debit the credit
            card account stated above for US $40 as payment for conducting the
            skill assessment of specified job candidate.
          </p>
        </div>

        {/* Submit Button */}
        <div className="flex justify-center pt-2">
          <button
            type="submit"
            className="px-16 py-3 rounded-md bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] text-white font-semibold hover:opacity-90 shadow-lg transition-all"
          >
            Submit Request
          </button>
        </div>
      </form>

      {/* Thank You Popup */}
      {showThankYou && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-8 text-center text-gray-800 shadow-2xl relative">
            <button
              type="button"
              onClick={() => setShowThankYou(false)}
              aria-label="Close popup"
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-bold text-[#00418d] mb-2">
              Thank You!
            </h3>
            <p className="text-gray-600 mb-6">
              Your Employer Skill Assessment Request has been submitted
              successfully. The candidate will receive test center scheduling
              details shortly.
            </p>
            <button
              type="button"
              onClick={() => setShowThankYou(false)}
              className="bg-[#00418d] text-white px-8 py-2.5 rounded-lg font-medium hover:bg-opacity-90 transition-all"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
}