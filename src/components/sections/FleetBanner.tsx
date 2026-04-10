"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react";

const FleetBanner = () => {
  return (
    <section className="relative w-full h-[600px] mb-32 flex flex-col items-center justify-center overflow-hidden isolate">
      {/* Background with Overlay */}
      <div className="absolute inset-0 -z-10 bg-cover bg-center" style={{ backgroundImage: 'url("/images/fleet_bg.png")' }}>
        <div className="absolute inset-0 bg-brand-black/60 backdrop-blur-[2px]" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-brand-black/50" />
      </div>

      <div className="container-custom text-center flex flex-col items-center gap-8 relative z-10">
        <motion.span 
          initial={{ y: 10, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="px-5 py-2 rounded-full border border-white/20 bg-white/5 backdrop-blur-md text-[10px] uppercase tracking-[0.2em] font-extrabold text-white/90"
        >
          Corporate & Fleet
        </motion.span>
        
        <motion.h2 
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="font-heading text-4xl md:text-6xl font-bold tracking-tighter text-balance max-w-2xl leading-[1.1]"
        >
          Your fleet represents your business. Make it look like it.
        </motion.h2>

        <motion.p 
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-white/60 text-lg md:text-xl max-w-2xl mb-8 leading-relaxed"
        >
          Professional automotive appearance management for corporate fleets, executive transportation, and luxury dealerships.
        </motion.p>

        <motion.div
           initial={{ y: 10, opacity: 0 }}
           whileInView={{ y: 0, opacity: 1 }}
           viewport={{ once: true }}
           transition={{ delay: 0.6 }}
        >
          <Link 
            href="/contact" 
            className="group px-10 py-5 bg-white text-brand-black rounded-xl font-bold flex items-center gap-3 active:scale-[0.98] transition-all"
          >
            Request fleet comparison
            <ArrowRight weight="bold" size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default FleetBanner;
