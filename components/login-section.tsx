"use client";

import Image from "next/image";
import { useState } from "react";
import { CheckCircle2, X } from "lucide-react";

export default function LoginSection() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [showThankYou, setShowThankYou] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("candidate");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowThankYou(true);
  };

  return (
    <section id="login-section" className="py-10 bg-[#f4f8fc]">
      <div className="max-w-5xl mx-auto px-6">
        <div className="bg-white rounded-2xl overflow-hidden shadow-xl border border-blue-100 flex flex-col md:flex-row">
          {/* Left side - Light Visual Image replacing dark Skill Assessment Library graphic */}
          <div className="w-full md:w-1/2 p-8 bg-gradient-to-br from-sky-50 via-white to-blue-50 flex flex-col items-center justify-center text-center">
            <div className="relative w-full max-w-sm h-64 mb-4">
              <Image
                src="/images/homepage/futurism-perspective-digital-nomads-lifestyle 1.png"
                alt="SkillKwiz Modern Skill Assessment"
                fill
                className="object-contain rounded-xl"
              />
            </div>
            <h3 className="text-2xl font-bold text-[#00418d] mb-2">
              Verify Your Expertise
            </h3>
            <p className="text-sm text-gray-600 max-w-xs">
              Join thousands of professionals and employers using authenticated
              skill reports to accelerate hiring.
            </p>
          </div>

          {/* Right side - Sign In / Sign Up Form */}
          <div className="w-full md:w-1/2 bg-[#00418d] p-8 flex items-center">
            <div className="w-full">
              {/* Toggle Tabs */}
              <div className="flex rounded-lg bg-[#002f66] p-1 mb-6">
                <button
                  type="button"
                  onClick={() => setIsSignUp(false)}
                  className={`flex-1 py-2 text-sm font-semibold rounded-md transition-all ${
                    !isSignUp
                      ? "bg-[#f73e5d] text-white shadow"
                      : "text-blue-200 hover:text-white"
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => setIsSignUp(true)}
                  className={`flex-1 py-2 text-sm font-semibold rounded-md transition-all ${
                    isSignUp
                      ? "bg-[#f73e5d] text-white shadow"
                      : "text-blue-200 hover:text-white"
                  }`}
                >
                  Sign Up
                </button>
              </div>

              <h2 className="text-xl font-bold text-white mb-5">
                {isSignUp
                  ? "Create Your SkillKwiz Account"
                  : "Sign in to SkillKwiz"}
              </h2>

              <form onSubmit={handleSubmit} className="space-y-4">
                {isSignUp && (
                  <>
                    <div>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Full Name"
                        className="w-full bg-white text-gray-800 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00a8e8]"
                      />
                    </div>
                    <div>
                      <select
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        className="w-full bg-white text-gray-800 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00a8e8]"
                      >
                        <option value="candidate">Register as Candidate</option>
                        <option value="employer">Register as Employer</option>
                      </select>
                    </div>
                  </>
                )}

                <div>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email Address"
                    className="w-full bg-white text-gray-800 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00a8e8]"
                  />
                </div>

                <div>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Password"
                    className="w-full bg-white text-gray-800 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00a8e8]"
                  />
                </div>

                {!isSignUp && (
                  <div className="flex items-center justify-between text-sm">
                    <label className="flex items-center text-white">
                      <input type="checkbox" className="h-4 w-4 mr-2" />
                      Remember me
                    </label>
                    <button
                      type="button"
                      onClick={() => setIsSignUp(true)}
                      className="text-yellow-300 hover:underline font-medium"
                    >
                      Need an account? Sign Up
                    </button>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full bg-[#f73e5d] text-white p-3 rounded-md font-semibold hover:bg-opacity-90 transition-all shadow-md"
                >
                  {isSignUp ? "Create Account" : "Sign In"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Thank You Popup Modal */}
      {showThankYou && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-8 text-center shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
            <button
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
              {isSignUp
                ? `Welcome${fullName ? `, ${fullName}` : ""}! Your SkillKwiz ${role} registration has been submitted successfully.`
                : "You have signed in to SkillKwiz successfully."}
            </p>
            <button
              onClick={() => setShowThankYou(false)}
              className="bg-[#00418d] text-white px-8 py-2.5 rounded-lg font-medium hover:bg-opacity-90 transition-all"
            >
              Continue
            </button>
          </div>
        </div>
      )}
    </section>
  );
}