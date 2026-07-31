import Image from "next/image";
import AOS from "@/components/Aos";

export default function About() {
  return (
    <section
      id="about"
      className="relative py-20 md:py-48 flex items-center justify-center overflow-hidden z-30"
    >

      {/* Main Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">

          {/* Right: Skateboarder Character Illustration */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <AOS animation="fade-right">
              <div className="relative w-full max-w-[240px] sm:max-w-[320px] lg:max-w-[400px] transform transition-transform duration-700 hover:scale-[1.03]">
                <Image
                  src="/images/enthina.png"
                  alt="TecZ Student Exploring Technology and Education on Skateboard"
                  width={700}
                  height={700}
                  className="w-full h-auto object-contain drop-shadow-2xl"
                />
              </div>
            </AOS>
          </div>

          {/* Left: About Content */}
          <div className="lg:col-span-7 relative md:pl-1 lg:pl-4">
            <AOS animation="fade-left" delay={150}>
              <div className="relative overflow-hidden">
                {/* Card Content */}
                <div className="relative z-10">
                  <h2 className="font-cabinet text-3xl sm:text-4xl md:text-[2.75rem] font-extrabold text-gray-900 tracking-tight uppercase mb-6 md:mb-8 leading-tight">
                    About The Event
                  </h2>

                  <div className="space-y-5 text-gray-700 text-base sm:text-lg leading-relaxed font-sans">
                    <p>
                      <strong className="text-gray-900 font-semibold">TecZ</strong> is an
                      immersive career discovery event by Techno Dot Academy. Step beyond a traditional open
                      house to explore industry-focused courses, interact with expert mentors, and discover
                      the exact career paths awaiting you in the tech world.
                    </p>

                    <p>
                      The name blends TEC(Technology
                      Education Conclave) withZ (Gen Z).
                      It symbolizes the powerful fusion of technology and the next generation of talent - equipping
                      today&apos;s youth with the real-world skills needed to thrive in tomorrow&apos;s digital industries.
                    </p>
                  </div>
                </div>
              </div>
            </AOS>
          </div>

        </div>
      </div>
    </section>
  );
}
