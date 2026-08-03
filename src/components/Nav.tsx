"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Nav() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const navLinks = [
    { name: "Home", href: "#hero" },
    { name: "About", href: "#about" },
    { name: "Who Should Attend", href: "#who-you-will-meet" },
    { name: "Speakers", href: "#speakers" },
  ];

  const handleScroll = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    if (isOpen) toggleMenu();
  };

  return (
    <header className="absolute top-0 w-full z-50 bg-transparent">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-6 flex justify-end md:justify-center items-center">
        {/* Desktop Nav */}
        <nav className="hidden md:flex space-x-8 items-center font-cabinet font-medium">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleScroll(e, link.href)}
              className="text-white hover:text-[#00cdae] transition-colors drop-shadow cursor-pointer"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#register"
            onClick={(e) => handleScroll(e, "#register")}
            className="px-6 py-2 bg-[#ff008a] text-white font-semibold rounded-full hover:bg-pink-600 transition-colors shadow-md hover:scale-105 transform duration-200 cursor-pointer"
          >
            Register Now
          </a>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden relative z-50 text-white p-2 hover:text-[#ff008a] transition-colors"
          onClick={toggleMenu}
          aria-label="Toggle Menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav Overlay */}
      {isOpen && (
        <div className="absolute top-0 left-0 w-full h-screen bg-white/95 backdrop-blur-md z-40 flex flex-col items-center justify-center space-y-8 md:hidden shadow-2xl font-cabinet">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleScroll(e, link.href)}
              className="text-2xl text-gray-900 font-semibold hover:text-[#00cdae] transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#register"
            onClick={(e) => handleScroll(e, "#register")}
            className="px-8 py-3 bg-[#ff008a] text-white text-xl font-bold rounded-full mt-4 shadow-lg active:scale-95 transition-transform cursor-pointer"
          >
            Join Now
          </a>
        </div>
      )}
    </header>
  );
}
