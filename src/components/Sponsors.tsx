"use client";

import Image from "next/image";
import { Sparkles, Building2, ShieldCheck, Award } from "lucide-react";
import AOS from "@/components/Aos";

export default function Sponsors() {
  const featuredSponsors = [
    {
      name: "Sony",
      category: "Global Innovation Partner",
      tag: "Platinum",
      svg: (
        <svg className="w-full h-10 max-w-[150px]" viewBox="0 0 200 50">
          <text x="50%" y="36" textAnchor="middle" fontFamily="'Arial Black', 'Trebuchet MS', sans-serif" fontSize="32" fontWeight="900" letterSpacing="5" fill="#171717">
            SONY
          </text>
        </svg>
      ),
    },
    {
      name: "Amazon",
      category: "Cloud & Infrastructure",
      tag: "Technology",
      svg: (
        <svg className="w-full h-12 max-w-[160px]" viewBox="0 0 200 60">
          <text x="20" y="35" fontFamily="'Helvetica Neue', Arial, sans-serif" fontSize="32" fontWeight="800" fill="#171717" letterSpacing="-1">
            amazon
          </text>
          <path d="M 24 43 Q 90 60 155 42" fill="none" stroke="#fc7a1b" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M 148 38 L 158 42 L 152 49 Z" fill="#fc7a1b" />
        </svg>
      ),
    },
    {
      name: "Google",
      category: "AI & Tech Ecosystem",
      tag: "Enterprise",
      svg: (
        <svg className="w-full h-12 max-w-[160px]" viewBox="0 0 200 50">
          <text x="50%" y="37" textAnchor="middle" fontFamily="'Arial', sans-serif" fontSize="34" fontWeight="700" letterSpacing="-0.5">
            <tspan fill="#4285F4">G</tspan>
            <tspan fill="#EA4335">o</tspan>
            <tspan fill="#FBBC05">o</tspan>
            <tspan fill="#4285F4">g</tspan>
            <tspan fill="#34A853">l</tspan>
            <tspan fill="#EA4335">e</tspan>
          </text>
        </svg>
      ),
    },
    {
      name: "Microsoft",
      category: "Software & Developer Tools",
      tag: "Strategic",
      svg: (
        <svg className="w-full h-12 max-w-[165px]" viewBox="0 0 220 50">
          <rect x="12" y="10" width="14" height="14" fill="#F25022" />
          <rect x="29" y="10" width="14" height="14" fill="#7FBA00" />
          <rect x="12" y="27" width="14" height="14" fill="#00A4EF" />
          <rect x="29" y="27" width="14" height="14" fill="#FFB900" />
          <text x="54" y="35" fontFamily="'Segoe UI', Arial, sans-serif" fontSize="26" fontWeight="600" fill="#171717" letterSpacing="-0.5">
            Microsoft
          </text>
        </svg>
      ),
    },
  ];

  return (
    <section id="sponsors" className="relative py-24 lg:py-32 bg-gradient-to-b from-white via-white to-[#f8f5ff] text-gray-900 overflow-hidden">
      
      {/* Background Subtle Tech Grid Texture */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:36px_36px] pointer-events-none" />

     

      {/* Decorative Star Graphics positioned cleanly in corner */}
      <div className="absolute top-12 right-12 w-28 h-28 opacity-70 pointer-events-none hidden lg:block animate-float">
        <Image
          src="/images/star-gradient.png"
          alt="Decorative Gradient Star"
          width={110}
          height={110}
          className="object-contain filter drop-shadow-md"
        />
      </div>

      <div className="absolute bottom-10 left-12 opacity-30 pointer-events-none hidden md:block">
        <Image
          src="/images/star-outline.png"
          alt="Decorative Outline Star"
          width={90}
          height={90}
          className="object-contain"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* Left Side: Header & Context */}
          <div className="lg:col-span-5 text-left">
            <AOS animation="fade-right">
              {/* Title with Gradient Accent */}
              <h2 className="font-cabinet text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight leading-[1.1] mb-6">
                Meet Our <br className="hidden sm:inline" />
                <span className="bg-gradient-to-r from-[#7c3aed] via-[#9333ea] to-[#ff008a] bg-clip-text text-transparent">
                  Sponsors
                </span>
              </h2>

              {/* Subtitle */}
              <p className="font-sans text-gray-600 text-base sm:text-lg leading-relaxed max-w-md mb-8">
                Partnering with global technology pioneers and visionary organizations to shape the future of IT talent.
              </p>

              {/* Micro-Trust Metric Highlights */}
              <div className="flex flex-wrap items-center gap-6 pt-2 border-t border-purple-100/90">
                <div className="flex items-center gap-3">
                  <div>
                    <div className="font-cabinet text-3xl font-extrabold text-gray-900 leading-none mb-1">4+</div>
                    <div className="text-md text-gray-500 font-sans">Partners</div>
                  </div>
                </div>

                <div className="hidden sm:block w-px h-8 bg-gray-200/80" />

                <div className="flex items-center gap-3">
                  <div>
                    <div className="font-cabinet text-3xl font-extrabold text-[#7c3aed] leading-none mb-1">100+</div>
                    <div className="text-md text-gray-500 font-sans">Registered</div>
                  </div>
                </div>

                <div className="hidden sm:block w-px h-8 bg-gray-200/80" />

                <div className="flex items-center gap-3">
                  <div>
                    <div className="font-cabinet text-3xl font-extrabold text-gray-900 leading-none mb-1">10+</div>
                    <div className="text-md text-gray-500 font-sans">Speakers</div>
                  </div>
                </div>
              </div>
            </AOS>
          </div>

          {/* Right Side: 2x2 Glassmorphism Sponsor Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {featuredSponsors.map((sponsor, index) => (
              <AOS key={index} animation="fade-up" delay={index * 100}>
                <div
                  className="relative bg-gradient-to-b from-white/95 to-purple-50/40 backdrop-blur-xl rounded-[28px] p-7 border border-purple-100/90 shadow-[0_10px_35px_rgba(124,58,237,0.05)] hover:shadow-[0_20px_45px_rgba(124,58,237,0.15)] hover:border-purple-300 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between h-48 group overflow-hidden"
                >
                  {/* Radial Glow on Hover */}
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(124,58,237,0.08)_0,transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                  {/* Center: Brand Logo */}
                  <div className="flex-1 flex items-center justify-center py-2 relative z-10 group-hover:scale-105 transition-transform duration-300">
                    {sponsor.svg}
                  </div>

                  {/* Bottom Row: Category Detail */}
                  <div className="text-center text-[11px] font-semibold text-gray-400 group-hover:text-[#7c3aed] transition-colors relative z-10 truncate">
                    {sponsor.category}
                  </div>
                </div>
              </AOS>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}

