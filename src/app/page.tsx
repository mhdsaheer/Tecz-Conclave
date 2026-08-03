import Image from "next/image";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Timer from "@/components/Timer";
import About from "@/components/About";
import WhyAttendTecz from "@/components/WhyAttendTecz";
import Speakers from "@/components/Speakers";
import Highlights from "@/components/Highlights";
import WhoYouWillMeet from "@/components/WhoYouWillMeet";
import Sponsors from "@/components/Sponsors";
import VideoSection from "@/components/VideoSection";
import Faq from "@/components/Faq";
import Cta from "@/components/Cta";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#fcfcfc] text-[#171717] flex flex-col">
      
      <div className="relative overflow-clip w-full">
        {/* Continuous Orange Ribbon — spans Hero + About on the left */}
        <div className="absolute top-[20%] -left-32 md:-left-24 lg:-left-16 hidden md:block opacity-80 pointer-events-none z-20 w-[320px] md:w-[400px] lg:w-[350px]">
          <Image
            src="/images/orange.png"
            alt="Decorative orange ribbon"
            width={4683}
            height={100}
            className="w-full h-auto object-contain drop-shadow-lg"
            priority
          />
        </div>

        <Nav />
        <Hero />
        <About />
      </div>

      <div className="relative z-40">
        <Timer />
      </div>

      <WhyAttendTecz />
      <Highlights />
      <WhoYouWillMeet />
      <Speakers />
      <Sponsors />
      <VideoSection />
      <Faq />
      <Cta />
      <Footer />
    </main>
  );
}
