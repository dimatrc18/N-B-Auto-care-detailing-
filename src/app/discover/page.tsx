"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/sections/Footer";

import { BeforeAfter } from "@/components/BeforeAfter";
const PortfolioItem = ({ src, index }: { src: string, index: number }) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.95 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.05 }}
    className="aspect-square relative rounded-[1.5rem] overflow-hidden border border-white/5 group hover:border-white/20 transition-all duration-500"
  >
    <Image 
      src={src} 
      alt="Portfolio" 
      fill 
      className="object-cover transition-transform duration-700 group-hover:scale-110 grayscale-[30%] group-hover:grayscale-0" 
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-6 flex flex-col justify-end">
      <span className="text-[10px] uppercase tracking-widest text-brand-accent font-bold mb-1">Archive {index + 1}</span>
      <p className="text-white text-sm font-heading font-bold">Professional Result</p>
    </div>
  </motion.div>
);

export default function DiscoverPage() {
  return (
    <main className="bg-[#050505] text-white selection:bg-brand-accent/30 min-h-screen">
      <Navbar isAbsolute={false} />

      {/* HERO */}
      <section className="py-24 md:py-32 bg-[#0a0a0a] border-b border-white/5">
        <div className="container-custom text-center flex flex-col items-center">
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-accent mb-6"
          >
            Visual Archive
          </motion.span>
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="font-heading text-5xl md:text-7xl font-extrabold tracking-tighter mb-8"
          >
            The transformation.
          </motion.h1>
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-white/40 text-lg max-w-2xl leading-relaxed text-balance"
          >
            Explore our visual storytelling through real-world transformations.<br className="hidden md:block" /> From massive restorations to obsessive maintenance.
          </motion.p>
        </div>
      </section>

      {/* SEEING THE DIFFERENCE (Before/After) */}
      <section className="py-32">
        <div className="container-custom">
          <div className="mb-24 text-center">
            <span className="text-[10px] uppercase tracking-[0.3em] text-white/20 font-bold mb-4 block">Before & After</span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold tracking-tighter">Seeing the difference</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16">
            <BeforeAfter 
              before="/images/bmw_m5_before.png" 
              after="/images/bmw_m5_after.png" 
              label="BMW M5 — Water Spots & Calcium Deposits" 
            />
            <BeforeAfter 
              before="/images/mercedes_g_wagon_before.png" 
              after="/images/mercedes_g_wagon_after.png" 
              label="Mercedes G-Wagon — Swirl Marks & Dull Paint" 
            />
          </div>
        </div>
      </section>

      {/* WORK PROCESS VIDEOS */}
      <section className="py-32 bg-[#050505]">
        <div className="container-custom">
          <div className="mb-16 text-center">
            <h2 className="font-heading text-4xl md:text-5xl font-bold tracking-tighter">View our work process</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {["/videos/video 1.mp4", "/videos/video 2.mp4", "/videos/video 3.mp4"].map((src, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15 }}
                className="relative aspect-[9/16] rounded-3xl overflow-hidden border border-white/10 shadow-2xl group"
              >
                <video 
                  src={src} 
                  autoPlay 
                  loop 
                  muted 
                  playsInline 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 border border-white/10 rounded-3xl pointer-events-none" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* RESULTS GRID */}
      <section className="py-32 bg-white/2 border-y border-white/5">
        <div className="container-custom">
          <div className="mb-24 text-center">
            <span className="text-[10px] uppercase tracking-widest text-white/20 font-bold mb-4 block">Portfolio Archive</span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold tracking-tighter mb-6">Gallery</h2>
            <p className="text-white/40 max-w-sm mx-auto text-sm">Selected work from our detailing studio</p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
            {[
              "/images/portfolio_1.png",
              "/images/expertise_exterior.png",
              "/images/expertise_interior.png",
              "/images/expertise_coating.png",
              "/images/service_headlight.png",
              "/images/service_premium.png",
              "/images/fleet_bg.png",
              "/images/service_motorcycle.png",
              "/images/service_paint.png",
              "/images/hero_bg.png",
              "/images/process_1.png",
              "/images/process_2.png"
            ].map((src, idx) => (
              <PortfolioItem key={idx} src={src} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-32">
        <div className="container-custom text-center flex flex-col items-center">
            <h2 className="font-heading text-4xl md:text-5xl font-bold tracking-tighter mb-8">Inspired by the results?</h2>
            <motion.div 
               whileHover={{ scale: 1.05 }}
               whileTap={{ scale: 0.95 }}
            >
                <a 
                href="/pricing"
                className="inline-flex items-center gap-4 bg-brand-accent text-white px-10 py-5 rounded-lg font-bold uppercase tracking-widest text-[12px] hover:bg-white hover:text-black transition-all duration-300"
                >
                See Pricing & Packages
                </a>
            </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
