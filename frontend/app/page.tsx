import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorksTemp";
 import WhySpiritualGuide from "@/components/WhySpiritualGuide";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#faf8f2] text-[#29251f]">
      <Navbar />
      <Hero />
      <HowItWorks />
      <WhySpiritualGuide />
      <CTA />
      <Footer />
    </main>
  );
}