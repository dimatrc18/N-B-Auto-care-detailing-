"use client";

import React from "react";
import { motion } from "framer-motion";

const stats = [
  { value: "200+", label: "Projects Finished" },
  { value: "100%", label: "Satisfaction" },
  { value: "8+", label: "Experience" },
  { value: "1.5", label: "Years average" }
];

const Stats = () => {
  return (
    <section className="py-32 bg-[#050505]">
      <div className="container-custom">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 border-y border-white/5 py-12">
          {stats.map((stat, idx) => (
            <motion.div 
              key={stat.label}
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="flex flex-col items-center text-center gap-2"
            >
              <span className="font-heading text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-2">
                {stat.value}
              </span>
              <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/40">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
