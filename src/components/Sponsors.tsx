"use client";

import Image from "next/image";

export default function Sponsors() {
  const featuredSponsors = [
    {
      name: "Sony",
      svg: (
        <svg className="w-full h-10 max-w-[160px]" viewBox="0 0 200 50">
          <text x="50%" y="36" textAnchor="middle" fontFamily="'Arial Black', 'Trebuchet MS', sans-serif" fontSize="32" fontWeight="900" letterSpacing="5" fill="#171717">
            SONY
          </text>
        </svg>
      ),
    },
    {
      name: "Amazon",
      svg: (
        <svg className="w-full h-12 max-w-[170px]" viewBox="0 0 200 60">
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
      svg: (
        <svg className="w-full h-12 max-w-[170px]" viewBox="0 0 200 50">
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
      svg: (
        <svg className="w-full h-12 max-w-[175px]" viewBox="0 0 220 50">
          <rect x="12" y="10" width="14" height="14" fill="#F25022"/>
          <rect x="29" y="10" width="14" height="14" fill="#7FBA00"/>
          <rect x="12" y="27" width="14" height="14" fill="#00A4EF"/>
          <rect x="29" y="27" width="14" height="14" fill="#FFB900"/>
          <text x="54" y="35" fontFamily="'Segoe UI', Arial, sans-serif" fontSize="26" fontWeight="600" fill="#171717" letterSpacing="-0.5">
            Microsoft
          </text>
        </svg>
      ),
    },
  ];

  return (
    <section id="sponsors" className="relative py-24 lg:py-32 bg-gradient-to-b from-white via-white to-[#f8f5ff] text-gray-900 overflow-hidden">
      
      {/* Ambient Lighting Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-purple-200/20 rounded-full blur-3xl pointer-events-none" />

      {/* Decorative Shape Graphic matching reference banner */}
      <div className="absolute -top-12 -right-12 w-64 h-64 opacity-20 pointer-events-none hidden md:block group-hover:scale-110 transition-transform duration-700">
        <Image
          src="/images/shape.png"
          alt="Decorative Shape"
          fill
          className="object-contain"
        />
      </div>
      <div className="absolute bottom-8 left-8 opacity-15 pointer-events-none hidden md:block">
        <Image
          src="/images/star-outline.png"
          alt="Decorative Outline Star"
          width={120}
          height={120}
          className="object-contain"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left Side: Title & Subtitle */}
          <div className="lg:col-span-5 text-left">
            <h2 className="font-cabinet text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight leading-[1.1] mb-5">
              Meet Our <br className="hidden sm:inline" />
              <span className="text-[#7c3aed]">Sponsors</span>
            </h2>
            <p className="font-sans text-gray-600 text-base sm:text-lg leading-relaxed max-w-md">
              Partnering with global technology pioneers and visionary organizations to shape the future of IT talent.
            </p>
          </div>

          {/* Right Side: 2x2 Grid of Clean Big Brand Logo Tiles */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {featuredSponsors.map((sponsor, index) => (
              <div
                key={index}
                className="relative bg-white rounded-3xl p-8 border border-purple-100/80 shadow-sm hover:shadow-xl hover:border-purple-300 hover:-translate-y-1 transition-all duration-300 flex items-center justify-center h-44 group"
              >
                <div className="w-full flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                  {sponsor.svg}
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
