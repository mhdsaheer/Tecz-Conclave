"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Cpu,
  TrendingUp,
  Users2,
  Briefcase,
  Award,
  ArrowRight,
} from "lucide-react";
import AOS from "@/components/Aos";

export default function WhyAttendTecz() {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = [
    {
      id: 0,
      icon: Cpu,
      label: "Real-World Tech Exposure",
      title: "REAL-WORLD TECH EXPOSURE",
      description:
        "Step beyond traditional classroom theory. Experience hands-on exposure to Artificial Intelligence, Cloud Computing, Cyber Security, UI/UX, and Software Engineering.",
      tag: "AI & Tech Exposure",
      image: "/images/hero-baground.jpg",
    },
    {
      id: 1,
      icon: TrendingUp,
      label: "High-Paying Career Roadmaps",
      title: "HIGH-PAYING CAREER ROADMAPS",
      description:
        "Discover step-by-step guidance to land high-demand IT jobs, explore emerging tech domains, and learn what top tech companies are actively hiring for.",
      tag: "Career Roadmaps",
      image: "/images/hero-baground.jpg",
    },
    {
      id: 2,
      icon: Users2,
      label: "Mentorship From IT Leaders",
      title: "DIRECT MENTORSHIP FROM IT LEADERS",
      description:
        "Interact directly with CTOs, Senior Engineers, AI Specialists, and Industry Mentors who share practical roadmaps and guidance for your tech journey.",
      tag: "Expert Mentors",
      image: "/images/hero-baground.jpg",
    },
    {
      id: 3,
      icon: Briefcase,
      label: "Internships & Placement Opportunities",
      title: "INTERNSHIPS & PLACEMENT PIPELINES",
      description:
        "Connect with hiring partners, recruiters, and placement teams. Explore internship programs, skill development, and real-world project experience.",
      tag: "Placements & Internships",
      image: "/images/hero-baground.jpg",
    },
    {
      id: 4,
      icon: Award,
      label: "Skill Building Beyond Degrees",
      title: "SKILL BUILDING BEYOND DEGREES",
      description:
        "No prior coding or technical background required. Open for Plus2, Degree, Engineering, BCA, BSc, BCom & BA students eager to build rewarding tech careers.",
      tag: "All Backgrounds Welcome",
      image: "/images/hero-baground.jpg",
    },
  ];

  const currentTab = tabs[activeTab];

  const handleRegisterClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const target = document.querySelector("#register");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="why-attend"
      className="relative pt-28 sm:pt-36 md:pt-44 pb-20 lg:pb-28 bg-gradient-to-b from-[#001428] via-[#001c38] to-[#7c3aed] text-white overflow-hidden"
    >
      {/* Background Tech Grid Texture matching TecZ theme */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:36px_36px] pointer-events-none [mask-image:linear-gradient(to_bottom,white_50%,transparent_90%)]" />

      {/* Decorative Star Graphic */}
      <div className="absolute top-10 left-10 opacity-70 pointer-events-none hidden md:block">
        <Image
          src="/images/star-outline.png"
          alt="Decorative star"
          width={70}
          height={70}
          className="object-contain filter brightness-200 opacity-30"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <AOS animation="fade-up">
          <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-16">
            <h2 className="font-cabinet text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Why Attend TecZ?
            </h2>
            <p className="font-sans text-white/80 text-sm sm:text-base max-w-lg mx-auto mt-3 font-normal leading-relaxed">
              Empowering Gen Z with real-world technology exposure, industry mentorship, and practical roadmaps into high-paying IT careers.
            </p>
          </div>
        </AOS>

        {/* 2-Column Tabbed Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Vertical Tab List (5 cols) */}
          <AOS animation="fade-up" className="lg:col-span-5 flex flex-col justify-center">
            <div className="flex flex-col space-y-3.5">
              {tabs.map((tab, idx) => {
                const Icon = tab.icon;
                const isActive = activeTab === idx;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(idx)}
                    className={`group w-full text-left p-4 sm:p-5 rounded-2xl transition-all duration-300 flex items-center gap-4 cursor-pointer ${
                      isActive
                        ? "bg-gradient-to-r from-[#002b4d] to-[#033b66] text-white shadow-xl shadow-blue-900/30 scale-[1.02] border border-[#00cdae]/40"
                        : "bg-white text-gray-800 border border-gray-100 hover:border-purple-200 hover:bg-purple-50/50 shadow-sm"
                    }`}
                  >
                    {/* Icon Container */}
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                        isActive
                          ? "bg-[#004b7c] text-[#00cdae] shadow-md border border-[#00cdae]/30"
                          : "bg-purple-50 text-[#7c3aed] group-hover:bg-purple-100"
                      }`}
                    >
                      <Icon className="w-5.5 h-5.5 stroke-[1.8]" />
                    </div>

                    {/* Label */}
                    <span className={`font-cabinet text-sm sm:text-base font-bold transition-colors ${
                      isActive ? "text-white" : "text-gray-800 group-hover:text-[#7c3aed]"
                    }`}>
                      {tab.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </AOS>

          {/* Right Column: Display Feature Card (7 cols) */}
          <AOS animation="fade-up" delay={150} className="lg:col-span-7">
            <div className="relative h-full min-h-[420px] sm:min-h-[480px] rounded-3xl overflow-hidden shadow-2xl border border-white/20 group flex flex-col justify-end p-8 sm:p-12 text-white">
              
              {/* Background Image */}
              <Image
                src={currentTab.image}
                alt={currentTab.title}
                fill
                priority
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />

              {/* Gradient Dark Overlays for maximum text readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#001428] via-[#001428]/85 to-transparent" />
              <div className="absolute inset-0 bg-purple-950/20 mix-blend-multiply pointer-events-none" />

              {/* Top Tag Badge */}
              <div className="absolute top-6 right-6 z-10">
                <span className="px-4 py-1.5 rounded-full text-xs font-mono font-semibold uppercase tracking-wider bg-white/10 backdrop-blur-md border border-white/20 text-[#00cdae]">
                  {currentTab.tag}
                </span>
              </div>

              {/* Content Box */}
              <div className="relative z-10 space-y-4">
                <h3 className="font-cabinet text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white leading-tight">
                  {currentTab.title}
                </h3>
                
                <p className="font-sans text-white/85 text-sm sm:text-base leading-relaxed max-w-xl font-normal">
                  {currentTab.description}
                </p>

                {/* CTA Button */}
                <div className="pt-2">
                  <a
                    href="#register"
                    onClick={handleRegisterClick}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#ff008a] to-pink-600 text-white font-cabinet font-bold text-sm shadow-lg hover:shadow-pink-500/30 hover:scale-105 transition-all duration-200 cursor-pointer"
                  >
                    Express Interest
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </AOS>

        </div>
      </div>
    </section>
  );
}
