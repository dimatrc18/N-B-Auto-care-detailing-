"use client";

import React from "react";
import { motion } from "framer-motion";

const steps = [
  {
    number: "1",
    title: "Book",
    description: "Pick a time. Done."
  },
  {
    number: "2",
    title: "Drop off",
    description: "Leave the rest to us."
  },
  {
    number: "3",
    title: "Pick up",
    description: "You'll see the difference immediately."
  }
];

const Steps = () => {
  return (
    <section className="py-32 bg-[#050505] border-t border-white/5">
      <div className="container-custom">
        <div className="flex flex-col items-center text-center mb-24">
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/40 mb-4">The process</span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold tracking-tighter mb-6 underline decoration-brand-green/20 underline-offset-8">Three steps. That's it.</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 relative">
          {steps.map((step, idx) => (
            <motion.div 
              key={step.number}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2, duration: 0.8, type: "spring" }}
              className="group flex flex-col items-center text-center gap-6"
            >
              <div className="w-12 h-12 rounded-full border border-white/20 grid place-items-center font-heading font-extrabold text-xl group-hover:bg-white group-hover:text-brand-black transition-all duration-500">
                {step.number}
              </div>
              <h3 className="font-heading text-2xl font-bold text-white group-hover:text-brand-accent transition-colors">{step.title}</h3>
              <p className="text-white/40 text-sm leading-relaxed max-w-[280px]">
                {step.description}
              </p>
            </motion.div>
          ))}
          
          {/* Connector Line (Desktop) */}
          <div className="hidden md:block absolute top-[24px] left-[15%] right-[15%] h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent -z-10" />
        </div>
      </div>
    </section>
  );
};

export default Steps;
