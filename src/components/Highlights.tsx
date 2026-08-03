"use client";

import Image from "next/image";
import AOS from "@/components/Aos";
import {
  ArrowUpRight,
  Award,
  ChevronsRight,
  CheckCircle2,
  Cpu,
  Code,
  Cloud,
  Shield,
  Palette,
  Sparkles,
} from "lucide-react";

export default function Highlights() {
  const topicChips = [
    { name: "Artificial Intelligence", icon: Cpu, bg: "bg-gradient-to-r from-purple-600 to-indigo-600" },
    { name: "Software Development", icon: Code, bg: "bg-gradient-to-r from-[#ff008a] to-pink-600" },
    { name: "Cloud Computing", icon: Cloud, bg: "bg-gradient-to-r from-blue-600 to-cyan-600" },
    { name: "Cyber Security", icon: Shield, bg: "bg-gradient-to-r from-emerald-500 to-teal-600" },
    { name: "UI/UX Design", icon: Palette, bg: "bg-gradient-to-r from-amber-500 to-orange-600" },
  ];

  return (
    <section id="highlights" className="relative py-20 lg:py-28 bg-gradient-to-b from-[#7c3aed] from-20% to-[#fff] text-gray-900 overflow-hidden">
      
      {/* Decorative Star Shapes matching TecZ design */}
      <div className="absolute top-10 right-10 opacity-90 pointer-events-none hidden md:block">
        <Image
          src="/images/star-outline.png"
          alt="Decorative star outline"
          width={90}
          height={90}
          className="object-contain filter brightness-200"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full relative z-10">
        
        {/* Top Header Row */}
        <AOS animation="fade-up">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
            <div className="max-w-2xl">
              <h2 className="font-cabinet text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-[1.15] drop-shadow-sm">
                Explore Everything <br />
                <span className="text-[#fff]">TecZ Offers</span>
              </h2>
            </div>

            <div className="max-w-md">
              <p className="font-sans text-white/95 text-sm sm:text-base leading-relaxed font-medium">
                Our goal is to equip students with real-world tech exposure, mentorship from industry leaders, and practical roadmaps into high-paying IT careers.
              </p>
            </div>
          </div>
        </AOS>

        {/* Bento Grid: 1 Tall Left Column + 1 Right 8-Col Area (Stacked Top Cards + Wide Bottom Topic Rect) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Card 1 (Left Column - 4 cols): What You Will Experience */}
          <AOS animation="fade-up" delay={100} className="lg:col-span-4 flex flex-col">
            <div className="bg-white rounded-3xl p-6 sm:p-7 shadow-xl hover:shadow-2xl transition-all duration-300 border border-purple-100/80 flex flex-col justify-between h-full group">
            <div>
              {/* Character Illustration Without Background Box */}
              <div className="relative w-full h-48 sm:h-62 overflow-hidden mb-6 flex items-center justify-center">
                <Image
                  src="/images/enthina.png"
                  alt="TecZ Student Exploring Technology"
                  fill
                  className="object-contain group-hover:scale-105 transition-transform duration-500 drop-shadow-md"
                />
              </div>

              <h3 className="font-cabinet text-xl sm:text-2xl font-bold text-gray-900 mb-2">
                What You Will Experience
              </h3>
              <p className="font-sans text-gray-600 text-sm leading-relaxed mb-6">
                Interactive <strong className="text-gray-900 font-semibold">AI keynotes</strong>, <strong className="text-gray-900 font-semibold">live technology demos</strong>, mentorship sessions, and networking with <strong className="text-gray-900 font-semibold">IT leaders & startups</strong>.
              </p>
            </div>

            <a
              href="#register"
              className="flex items-center justify-between pt-4 border-t border-gray-100 mt-auto group/btn"
            >
              <span className="font-sans font-semibold text-xs sm:text-sm text-gray-800 group-hover/btn:text-[#7c3aed] transition-colors">
                Explore Experience
              </span>
              <div className="w-9 h-9 rounded-full bg-purple-50 text-[#7c3aed] flex items-center justify-center group-hover/btn:bg-[#7c3aed] group-hover/btn:text-white transition-all shadow-sm">
                <ArrowUpRight className="w-4 h-4" />
              </div>
            </a>
          </div>
        </AOS>

          {/* Right Area (8 cols): Top Grid (Card 2 + Card 4) & Bottom Wide Rect (Card 3) */}
          <div className="lg:col-span-8 flex flex-col gap-6 justify-between">
            
            {/* Top Grid: Card 2 (Who Can Participate) & Card 4 (What You Will Gain) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch flex-1">
              
              {/* Card 2: Featured TecZ Brand Purple Card (Who Can Participate?) */}
              <AOS animation="fade-up" delay={200} className="flex flex-col">
                <div className="bg-gradient-to-b from-[#7c3aed] via-[#6d28d9] to-[#591e84] text-white rounded-3xl p-6 sm:p-7 shadow-xl flex flex-col justify-between relative overflow-hidden group hover:shadow-2xl transition-all duration-300 h-full">
                  
                  {/* Background Decorative Shape Graphic matching reference banner */}
                  <div className="absolute -top-10 -right-10 w-44 h-44 opacity-40 pointer-events-none group-hover:scale-110 transition-transform duration-700">
                    <Image
                      src="/images/shape.png"
                      alt="Decorative Shape"
                      width={180}
                      height={180}
                      className="object-contain"
                    />
                  </div>

                  <div className="relative z-10">
                    {/* Top Pill Badge */}
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white text-[#591e84] font-bold text-xs shadow-md mb-4">
                      No Tech Background Needed
                    </div>

                    <h3 className="font-cabinet text-2xl sm:text-3xl font-extrabold text-white mb-2 leading-tight drop-shadow-sm">
                      Who Can Participate?
                    </h3>
                    <p className="font-sans text-purple-100 text-xs sm:text-sm leading-relaxed mb-6">
                      Open for <strong className="text-white font-semibold">Plus2, Degree, Engineering, BCA / BSc / BCom & Fresh Graduates</strong> eager to explore careers in tech.
                    </p>
                  </div>
                </div>
              </AOS>

              {/* Card 4: What You Will Gain (Featured Deep Purple Card) */}
              <AOS animation="fade-up" delay={300} className="flex flex-col">
                <div className="bg-gradient-to-br from-[#2a0c54] to-[#45137d] text-white rounded-3xl p-6 sm:p-7 shadow-xl hover:shadow-2xl transition-all duration-300 relative overflow-hidden group flex flex-col justify-between h-full">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-2xl bg-amber-400 text-gray-950 flex items-center justify-center font-bold shadow-md shrink-0">
                        <Award className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-cabinet font-bold text-lg text-white">
                          What You Will Gain
                        </h4>
                        <p className="text-xs text-purple-200 font-sans">
                          Key takeaways for your career
                        </p>
                      </div>
                    </div>
                    <div className="text-amber-300">
                      <ChevronsRight className="w-6 h-6 animate-pulse" />
                    </div>
                  </div>

                  <div className="space-y-2 font-sans">
                    <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-white/10 border border-white/15 backdrop-blur-md">
                      <CheckCircle2 className="w-4 h-4 text-amber-300 shrink-0" />
                      <span className="text-xs font-semibold text-white">
                        Official <strong className="text-amber-300">Participation Certificate</strong>
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-white/10 border border-white/15 backdrop-blur-md">
                      <CheckCircle2 className="w-4 h-4 text-amber-300 shrink-0" />
                      <span className="text-xs font-semibold text-white">
                        Step-by-step <strong className="text-amber-300">Career Roadmap</strong>
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-white/10 border border-white/15 backdrop-blur-md">
                      <CheckCircle2 className="w-4 h-4 text-amber-300 shrink-0" />
                      <span className="text-xs font-semibold text-white">
                        Higher <strong className="text-amber-300">Employability Skills</strong>
                      </span>
                    </div>
                  </div>
                </div>
              </AOS>

            </div>

            {/* Bottom Row Wide Card: Highlight Topics Covered */}
            <AOS animation="fade-up" delay={400}>
              <div className="bg-white rounded-3xl p-6 sm:p-7 shadow-xl hover:shadow-2xl transition-all duration-300 border border-purple-100/80 grid grid-cols-1 md:grid-cols-12 gap-6 items-center group">
                
                {/* Left Side (5 Cols): Title + Description + Meet Speakers CTA */}
                <div className="md:col-span-5 flex flex-col justify-between h-full">
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-2xl bg-purple-100 text-[#7c3aed] flex items-center justify-center font-bold shrink-0">
                        <Cpu className="w-5 h-5" />
                      </div>
                      <h3 className="font-cabinet text-xl sm:text-2xl font-bold text-gray-900 leading-tight">
                        Highlight Topics
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-gray-500 font-sans leading-relaxed mb-6">
                      Discover key domains & high-demand skillsets shaping tomorrow's tech world.
                    </p>
                  </div>

                  <a
                    href="#speakers"
                    className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-[#7c3aed] hover:bg-[#591e84] text-white font-semibold text-xs sm:text-sm transition-all shadow-md hover:shadow-lg self-start group/btn"
                  >
                    <span>Meet Our Speakers</span>
                    <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                  </a>
                </div>

                {/* Right Side (7 Cols): Topic Cards Grid */}
                <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {topicChips.map((chip, i) => {
                    const ChipIcon = chip.icon;
                    return (
                      <div
                        key={i}
                        className="flex items-center gap-3 p-3 rounded-2xl bg-purple-50/60 hover:bg-purple-100/80 border border-purple-100 transition-all duration-200 hover:scale-[1.02] group/chip"
                      >
                        <div className={`w-8 h-8 rounded-xl ${chip.bg} flex items-center justify-center text-white shrink-0 shadow-sm`}>
                          <ChipIcon className="w-4 h-4" />
                        </div>
                        <span className="text-xs font-bold text-gray-800 leading-snug group-hover/chip:text-[#7c3aed] transition-colors">
                          {chip.name}
                        </span>
                      </div>
                    );
                  })}
                </div>

              </div>
            </AOS>

          </div>

        </div>

      </div>
    </section>
  );
}
