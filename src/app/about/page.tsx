"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Quotes } from "@phosphor-icons/react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/sections/Footer";

// --- COMPONENTS ---

const HeroSection = () => (
  <section className="relative py-32 md:py-48 bg-[#050505] overflow-hidden">
    <div className="container-custom relative z-10 text-center flex flex-col items-center">
      <motion.h1 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="font-heading text-4xl md:text-6xl font-extrabold tracking-tighter text-white max-w-3xl leading-[1.1]"
      >
        We don't just clean cars.<br />We protect what you've worked for.
      </motion.h1>
      
      <motion.div 
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="w-10 h-[1px] bg-brand-accent my-10"
      />
      
      <motion.p 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5 }}
        className="text-white/70 text-lg md:text-xl max-w-2xl leading-relaxed font-light"
      >
        Every vehicle that comes through our doors gets treated with the same obsessive attention to detail — whether it's a daily driver or a six-figure supercar.
      </motion.p>
    </div>
    
    {/* Background Image Placeholder / Subtle Glow */}
    <div className="absolute inset-0 z-0">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-[#050505]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-brand-accent/5 blur-[120px] rounded-full" />
    </div>
  </section>
);

const OriginStory = () => (
  <section className="py-32 md:py-48">
    <div className="container-custom">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 md:gap-24 items-center">
        {/* Left: Image */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-5 relative aspect-[2/3] rounded-[2.5rem] overflow-hidden border border-white/10 group"
        >
          <Image 
            src="/images/process_3.png" 
            alt="Founder working on a luxury vehicle" 
            fill 
            className="object-cover grayscale group-hover:grayscale-0 transition-all duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        </motion.div>

        {/* Right: Text */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-7 flex flex-col items-start gap-8"
        >
          <span className="text-[12px] font-bold uppercase tracking-[0.2em] text-brand-accent">Our Story</span>
          <h2 className="font-heading text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
            It started with one car<br />and one obsession.
          </h2>
          <div className="flex flex-col gap-6 max-w-[520px]">
            <p className="text-white/60 text-[17px] leading-[1.8] font-light">
              Back in [YEAR], I was spending every weekend detailing my own car — not because I had to, but because I couldn't stop. There's something about watching a dull, scratched surface come back to life that never gets old. Friends noticed. Then friends of friends started asking. What began in a small garage became [BUSINESS NAME].
            </p>
            <p className="text-white/60 text-[17px] leading-[1.8] font-light">
              Today we've worked on everything from everyday hatchbacks to Porsches and AMGs. The tools are more professional now. The products are better. But the obsession is exactly the same as day one.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

const CredibilityStats = () => (
  <section className="py-32 bg-white/2 border-y border-white/5">
    <div className="container-custom">
      <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10">
        {[
          { value: "8+", label: "Years in Business" },
          { value: "1,200+", label: "Cars Detailed" },
          { value: "4.9★", label: "Average Rating" },
          { value: "100%", label: "Satisfaction Guaranteed" }
        ].map((stat, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="flex flex-col items-center justify-center p-8 gap-4"
          >
            <span className="font-heading text-5xl md:text-6xl font-extrabold tracking-tighter text-white">
              {stat.value}
            </span>
            <span className="text-[10px] md:text-[12px] uppercase tracking-[0.2em] font-bold text-white/40 text-center">
              {stat.label}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const PillarCard = ({ icon, title, body }: { icon: React.ReactNode, title: string, body: string }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="bg-white p-10 rounded-[2rem] border border-[#E5E5E5] flex flex-col gap-6"
  >
    <div className="text-brand-accent">
      {icon}
    </div>
    <h3 className="font-heading text-xl font-bold text-black">{title}</h3>
    <p className="text-[#666666] text-[15px] leading-relaxed">
      {body}
    </p>
  </motion.div>
);

const WhyUs = () => (
  <section className="py-32 bg-white">
    <div className="container-custom">
      <div className="mb-20 text-center flex flex-col items-center">
        <span className="text-[12px] font-bold uppercase tracking-[0.2em] text-brand-accent mb-4">Why choose us</span>
        <h2 className="font-heading text-4xl md:text-5xl font-extrabold tracking-tight text-black">
          The standard we hold ourselves to.
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <PillarCard 
          icon={<svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="14" cy="14" r="9"/><path d="M21 21l7 7"/></svg>}
          title="Obsessive precision"
          body="We measure quality in things most people can't even see. Every panel, every gap, every reflection — we notice what others miss and fix what others skip."
        />
        <PillarCard 
          icon={<svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M16 4l10 5v10c0 5-10 9-10 9s-10-4-10-9V9l10-5z"/></svg>}
          title="Professional-grade only"
          body="We use the same products trusted by detailers working on Ferraris and Lamborghinis. Gyeon, Gtechniq, Koch-Chemie. No cheap substitutes, ever."
        />
        <PillarCard 
          icon={<svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M20 12l-8 8-4-4"/><circle cx="16" cy="16" r="13"/></svg>}
          title="Your car, our responsibility"
          body="Full accountability from drop-off to pick-up. We treat every vehicle like it belongs to someone we care about — because it does."
        />
      </div>
    </div>
  </section>
);


const Trustlogos = () => (
  <section className="py-24 bg-[#0a0a0a] border-y border-white/5">
    <div className="container-custom text-center">
      <h3 className="text-white/80 font-bold mb-4">We only use what we'd use on our own cars.</h3>
      <p className="text-white/40 text-sm mb-12 uppercase tracking-widest font-medium">Professional-grade brands used by the world's top detailers.</p>
      
      <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-8 text-white/30 font-heading text-lg tracking-widest font-bold">
        {["GYEON", "GTECHNIQ", "KOCH-CHEMIE", "MEGUIAR'S PRO", "3M", "CARPRO"].map((brand) => (
          <span key={brand} className="hover:text-white transition-colors cursor-default whitespace-nowrap">
            {brand}
          </span>
        ))}
      </div>
      {/* Replace brand names with <img> logo tags when assets are available */}
    </div>
  </section>
);

const MissionQuote = () => (
  <section className="py-48 bg-[#0a0a0a] relative overflow-hidden">
    <div className="container-custom text-center flex flex-col items-center relative z-10">
      <Quotes size={80} weight="fill" className="text-brand-accent opacity-20 mb-12" />
      <motion.p 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="font-heading text-3xl md:text-5xl font-light leading-[1.4] max-w-3xl mb-12 text-balance"
      >
        "Every car we touch leaves better than it arrived. That's not a promise — it's our standard."
      </motion.p>
      <span className="text-[14px] uppercase tracking-[0.2em] font-bold text-white/40">
        — [Founder Name], Founder
      </span>
    </div>
    
    <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
  </section>
);

const FinalCTA = () => (
  <section className="py-32 bg-white text-black">
    <div className="container-custom text-center flex flex-col items-center">
      <h2 className="font-heading text-4xl md:text-5xl font-extrabold tracking-tighter mb-6">
        Ready to experience the difference?
      </h2>
      <p className="text-[#666666] text-lg mb-12 max-w-lg leading-relaxed">
        Book your detail today. No commitments, no pressure.
      </p>
      <Link 
        href="/contact"
        className="bg-black text-white px-12 py-5 rounded-lg font-bold flex items-center gap-3 hover:bg-brand-accent transition-all active:scale-95 group"
      >
        Book Now
        <ArrowRight weight="bold" size={18} className="group-hover:translate-x-1 transition-transform" />
      </Link>
    </div>
  </section>
);

// --- PAGE ---

export default function AboutUsPage() {
  return (
    <main className="bg-[#050505] text-white selection:bg-brand-accent/30 min-h-screen font-body">
      <Navbar isAbsolute={false} />

      <HeroSection />
      <OriginStory />
      <CredibilityStats />
      <WhyUs />
      <Trustlogos />
      <MissionQuote />
      <FinalCTA />

      <Footer />
    </main>
  );
}
