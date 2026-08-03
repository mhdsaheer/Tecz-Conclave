import Image from "next/image";
import AOS from "@/components/Aos";

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen overflow-hidden flex items-center justify-center pt-20 pb-10 bg-[#0f0a1a]">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-baground.jpg"
          alt="Hero Background"
          fill
          priority
          quality={90}
          className="object-cover object-center"
        />
        {/* Subtle overlay for visual depth */}
        <div className="absolute inset-0 bg-black/10" />
      </div>

      {/* Decorative Corners (Hidden on Mobile) */}
      
      {/* Top Left: Red Starburst */}
      {/* <div className="absolute top-12 left-2 md:-left-4 lg:left-8 hidden md:block opacity-80 z-10">
        <Image
          src="/images/star-red.png"
          alt="Decorative starburst"
          width={130}
          height={130}
          className="object-contain drop-shadow-md"
        />
      </div> */}

      {/* Top Right: Gradient Star */}
      <div className="absolute top-4 -right-16 md:-right-12 lg:-right-27 hidden md:block opacity-90 z-10">
        <Image
          src="/images/star-gradient.png"
          alt="Decorative gradient star"
          width={240}
          height={240}
          className="object-contain drop-shadow-xl"
        />
      </div>

      {/* Bottom Right: Purple Hand */}
      {/* <div className="absolute -bottom-6 -right-20 md:-right-16 lg:-right-8 hidden md:block opacity-85 z-10">
        <Image
          src="/images/purple-hand.png"
          alt="Decorative purple hand shape"
          width={320}
          height={320}
          className="object-contain"
        />
      </div> */}

      {/* Main Content Center */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 max-w-5xl mx-auto w-full">
        
        {/* Massive Central Logo */}
        <AOS animation="zoom-in" duration={900}>
          <div className="relative w-full max-w-[280px] sm:max-w-[450px] md:max-w-[600px] lg:max-w-[500px] drop-shadow-2xl transform transition-transform duration-700 hover:scale-[1.02]">
            <Image
              src="/images/tecz-logo-white-colour.png"
              alt="tecZ Logo - Technology Education Conclave"
              width={1200}
              height={600}
              priority
              className="w-full h-auto object-contain"
            />
          </div>
        </AOS>
      </div>
    </section>
  );
}
