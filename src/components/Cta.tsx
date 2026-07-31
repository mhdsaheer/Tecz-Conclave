"use client";

import React from "react";
import Link from "next/link";
import AOS from "@/components/Aos";

export default function Cta() {
  return (
    <section id="register" className="w-full relative bg-gradient-to-b from-[#faf8f5] via-white to-white overflow-hidden py-20 sm:py-24 md:py-32 px-6 flex flex-col items-center justify-center text-center min-h-[460px]">
      
      {/* Background Tech Grid Texture smoothly fading toward footer */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:36px_36px] pointer-events-none [mask-image:linear-gradient(to_bottom,black_3%,transparent_27%)]" />
      
      {/* Left Decorative Arc Ring */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 pointer-events-none select-none z-0 w-[280px] sm:w-[380px] md:w-[480px] aspect-square">
        <svg
          viewBox="0 0 300 300"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full drop-shadow-[0_15px_30px_rgba(124,58,237,0.3)]"
        >
          <defs>
            <linearGradient id="leftArcGrad" x1="0%" y1="70%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#7c3aed" stopOpacity="1" />
              <stop offset="45%" stopColor="#8b5cf6" stopOpacity="0.95" />
              <stop offset="80%" stopColor="#c084fc" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#e9d5ff" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M -20 140 A 145 145 0 0 0 235 45"
            stroke="url(#leftArcGrad)"
            strokeWidth="42"
          />
        </svg>
      </div>

      {/* Right Decorative Arc Ring */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none select-none z-0 w-[280px] sm:w-[380px] md:w-[480px] aspect-square">
        <svg
          viewBox="0 0 300 300"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full drop-shadow-[0_15px_30px_rgba(124,58,237,0.3)]"
        >
          <defs>
            <linearGradient id="rightArcGrad" x1="100%" y1="60%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#7c3aed" stopOpacity="1" />
              <stop offset="45%" stopColor="#8b5cf6" stopOpacity="0.95" />
              <stop offset="80%" stopColor="#c084fc" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#e9d5ff" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M 320 140 A 145 145 0 0 0 65 235"
            stroke="url(#rightArcGrad)"
            strokeWidth="42"
          />
        </svg>
      </div>

      {/* Content Box */}
      <div className="relative z-10 flex flex-col items-center max-w-3xl mx-auto">
        <AOS animation="fade-up">
        {/* Top Pill / Badge */}
        {/* <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#f4efff] border border-[#e2d5ff] text-[#7c3aed] text-xs sm:text-sm font-medium mb-6 shadow-xs">
          <svg
            className="w-4 h-4 text-[#7c3aed] flex-shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="8" />
            <circle cx="12" cy="12" r="3" fill="currentColor" />
          </svg>
          <span>Dataty best: SaaS analytics</span>
        </div> */}

        {/* Main Headline */}
        <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.5rem] font-medium tracking-[-0.04em] text-[#0f172a] leading-[1.06] mb-5 font-sans">
          Secure your <br className="hidden sm:inline" />
          spot at TecZ
        </h2>

        {/* Subheading / Description */}
        <p className="text-[#8a94a6] text-sm sm:text-base md:text-lg leading-relaxed max-w-md mb-8 font-normal tracking-[-0.015em]">
          Explore technology, connect with experts, experience career possibilities, and take the first step toward your future at TecZ.
        </p>

        {/* Action Button */}
        <Link
          href="/register"
          className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-[#8b5cf6] via-[#7c3aed] to-[#6d28d9] hover:from-[#7c3aed] hover:to-[#5b21b6] text-white font-medium text-base sm:text-lg rounded-xl shadow-[0_10px_25px_-5px_rgba(124,58,237,0.45)] hover:shadow-[0_15px_30px_-5px_rgba(124,58,237,0.6)] transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
        >
          Register Now
        </Link>
        </AOS>
      </div>

    </section>
  );
}
