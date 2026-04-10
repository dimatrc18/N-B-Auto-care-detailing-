import LandingHero from "@/components/sections/LandingHero";
import BeforeAfterHome from "@/components/sections/BeforeAfterHome";
import Expertise from "@/components/sections/Expertise";
import Steps from "@/components/sections/Steps";
import Testimonials from "@/components/sections/Testimonials";
import FleetBanner from "@/components/sections/FleetBanner";
import Stats from "@/components/sections/Stats";
import FAQ from "@/components/sections/FAQ";
import FinalCTA from "@/components/sections/FinalCTA";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-[#050505] text-white">
      {/* 1. HERO & NAV */}
      <LandingHero />

      {/* 2. BEFORE AFTER PROOF */}
      <BeforeAfterHome />

      {/* 3. OUR EXPERTISE */}
      <Expertise />

      {/* 3. THREE STEPS */}
      <Steps />

      {/* 4. CUSTOMER REVIEWS */}
      <Testimonials />

      {/* 5. CORPORATE & FLEET BANNER */}
      <FleetBanner />

      {/* 6. STATS GRID */}
      <Stats />

      {/* 7. FAQ SECTION */}
      <FAQ />

      {/* 8. FINAL CONVERSION BANNER */}
      <FinalCTA />

      {/* 9. FOOTER */}
      <Footer />
    </main>
  );
}
