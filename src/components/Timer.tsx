"use client";

import { useEffect, useState } from "react";
import AOS from "@/components/Aos";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

// Exact Target Event Date (e.g., October 1, 2026 10:00:00 AM)
const DEFAULT_EVENT_DATE = "2026-10-01T10:00:00";

interface TimerProps {
  targetDate?: string | Date;
}

export default function Timer({ targetDate = DEFAULT_EVENT_DATE }: TimerProps) {
  const targetTime = new Date(targetDate).getTime();

  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const difference = targetTime - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / (1000 * 60)) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [targetTime]);

  const pad = (num: number) => String(num).padStart(2, "0");

  return (
    <section id="schedule" className="relative z-50 w-full px-4 sm:px-6 -mt-12 sm:-mt-16 md:-mt-20 -mb-12 sm:-mb-16 md:-mb-20">
      {/* Container holding card + right accent */}
      <div className="max-w-5xl mx-auto relative flex items-center justify-between gap-3 sm:gap-6">
        <AOS animation="zoom-in" className="w-full">
          {/* Main Countdown Card */}
          <div className="relative flex-1 bg-white/95 backdrop-blur-md rounded-2xl md:rounded-[32px] px-4 sm:px-8 md:px-12 py-6 sm:py-8 shadow-[0_20px_50px_rgba(108,92,231,0.18)] border border-white/80 overflow-hidden">

            {/* Subtle Wavy Line Texture SVG Background */}
            <div className="absolute inset-0 pointer-events-none opacity-40">
              <svg
                className="w-full h-full object-cover"
                viewBox="0 0 800 200"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                preserveAspectRatio="none"
              >
                <path
                  d="M-50 100 C150 160, 350 40, 550 120 C750 200, 850 60, 950 100"
                  stroke="url(#wave-grad-1)"
                  strokeWidth="1.5"
                />
                <path
                  d="M-50 130 C150 190, 350 70, 550 150 C750 230, 850 90, 950 130"
                  stroke="url(#wave-grad-2)"
                  strokeWidth="1"
                />
                <defs>
                  <linearGradient id="wave-grad-1" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#818cf8" stopOpacity="0.4" />
                    <stop offset="50%" stopColor="#c084fc" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.4" />
                  </linearGradient>
                  <linearGradient id="wave-grad-2" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#a855f7" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#818cf8" stopOpacity="0.3" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            {/* 4 Time Columns */}
            <div className="relative z-10 grid grid-cols-4 text-center items-center divide-x divide-gray-100">

              {/* Days */}
              <div className="flex flex-col items-center justify-center px-1 sm:px-4">
                <span className="font-cabinet text-3xl sm:text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent tracking-tight">
                  {timeLeft.days}
                </span>
                <span className="font-sans font-bold text-gray-800 text-xs sm:text-sm md:text-base mt-1 md:mt-2">
                  Days
                </span>
              </div>

              {/* Hours */}
              <div className="flex flex-col items-center justify-center px-1 sm:px-4">
                <span className="font-cabinet text-3xl sm:text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent tracking-tight">
                  {pad(timeLeft.hours)}
                </span>
                <span className="font-sans font-bold text-gray-800 text-xs sm:text-sm md:text-base mt-1 md:mt-2">
                  Hours
                </span>
              </div>

              {/* Minutes */}
              <div className="flex flex-col items-center justify-center px-1 sm:px-4">
                <span className="font-cabinet text-3xl sm:text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-purple-600 via-purple-500 to-pink-500 bg-clip-text text-transparent tracking-tight">
                  {pad(timeLeft.minutes)}
                </span>
                <span className="font-sans font-bold text-gray-800 text-xs sm:text-sm md:text-base mt-1 md:mt-2">
                  Minutes
                </span>
              </div>

              {/* Seconds */}
              <div className="flex flex-col items-center justify-center px-1 sm:px-4">
                <span className="font-cabinet text-3xl sm:text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-purple-600 via-indigo-500 to-blue-600 bg-clip-text text-transparent tracking-tight">
                  {pad(timeLeft.seconds)}
                </span>
                <span className="font-sans font-bold text-gray-800 text-xs sm:text-sm md:text-base mt-1 md:mt-2">
                  Seconds
                </span>
              </div>

            </div>
          </div>
        </AOS>

      </div>
    </section>
  );
}
