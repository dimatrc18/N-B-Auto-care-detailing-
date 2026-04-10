"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "@phosphor-icons/react";

const expertiseData = [
  {
    title: "Exterior Detailing",
    description: "Dirt out. Shine back. Paint protected.",
    image: "/images/expertise_exterior.png",
    link: "/services/exterior"
  },
  {
    title: "Interior Detailing",
    description: "Every surface. Every corner. Feels brand new.",
    image: "/images/expertise_interior.png",
    link: "/services/interior"
  },
  {
    title: "Graphene Coating",
    description: "One treatment. Years of protection. Zero effort.",
    image: "/images/expertise_coating.png",
    link: "/services/coating"
  }
];

const ExpertiseCard = ({ service, index }: { service: typeof expertiseData[0], index: number }) => (
  <motion.div 
    initial={{ y: 40, opacity: 0 }}
    whileInView={{ y: 0, opacity: 1 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.2, duration: 0.8 }}
    className="group relative flex flex-col bg-white/5 rounded-[2rem] border border-white/10 overflow-hidden hover:border-white/20 transition-all duration-500 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]"
  >
    <div className="aspect-[4/3] overflow-hidden">
      <Image 
        src={service.image} 
        alt={service.title}
        width={600}
        height={450}
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
      />
    </div>
    <div className="p-10 flex flex-col items-start gap-4">
      <h3 className="font-heading text-2xl font-bold tracking-tight">{service.title}</h3>
      <p className="text-white/60 leading-relaxed text-sm">
        {service.description}
      </p>
      <button className="mt-4 flex items-center gap-2 text-white font-bold group/btn active:scale-95 transition-all">
        <span className="text-xs uppercase tracking-widest border-b border-white/20 group-hover/btn:border-white transition-colors pb-1">View Case</span>
        <ArrowRight weight="bold" size={14} className="group-hover/btn:translate-x-1 transition-transform" />
      </button>
    </div>
  </motion.div>
);

const Expertise = () => {
  return (
    <section className="py-32 bg-[#050505]">
      <div className="container-custom">
        <div className="flex flex-col items-center text-center mb-24">
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/40 mb-4">What we do</span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold tracking-tighter mb-6">Our expertise</h2>
          <p className="text-white/60 max-w-xl leading-relaxed text-balance">
            Any car. Any condition. Always better than before.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {expertiseData.map((service, idx) => (
            <ExpertiseCard key={service.title} service={service} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Expertise;
