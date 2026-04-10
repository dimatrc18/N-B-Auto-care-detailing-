"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { CaretRight } from "@phosphor-icons/react";
import Navbar from "@/components/Navbar";

const LandingHero = () => {
  return (
    <section className="relative min-h-[100dvh] w-full flex flex-col items-center justify-center overflow-hidden">
      <Navbar />
      
      {/* BACKGROUND IMAGE WITH OVERLAY */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url("/images/hero_bg.png")' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-black/60 via-brand-black/40 to-brand-black" />
      </div>

      {/* CONTENT */}
      <div className="container-custom relative z-10 text-center flex flex-col items-center -mt-24 md:-mt-40">

        
        <motion.h1 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="font-heading text-4xl md:text-6xl font-extrabold leading-[1.1] tracking-tighter mb-4 max-w-xl"
        >
          Same car. <br />
          <span className="text-white/60">Completely different feeling.</span>
        </motion.h1>

        <motion.p 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-white/60 text-lg max-w-lg mb-8 leading-relaxed"
        >
          Drop it off. Pick it up. Feel the difference.
        </motion.p>

        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="flex flex-col sm:flex-row items-center gap-4"
        >
          <Link 
            href="/services" 
            className="w-full sm:w-auto bg-white text-brand-black px-10 py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-white/90 transition-all active:scale-[0.98] group"
          >
            View details
            <CaretRight weight="bold" className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link 
            href="/pricing" 
            className="w-full sm:w-auto px-10 py-5 border border-white/20 rounded-xl font-bold hover:bg-white/5 transition-all active:scale-[0.98]"
          >
            Our prices
          </Link>
        </motion.div>
      </div>

      {/* SCROLL INDICATOR */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 opacity-30"
      >
        <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent" />
      </motion.div>
    </section>
  );
};

export default LandingHero;
