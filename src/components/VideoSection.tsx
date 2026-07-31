"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Play, Sparkles, Volume2, VolumeX, Maximize2, ShieldCheck, Film, Zap } from "lucide-react";
import AOS from "@/components/Aos";

export default function VideoSection() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  // Sample Tech Event Trailer Video URL
  const videoSrc = "https://assets.mixkit.co/videos/preview/mixkit-software-developer-working-on-code-42898-large.mp4";

  return (
    <section id="video" className="relative py-20 lg:py-28 bg-gradient-to-b from-[#f8f5ff] via-[#faf7ff] to-[#f8f5ff] text-gray-900 overflow-hidden">
      
      {/* Background Tech Dot Grid Texture */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:36px_36px] pointer-events-none" />

      {/* Decorative Star Graphics */}
      <div className="absolute top-12 left-8 md:left-16 opacity-30 pointer-events-none hidden md:block">
        <Image
          src="/images/star-outline.png"
          alt="Decorative Star"
          width={90}
          height={90}
          className="object-contain"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full relative z-10">
        
        {/* Section Header */}
        <AOS animation="fade-up">
          <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <h2 className="font-cabinet text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 leading-[1.1] uppercase">
              Experience The Energy Of <br />
              <span className="bg-gradient-to-r from-[#7c3aed] via-[#8b5cf6] to-[#ff008a] bg-clip-text text-transparent">
                TecZ Conclave
              </span>
            </h2>

            <p className="font-sans text-gray-600 text-base sm:text-lg leading-relaxed mt-4 max-w-2xl font-medium">
              Watch how TecZ brings students, industry pioneers, and cutting-edge technology together for an unforgettable career discovery journey.
            </p>
          </div>
        </AOS>

        {/* Video Player Card Frame */}
        <AOS animation="fade-up" delay={150}>
          <div className="relative max-w-5xl mx-auto rounded-3xl md:rounded-[36px] p-2 bg-gradient-to-r from-[#7c3aed]/20 via-[#ff008a]/20 to-[#7c3aed]/20 shadow-[0_25px_70px_-15px_rgba(124,58,237,0.25)] border border-purple-100">
            <div className="relative w-full aspect-video rounded-[24px] md:rounded-[28px] overflow-hidden bg-gray-950 group">
              
              {!isPlaying ? (
                /* Poster Thumbnail Overlay with Play Button */
                <div className="relative w-full h-full flex items-center justify-center">
                  <Image
                    src="/images/hero-bagrnd.jpg"
                    alt="TecZ Event Video Teaser Thumbnail"
                    fill
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700 filter brightness-90"
                  />
                  
                  {/* Subtle Dark Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20" />

                  {/* Top Left Event Tag Badge */}
                  <div className="absolute top-6 left-6 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white text-xs font-bold uppercase tracking-wider shadow-sm">
                    <Zap className="w-3.5 h-3.5 text-amber-300" />
                    <span>Official 2026 Trailer</span>
                  </div>

                  {/* Central Animated Play Button */}
                  <button
                    onClick={() => setIsPlaying(true)}
                    className="relative z-20 w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-r from-[#8b5cf6] via-[#7c3aed] to-[#ff008a] text-white flex items-center justify-center shadow-[0_15px_35px_rgba(124,58,237,0.5)] transform group-hover:scale-110 transition-all duration-300 cursor-pointer"
                    aria-label="Play video teaser"
                  >
                    {/* Ripple Pulse Effect */}
                    <span className="absolute inset-0 rounded-full bg-white/40 animate-ping opacity-75" />
                    <Play className="w-9 h-9 sm:w-11 sm:h-11 fill-white ml-1 relative z-10" />
                  </button>

                  {/* Bottom Video Info Title Bar */}
                  <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between z-10 text-white">
                    <div>
                      <h3 className="font-cabinet text-lg sm:text-xl font-extrabold uppercase">
                        TecZ 2026 Sneak Peek
                      </h3>
                      <p className="text-xs text-gray-300 font-sans">
                        Keynotes • Mentorship • Innovation Demos
                      </p>
                    </div>

                    <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-xs font-mono font-bold">
                      01:30
                    </span>
                  </div>
                </div>
              ) : (
                /* Native Video Player */
                <div className="relative w-full h-full bg-black">
                  <video
                    src={videoSrc}
                    controls
                    autoPlay
                    muted={isMuted}
                    className="w-full h-full object-cover"
                  />

                  {/* Custom Floating Controls */}
                  <div className="absolute top-4 right-4 z-30 flex items-center gap-2">
                    <button
                      onClick={() => setIsMuted(!isMuted)}
                      className="p-2.5 rounded-full bg-black/60 hover:bg-black/80 text-white backdrop-blur-md transition-all cursor-pointer border border-white/20"
                      aria-label="Toggle mute"
                    >
                      {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                    </button>
                    
                    <button
                      onClick={() => setIsPlaying(false)}
                      className="px-3.5 py-1.5 rounded-full bg-white/20 hover:bg-white/30 text-white text-xs font-bold backdrop-blur-md transition-all cursor-pointer border border-white/30"
                    >
                      Close Player
                    </button>
                  </div>
                </div>
              )}

            </div>
          </div>
        </AOS>

      </div>
    </section>
  );
}
