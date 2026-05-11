import NavBar from "@/components/NavBar";
import Hero from "@/components/Hero";
import IdeaPreview from "@/components/IdeaPreview";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import StatsBar from "@/components/StatsBar";
import Testimonials from "@/components/Testimonials";
import Pricing from "@/components/Pricing";
import CTABanner from "@/components/CTABanner";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0f0f0f]">
      <NavBar />
      <Hero />
      <IdeaPreview />
      <Features />
      <HowItWorks />
      <StatsBar />
      <Testimonials />
      <Pricing />
      <CTABanner />
      <Footer />
    </main>
  );
}
