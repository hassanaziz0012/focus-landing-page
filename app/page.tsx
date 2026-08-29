import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/hero-section";
import { FeaturesSection } from "@/components/features-section";
import { WhySection } from "@/components/why-section";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-black text-neutral-100 selection:bg-white selection:text-black overflow-x-hidden">
      {/* Navigation */}
      <Navbar />

      <main className="relative z-10 flex flex-col">
        {/* Hero Section (Image 1) */}
        <HeroSection />

        {/* Features Section (Image 2) */}
        <FeaturesSection />

        {/* Why Use This / Philosophy Section with Scroll Reveal (Image 4) */}
        <WhySection />
      </main>

      {/* Footer (Image 3) */}
      <Footer />
    </div>
  );
}
