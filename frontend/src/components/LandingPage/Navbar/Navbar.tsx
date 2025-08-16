"use client";
import Image from "next/image";
import React from "react";
import useNavbar from "@/hooks/useNavbar";
import Link from "next/link";
import {
  MdOutlineKeyboardArrowDown,
  MdOutlineKeyboardArrowUp,
  MdOutlineKeyboardArrowRight,
  MdOutlineKeyboardArrowLeft,
} from "react-icons/md";

interface NavbarDict {
  logo: string;
  links: string[];
  href: string[];
  signup: string;
  signin: string;
  languages: string[];
  flag: string;
  flagAlt: string;
}

const Navbar = ({ dict }: { dict: NavbarDict }) => {
  const {
    isMobileMenuOpen,
    setIsMobileMenuOpen,
    isLogoExpanded,
    setIsLogoExpanded,
    isScrolled,
    dropdownOpen,
    setDropdownOpen,
  } = useNavbar();

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/80 backdrop-blur-lg shadow-lg border-b border-slate-200/50"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <div className="flex-shrink-0 relative z-10">
            <div
              className="flex items-center group cursor-pointer overflow-hidden"
              onClick={() => setIsLogoExpanded(!isLogoExpanded)}
            >
              <div className="flex items-center justify-center transition-all duration-300 transform lg:group-hover:scale-105">
                <Image
                  src="/logo/taskice_logo.svg"
                  alt="TaskIce Logo"
                  width={70}
                  height={70}
                  loading="lazy"
                />
              </div>

              <div
                className={`absolute left-full overflow-hidden transition-all duration-500 ease-out ${
                  isLogoExpanded ? "max-w-xs" : "max-w-0"
                } lg:${
                  isLogoExpanded ? "max-w-0" : "max-w-0"
                } lg:group-hover:max-w-xs`}
              >
                <div
                  className={`text-xl lg:text-2xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent whitespace-nowrap ml-3 transform transition-transform duration-500 ${
                    isLogoExpanded ? "translate-x-0" : "translate-x-2"
                  } lg:translate-x-2 lg:group-hover:translate-x-0`}
                >
                  {dict?.logo}
                </div>
              </div>
            </div>
          </div>

          <div className="hidden lg:flex items-center space-x-8">
            <ul className="flex items-center space-x-8">
              {dict?.links.map((link, index) => (
                <li key={index}>
                  <span
                    onClick={() => scrollToSection(dict?.href[index])}
                    className="relative text-slate-700 hover:text-blue-600 font-medium transition-all duration-300 group cursor-pointer"
                  >
                    {link}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-cyan-500 transition-all duration-300 group-hover:w-full"></span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="hidden lg:flex items-center space-x-4">
            <Link href={"/login"}>{dict?.signin}</Link>
            <Link
              href={"/register"}
              className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-semibold rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-300 transform"
            >
              {dict?.signup}
            </Link>

            <div
              className="relative"
              onClick={() => {
                setDropdownOpen(!dropdownOpen);
              }}
            >
              <button
                className={` flex  content-center justify-center px-6  py-2.5 font-semibold rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-300 transform`}
              >
                <Image
                  src={dict?.flag}
                  alt={dict?.flagAlt}
                  width={23}
                  height={20}
                  priority
                  className="mr-2"
                />
                {dropdownOpen ? (
                  <MdOutlineKeyboardArrowUp className="mt-1" />
                ) : (
                  <MdOutlineKeyboardArrowDown className="mt-1" />
                )}
              </button>
              <ul
                className={`${
                  dropdownOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                } transition-all duration-700 absolute top-12 left-0 bg-white border border-slate-400 rounded-lg shadow-lg z-50`}
              >
                {dict?.languages.map((language, index) => (
                  <li
                    key={index}
                    className="py-2 px-3 text-slate-700 font-medium"
                  >
                    <Link
                      href={`/${language}`}
                      className="px-3 rounded-md hover:text-blue-600 hover:bg-slate-50 transition-all duration-300 "
                      onClick={() => setIsMobileMenuOpen(false)}
                      hrefLang={language}
                    >
                      {language.toUpperCase()}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg text-slate-700 hover:text-blue-600 hover:bg-slate-100/50 transition-all duration-300"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {isMobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu - Optimized for small screens */}
        <div
          className={`lg:hidden transition-all duration-700 overflow-hidden ${
            isMobileMenuOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="py-3 space-y-2 bg-white/95 backdrop-blur-lg rounded-b-xl border-t border-slate-200/50 shadow-lg">
            <ul className="space-y-1 px-4">
              {dict?.links.map((link, index) => (
                <li key={index}>
                  <Link
                    href={`#${dict?.href[index]}`}
                    className="block text-slate-700 hover:text-blue-600 hover:bg-slate-50 font-medium transition-all duration-300 py-2 px-3 rounded-lg"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="px-4 pt-3 border-t border-slate-200/50 space-y-3">
              <div className="flex flex-col ml-3 gap-2 justify-center">
                <Link href={"/login"}>{dict?.signin}</Link>
                <Link
                  href={"/register"}
                  className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-semibold rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-300 transform"
                >
                  {dict?.signup}
                </Link>
              </div>

              <div className="relative">
                <button
                  onClick={() => {
                    setDropdownOpen(!dropdownOpen);
                  }}
                  className={` flex  px-6  py-2.5 font-semibold rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-300 transform`}
                >
                  <Image
                    src={dict?.flag}
                    alt={dict?.flagAlt}
                    width={23}
                    height={20}
                    priority
                    className="mr-2"
                  />
                  {dropdownOpen ? (
                    <MdOutlineKeyboardArrowLeft className="mt-1" />
                  ) : (
                    <MdOutlineKeyboardArrowRight className="mt-1" />
                  )}
                </button>
                <ul
                  className={`${
                    dropdownOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                  }  transition-all duration-700  absolute top-1 left-28 flex row rounded-lg shadow-lg z-60`}
                >
                  {dict?.languages.map((language, index) => (
                    <li
                      key={index}
                      className="py-2 px-3 text-slate-700 font-medium"
                    >
                      <Link
                        href={`/${language}`}
                        className="px-3 rounded-md hover:text-blue-600 hover:bg-slate-50 transition-all duration-300 "
                        onClick={() => setIsMobileMenuOpen(false)}
                        hrefLang={language}
                      >
                        {language.toUpperCase()}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
