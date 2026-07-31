"use client";

import { useEffect, useRef, useState, ReactNode } from "react";

interface AOSProps {
  children: ReactNode;
  animation?: "fade-up" | "fade-down" | "fade-left" | "fade-right" | "fade-in" | "zoom-in";
  duration?: number;
  delay?: number;
  className?: string;
  once?: boolean;
}

const hiddenStyles: Record<string, React.CSSProperties> = {
  "fade-up": { opacity: 0, transform: "translateY(2rem)" },
  "fade-down": { opacity: 0, transform: "translateY(-2rem)" },
  "fade-left": { opacity: 0, transform: "translateX(2rem)" },
  "fade-right": { opacity: 0, transform: "translateX(-2rem)" },
  "zoom-in": { opacity: 0, transform: "scale(0.95) translateY(1rem)" },
  "fade-in": { opacity: 0 },
};

const visibleStyle: React.CSSProperties = {
  opacity: 1,
  transform: "translateX(0) translateY(0) scale(1)",
};

export default function AOS({
  children,
  animation = "fade-up",
  duration = 700,
  delay = 0,
  className = "",
  once = true,
}: AOSProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (once) observer.unobserve(el);
        } else if (!once) {
          setIsVisible(false);
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(el);
    return () => observer.unobserve(el);
  }, [once]);

  return (
    <div
      ref={ref}
      style={{
        ...(isVisible ? visibleStyle : hiddenStyles[animation] || hiddenStyles["fade-in"]),
        transitionProperty: "opacity, transform",
        transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`,
        willChange: "opacity, transform",
      }}
      className={className}
    >
      {children}
    </div>
  );
}
