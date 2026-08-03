"use client";

import Image from "next/image";
import { UserCheck, Users, Lightbulb, Briefcase, Users2 } from "lucide-react";
import AOS from "@/components/Aos";

export default function WhoYouWillMeet() {
  const items = [
    {
      icon: UserCheck,
      title: "Mentors & Tech Advisors",
      description:
        "Experienced tech leads, career guides & domain mentors helping students shape their career roadmap.",
      badgeColor: "bg-purple-50 text-[#7c3aed] border-purple-100",
    },
    {
      icon: Users,
      title: "Industry Experts & Leaders",
      description:
        "Gain real-world industry insights directly from CTOs, Senior Tech Leads & Startup Founders.",
      badgeColor: "bg-pink-50 text-[#ff008a] border-pink-100",
    },
    {
      icon: Lightbulb,
      title: "EdTech Pioneers & Innovators",
      description:
        "Explore the future of technology education, hands-on learning, and AI integration.",
      badgeColor: "bg-teal-50 text-[#00cdae] border-teal-100",
    },
    {
      icon: Briefcase,
      title: "Recruiters & Placement Teams",
      description:
        "Network with top hiring teams, recruiters, and talent acquisition partners scouting fresh talent.",
      badgeColor: "bg-indigo-50 text-indigo-600 border-indigo-100",
    },
  ];

  return (
    <section
      id="who-you-will-meet"
      className="relative py-20 lg:py-28 bg-gradient-to-b from-white via-[#faf7ff] to-[#f8f5ff] text-gray-900 overflow-hidden"
    >
      {/* Background Tech Grid Texture matching TecZ theme */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:36px_36px] pointer-events-none" />

      {/* Decorative Star Graphics */}
      <div className="absolute top-12 right-12 opacity-80 pointer-events-none hidden md:block">
        <Image
          src="/images/star-outline.png"
          alt="Decorative star"
          width={70}
          height={70}
          className="object-contain filter opacity-30"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Centered Section Header */}
        <AOS animation="fade-up">
          <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-16">
            <h2 className="font-cabinet text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight">
              Who You’ll Meet
            </h2>
            <p className="font-sans text-gray-600 text-sm sm:text-base max-w-lg mx-auto mt-3 font-normal leading-relaxed">
              Connect with key groups of mentors, industry leaders, and talent partners at TecZ.
            </p>
          </div>
        </AOS>

        {/* Clean, Simple 4-Card Grid matching TecZ aesthetic */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item, idx) => {
            const Icon = item.icon;
            return (
              <AOS key={idx} animation="fade-up" delay={idx * 60}>
                <div className="group h-full bg-white rounded-2xl p-6 sm:p-7 border border-gray-100 hover:border-purple-200/80 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-xl hover:shadow-purple-500/10 transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between">
                  <div>
                    {/* Icon Badge */}
                    <div
                      className={`w-12 h-12 rounded-xl ${item.badgeColor} border flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-sm`}
                    >
                      <Icon className="w-6 h-6 stroke-[1.8]" />
                    </div>

                    {/* Title */}
                    <h3 className="font-cabinet text-lg sm:text-xl font-bold text-gray-900 mb-2.5 leading-snug group-hover:text-[#7c3aed] transition-colors">
                      {item.title}
                    </h3>

                    {/* Description */}
                    <p className="font-sans text-gray-500 text-xs sm:text-sm leading-relaxed font-normal">
                      {item.description}
                    </p>
                  </div>
                </div>
              </AOS>
            );
          })}
        </div>
      </div>
    </section>
  );
}
