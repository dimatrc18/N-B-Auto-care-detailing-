"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { WhatsappLogo, Calendar } from "@phosphor-icons/react";

const FinalCTA = () => {
  return (
    <section className="relative w-full h-[600px] flex flex-col items-center justify-center overflow-hidden border-t border-white/5 isolate">
      {/* Background Image (Same as Hero for Consistency) */}
      <div className="absolute inset-0 -z-10 bg-cover bg-center" style={{ backgroundImage: 'url("/images/hero_bg.png")' }}>
        <div className="absolute inset-0 bg-brand-black/70 backdrop-blur-sm" />
      </div>

      <div className="container-custom text-center relative z-10 flex flex-col items-center gap-8">
        <motion.h2 
          initial={{ scale: 0.95, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          className="font-heading text-5xl md:text-7xl font-extrabold tracking-tighter leading-[1.1]"
        >
          Ready for a <br />
          <span className="text-white/40">showroom finish?</span>
        </motion.h2>

        <motion.p 
          initial={{ y: 10, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-white/60 text-lg md:text-xl max-w-xl mb-6 mx-auto leading-relaxed"
        >
          See the difference yourself.
        </motion.p>

        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center gap-4"
        >
          <Link 
            href="/contact" 
            className="w-full sm:w-auto bg-white text-brand-black px-10 py-5 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-white/90 transition-all active:scale-[0.98] group"
          >
            <Calendar weight="bold" size={20} />
            Book online
          </Link>
          <Link 
            href="https://wa.me/yournumber" 
            className="w-full sm:w-auto bg-brand-accent text-white px-10 py-5 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-brand-accent/90 transition-all active:scale-[0.98] group"
          >
            <WhatsappLogo weight="bold" size={20} />
            WhatsApp
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalCTA;
