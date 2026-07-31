import Image from "next/image";
import AOS from "@/components/Aos";

export default function Speakers() {
  const speakers = [
    { id: 1, src: "/images/speaker-1.png", alt: "Speaker 1" },
    { id: 2, src: "/images/speaker-2.png", alt: "Speaker 2" },
    { id: 3, src: "/images/speaker-3.png", alt: "Speaker 3" },
    { id: 4, src: "/images/speaker-4.png", alt: "Speaker 4" },
  ];

  return (
    <section id="speakers" className="relative py-20 lg:py-48 overflow-hidden bg-gradient-to-b from-[#7c3aed] via-[#c6255a] to-[#7c3aed]">
      
      {/* Decorative outline star in top right corner */}
      <div className="absolute top-12 sm:top-16 md:top-15 right-6 sm:right-12 md:right-18 pointer-events-none z-10">
        <Image
          src="/images/star-outline.png"
          alt="Decorative Outline Star"
          width={110}
          height={110}
          className="w-14 sm:w-20 md:w-21 h-auto object-contain opacity-90 drop-shadow"
        />
      </div>

      {/* Decorative star-gradient shape in bottom right (as seen in screenshot) */}
      <div className="absolute -bottom-16 -right-28 w-[150px] lg:w-[250px] h-auto pointer-events-none z-99  overflow-hidden">
        <Image
          src="/images/star-gradient.png"
          alt="Decorative Gradient Star"
          width={200}
          height={200}
          className="w-full h-auto object-contain"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left: Text Content */}
          <div className="lg:col-span-4 flex flex-col justify-center text-white">
            <AOS animation="fade-right">
              <div className="mb-6 ml-auto">
                <Image
                  src="/images/star-outline.png"
                  alt="Decorative Star"
                  width={80}
                  height={80}
                  className="object-contain"
                />
              </div>
              
              <h2 className="font-nicky text-4xl sm:text-5xl lg:text-[3rem] font-extrabold italic uppercase leading-[1.1] mb-6 tracking-wide drop-shadow-md">
                Meet The Voices<br />
                Shaping You
              </h2>
              
              <p className="font-sans text-xl sm:text-2xl lg:text-3xl font-medium tracking-wide drop-shadow-sm">
                Catch the <span className="italic font-light">Discussion</span>
              </p>
            </AOS>
          </div>

          {/* Right: Speaker Cards */}
          <div className="lg:col-span-8">
            {/* Scrollable container on mobile, grid on desktop */}
            <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-8 lg:pb-0 lg:grid lg:grid-cols-4 lg:gap-4 no-scrollbar">
              {speakers.map((speaker, index) => (
                <AOS key={speaker.id} animation="fade-up" delay={index * 100}>
                  <div 
                    className="snap-center shrink-0 w-[200px] lg:w-auto relative drop-shadow-2xl transition-transform duration-500 hover:-translate-y-2"
                  >
                    <Image
                      src={speaker.src}
                      alt={speaker.alt}
                      width={187}
                      height={394}
                      className="w-full h-auto object-contain"
                    />
                  </div>
                </AOS>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
