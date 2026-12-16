"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  const pathname = usePathname();

  return (
    <header className="w-full fixed top-0 left-0 z-50">
      <nav className="flex flex-col w-full md:w-11/12 lg:w-4/5 xl:w-3/4 mx-auto bg-[#335f92]/95 backdrop-blur-md text-white rounded-b-3xl shadow-lg">
        <div className="flex items-center justify-between md:justify-center px-4 py-2.5">
          {/* Mobile Logo */}
          <Link href="/" className="md:hidden flex items-center">
            <div className="bg-white px-3 py-1 rounded-xl flex items-center justify-center shadow-sm">
              <Image
                src="/images/logo.svg"
                alt="SkillKwiz Logo"
                width={150}
                height={44}
                className="h-9 w-auto object-contain"
                priority
              />
            </div>
          </Link>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white focus:outline-none z-20"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:justify-center md:gap-4 lg:gap-8">
            <Link href="/" className="flex items-center mr-2">
              <div className="bg-white px-3.5 py-1.5 rounded-xl flex items-center justify-center shadow-sm hover:scale-[1.02] transition-transform">
                <Image
                  src="/images/logo.svg"
                  alt="SkillKwiz Logo"
                  width={175}
                  height={50}
                  className="h-11 w-auto object-contain"
                  priority
                />
              </div>
            </Link>

            <Link
              href="/"
              className={`relative group py-3 px-3 text-sm lg:text-base transition-all ${
                pathname === "/"
                  ? "text-yellow-400 font-semibold"
                  : "text-white hover:text-yellow-200"
              }`}
            >
              <span>Home</span>
              <span className="absolute left-0 bottom-0 w-full h-0.5 bg-gradient-to-r from-blue-400 to-yellow-400 transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"></span>
            </Link>
            <Link
              href="/about"
              className={`relative group py-3 px-3 text-sm lg:text-base transition-all ${
                pathname === "/about"
                  ? "text-yellow-400 font-semibold"
                  : "text-white hover:text-yellow-200"
              }`}
            >
              <span>About Us</span>
              <span className="absolute left-0 bottom-0 w-full h-0.5 bg-gradient-to-r from-blue-400 to-yellow-400 transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"></span>
            </Link>
            <Link
              href="/services"
              className={`relative group py-3 px-3 text-sm lg:text-base transition-all ${
                pathname === "/services"
                  ? "text-yellow-400 font-semibold"
                  : "text-white hover:text-yellow-200"
              }`}
            >
              <span>Services</span>
              <span className="absolute left-0 bottom-0 w-full h-0.5 bg-gradient-to-r from-blue-400 to-yellow-400 transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"></span>
            </Link>
            <Link
              href="/blog"
              className={`relative group py-3 px-3 text-sm lg:text-base transition-all ${
                pathname === "/blog"
                  ? "text-yellow-400 font-semibold"
                  : "text-white hover:text-yellow-200"
              }`}
            >
              <span>Blog</span>
              <span className="absolute left-0 bottom-0 w-full h-0.5 bg-gradient-to-r from-blue-400 to-yellow-400 transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"></span>
            </Link>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden flex flex-col items-center py-4 bg-[#335f92] rounded-b-3xl shadow-lg transition-all duration-300 ease-in-out">
            <Link
              href="/"
              className="text-white py-3 text-lg w-full text-center hover:text-yellow-400"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/about"
              className="text-white py-3 text-lg w-full text-center hover:text-yellow-400"
              onClick={() => setIsMenuOpen(false)}
            >
              About Us
            </Link>
            <Link
              href="/services"
              className="text-white py-3 text-lg w-full text-center hover:text-yellow-400"
              onClick={() => setIsMenuOpen(false)}
            >
              Services
            </Link>
            <Link
              href="/blog"
              className="text-white py-3 text-lg w-full text-center hover:text-yellow-400"
              onClick={() => setIsMenuOpen(false)}
            >
              Blog
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}