"use client";

import { useState } from "react";
import { Info, Calendar, Clock, CheckCircle2, X } from "lucide-react";

export default function ScheduleAssessment() {
  const [selectedCompany, setSelectedCompany] = useState<string>("microsoft");
  const [showThankYou, setShowThankYou] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowThankYou(true);
  };

  return (
    <div className="text-white">
      <h1 className="text-3xl font-semibold text-center mb-2">
        Schedule Assessment
      </h1>
      <p className="text-center text-gray-200 mb-6">
        Register for your preferred skill assessment slot
      </p>

      <form onSubmit={handleSubmit} className="space-y-6">
        <p className="text-center text-base md:text-lg">
          Great!! Multiple employers have authorised you to take a skill
          assessment with SkillKwizz. Choose one. You can revisit this page to
          schedule for others.
        </p>

        {/* Company Selection */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { id: "microsoft", label: "Microsoft" },
            { id: "google", label: "Google" },
            { id: "amazon", label: "Amazon" },
          ].map((comp) => (
            <button
              type="button"
              key={comp.id}
              className={`flex items-center justify-center gap-2 bg-[#333333] rounded px-4 py-3 text-white hover:bg-[#444444] ${
                selectedCompany === comp.id ? "border-2 border-green-500" : ""
              }`}
              onClick={() => setSelectedCompany(comp.id)}
            >
              <span
                className={`w-4 h-4 rounded-full ${
                  selectedCompany === comp.id ? "bg-green-500" : "bg-gray-500"
                }`}
              ></span>
              {comp.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { id: "facebook1", label: "Facebook" },
            { id: "facebook2", label: "Meta" },
          ].map((comp) => (
            <button
              type="button"
              key={comp.id}
              className={`flex items-center justify-center gap-2 bg-[#333333] rounded px-4 py-3 text-white hover:bg-[#444444] ${
                selectedCompany === comp.id ? "border-2 border-green-500" : ""
              }`}
              onClick={() => setSelectedCompany(comp.id)}
            >
              <span
                className={`w-4 h-4 rounded-full ${
                  selectedCompany === comp.id ? "bg-green-500" : "bg-gray-500"
                }`}
              ></span>
              {comp.label}
            </button>
          ))}
        </div>

        {/* Info Box */}
        <div className="bg-[#2d5184]/80 rounded-lg p-4 flex items-start gap-3">
          <Info className="w-6 h-6 text-white mt-1 shrink-0" />
          <p>
            Selected employer has authorized you to take an assessment for C#,
            SQL Server, Web2.0, and React.
          </p>
        </div>

        {/* Form Fields */}
        <div className="space-y-4">
          <div>
            <label className="block mb-2">Select Country</label>
            <select className="w-full bg-[#333333] rounded px-4 py-3 text-white focus:outline-none">
              <option>India</option>
              <option>United States</option>
              <option>United Kingdom</option>
            </select>
          </div>

          <div>
            <label className="block mb-2">Select Zip Code</label>
            <select className="w-full bg-[#333333] rounded px-4 py-3 text-white focus:outline-none">
              <option>560025 - Bengaluru</option>
              <option>110001 - New Delhi</option>
              <option>400001 - Mumbai</option>
            </select>
          </div>

          <div>
            <label className="block mb-2">Select Testing Centre</label>
            <select className="w-full bg-[#333333] rounded px-4 py-3 text-white focus:outline-none">
              <option>SkillKwiz Secure Centre - Prestige Kada</option>
              <option>SkillKwiz Secure Centre - Koramangala</option>
              <option>SkillKwiz Secure Centre - Whitefield</option>
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block mb-2">Select a Date</label>
              <div className="flex items-center bg-[#333333] rounded px-4 py-3 text-white">
                <input
                  type="text"
                  defaultValue="12"
                  placeholder="MM"
                  className="w-12 bg-transparent focus:outline-none text-center"
                />
                <span className="mx-1">|</span>
                <input
                  type="text"
                  defaultValue="20"
                  placeholder="DD"
                  className="w-12 bg-transparent focus:outline-none text-center"
                />
                <span className="mx-1">|</span>
                <input
                  type="text"
                  defaultValue="2026"
                  placeholder="YYYY"
                  className="w-16 bg-transparent focus:outline-none text-center"
                />
                <Calendar className="ml-auto w-5 h-5" />
              </div>
            </div>

            <div>
              <label className="block mb-2">Select Time</label>
              <div className="flex items-center bg-[#333333] rounded px-4 py-3 text-white">
                <input
                  type="text"
                  defaultValue="10"
                  placeholder="HH"
                  className="w-12 bg-transparent focus:outline-none text-center"
                />
                <span className="mx-1">|</span>
                <input
                  type="text"
                  defaultValue="30"
                  placeholder="MM"
                  className="w-12 bg-transparent focus:outline-none text-center"
                />
                <span className="mx-1">|</span>
                <input
                  type="text"
                  defaultValue="AM"
                  placeholder="AM"
                  className="w-12 bg-transparent focus:outline-none text-center"
                />
                <Clock className="ml-auto w-5 h-5" />
              </div>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex justify-center pt-4">
          <button
            type="submit"
            className="px-20 py-3 rounded-md bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] text-white hover:opacity-90 font-semibold shadow-lg transition-all"
          >
            Submit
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
              Your skill assessment slot has been scheduled successfully. A
              confirmation has been registered for your selected testing centre.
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