"use client";

import { useState } from "react";
import Image from "next/image";
import { Plus } from "lucide-react";
import AOS from "@/components/Aos";

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "Who is the TecZ event designed for?",
      answer: "TecZ is perfectly tailored for Gen Z students and their parents who are eager to explore modern career paths in technology. Whether you're in high school or college, this event offers valuable insights."
    },
    {
      question: "Do I need any prior coding or tech experience to attend?",
      answer: "Not at all! TecZ is open to everyone regardless of their technical background. Our goal is to introduce you to the possibilities in tech, starting from the absolute basics."
    },
    {
      question: "Are parents encouraged to join the event with students?",
      answer: "Absolutely. We highly encourage parents to attend! It's a fantastic opportunity for parents to understand the emerging tech landscape and how they can support their child's educational journey."
    },
    {
      question: "Will there be opportunities to interact with industry mentors?",
      answer: "Yes! One of the core features of TecZ is the chance to speak directly with experienced mentors and industry professionals who can provide real-world guidance."
    },
    {
      question: "How do I register or reserve a spot for the event?",
      answer: "You can register directly on our website by clicking the 'Register Now' button at the top of the page. Spots are limited, so we recommend securing your ticket early!"
    },
  ];

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    
    <section id="faq" className="relative py-20 lg:py-28 bg-gradient-to-b from-[#f8f5ff] via-[#faf7ff] to-[#faf8f5] overflow-hidden">

      {/* Background Tech Grid Texture continuing seamlessly from Sponsors */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:36px_36px] pointer-events-none" />

      {/* Decorative Star Graphics */}
      {/* <div className="absolute top-12 left-8 md:left-16 opacity-75 pointer-events-none hidden md:block">
        <Image
          src="/images/star-red.png"
          alt="Decorative Red Starburst"
          width={110}
          height={110}
          className="object-contain drop-shadow-md"
        />
      </div> */}

      <div className="absolute bottom-12 right-8 md:right-16 opacity-80 pointer-events-none hidden md:block animate-float">
        <Image
          src="/images/star-gradient.png"
          alt="Decorative Gradient Star"
          width={130}
          height={130}
          className="object-contain drop-shadow-lg"
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-12 w-full">
        <AOS animation="fade-up">
          <h2 className="text-center font-sans text-4xl sm:text-5xl md:text-[3.25rem] font-bold text-gray-900 mb-14 tracking-tight drop-shadow-xs ">
            Frequently Ask Questions
          </h2>
        </AOS>

        <div className="flex flex-col gap-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <AOS key={index} animation="fade-up" delay={index * 80}>
                <div className="bg-gray-50/80 hover:bg-white border border-gray-200/80 rounded-2xl shadow-xs hover:shadow-md transition-all duration-200 overflow-hidden">
                  {/* Header (Question Button) */}
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full flex items-center justify-between px-6 sm:px-8 py-5 text-left focus:outline-none group"
                    aria-expanded={isOpen}
                  >
                    <span className="text-gray-900 font-sans font-semibold text-base sm:text-lg pr-4">
                      {faq.question}
                    </span>

                    <div
                      className={`flex-shrink-0 w-9 h-9 rounded-full bg-[#000] text-white flex items-center justify-center transition-all duration-300 shadow-sm ${isOpen ? "rotate-45 bg-[#fe6800]" : ""
                        }`}
                    >
                      <Plus size={20} strokeWidth={2.5} />
                    </div>
                  </button>

                  {/* Body (Answer Accordion with CSS Grid) */}
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-6 pb-5 pt-2 text-gray-600 font-sans text-sm sm:text-base leading-relaxed border-t border-gray-200/60">
                        {faq.answer}
                      </p>
                    </div>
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
