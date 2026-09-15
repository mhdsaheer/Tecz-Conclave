import Nav from "@/components/Nav";
import Hero from "@/components/sections/Hero";
import CampaignBand from "@/components/sections/CampaignBand";
import About from "@/components/sections/About";
import Countdown from "@/components/sections/Countdown";
import WhyAttend from "@/components/sections/WhyAttend";
import Experience from "@/components/sections/Experience";
import WhoYouMeet from "@/components/sections/WhoYouMeet";
import Speakers from "@/components/sections/Speakers";
import Partners from "@/components/sections/Partners";
import VideoSection from "@/components/sections/VideoSection";
import Faq from "@/components/sections/Faq";
import Cta from "@/components/sections/Cta";
import Footer from "@/components/sections/Footer";

/**
 * One continuous run rather than a stack of panels. The colour changes gear at
 * each beat — purple, magenta, paper, ink, paper, purple, paper, ink, paper,
 * ink, paper, orange, ink — and the tilted tickers at the campaign band and the
 * closing CTA cross their section boundaries so the seams read as folds in one
 * surface.
 */
export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <CampaignBand />
        <About />
        <Countdown />
        <WhyAttend />
        <Experience />
        <WhoYouMeet />
        <Speakers />
        <Partners />
        <VideoSection />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
