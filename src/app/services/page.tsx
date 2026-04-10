"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Motorcycle } from "@phosphor-icons/react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/sections/Footer";

const servicesData = [
  {
    title: "Exterior cleaning",
    description: "Thorough exterior cleaning with foam, two-bucket hand wash, for a pristine exterior.",
    image: "/images/expertise_exterior.png"
  },
  {
    title: "Interior cleaning",
    description: "Deep cleaning of leather, upholstery, carpet, plastic, steam cleaning, leaving your car interior refreshed.",
    image: "/images/expertise_interior.png"
  },
  {
    title: "Paint correction & polishing",
    description: "Multi-stage machine polishing to remove swirls, scratches, and restore deep gloss.",
    image: "/images/service_paint.png"
  },
  {
    title: "Protection & Coating",
    description: "Ceramic coating for long-term protection against UV, dirt, and contaminants. Lasts up to 5 years.",
    image: "/images/expertise_coating.png"
  },
  {
    title: "Headlight repair",
    description: "Restore foggy or yellowish headlights to like-new clarity and improve nighttime visibility.",
    image: "/images/service_headlight.png"
  },
  {
    title: "Premium Detail",
    description: "The complete transformation package. Full interior and exterior deep cleaning and protection.",
    image: "/images/service_premium.png"
  },
  {
    title: "Business & Fleet",
    description: "Professional appearance management for company vehicles and luxury dealership fleets.",
    image: "/images/fleet_bg.png"
  },
  {
    title: "Motor vehicles",
    description: "Specialized detailing for motorcycles, focusing on chrome, engine parts, and paint protection.",
    image: "/images/service_motorcycle.png"
  }
];

const ServiceCard = ({ service, index }: { service: typeof servicesData[0], index: number }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1 }}
    className="group bg-white/5 rounded-[2rem] border border-white/5 overflow-hidden flex flex-col hover:border-white/20 transition-all duration-500"
  >
    <div className="aspect-video relative overflow-hidden bg-white/5 flex items-center justify-center">
      <Image 
        src={service.image} 
        alt={service.title}
        fill
        className="object-cover group-hover:scale-105 transition-transform duration-700"
      />
    </div>
    <div className="p-8 pb-10 flex flex-col items-start gap-4">
      <h3 className="font-heading text-2xl font-bold tracking-tight">{service.title}</h3>
      <p className="text-white/50 text-sm leading-relaxed max-w-[90%]">
        {service.description}
      </p>
      <Link 
        href="/contact"
        className="mt-4 flex items-center gap-2 text-white font-bold group/btn active:scale-95 transition-all"
      >
        <span className="text-xs uppercase tracking-widest border-b border-white/20 group-hover/btn:border-brand-accent group-hover/btn:text-brand-accent transition-colors pb-1">Request a quote</span>
        <ArrowRight weight="bold" size={14} className="group-hover/btn:translate-x-1 group-hover/btn:text-brand-accent transition-all" />
      </Link>
    </div>
  </motion.div>
);

export default function ServicesPage() {
  return (
    <main className="bg-[#050505] text-white selection:bg-brand-accent/30 min-h-screen">
      <Navbar isAbsolute={false} />

      {/* HERO */}
      <section className="py-24 md:py-32 border-b border-white/5">
        <div className="container-custom text-center flex flex-col items-center">
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/40 mb-6"
          >
            Services
          </motion.span>
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="font-heading text-5xl md:text-7xl font-extrabold tracking-tighter mb-8"
          >
            Our services
          </motion.h1>
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-white/40 text-lg max-w-2xl leading-relaxed text-balance"
          >
            From exterior cleaning to ceramic coating — discover our full range of <br className="hidden md:block" /> premium detailing services.
          </motion.p>
        </div>
      </section>

      {/* GRID */}
      <section className="py-24 md:py-32">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {servicesData.map((service, idx) => (
              <ServiceCard key={service.title} service={service} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="pb-32">
        <div className="container-custom">
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative px-8 py-24 rounded-[3rem] border border-white/10 bg-white/5 flex flex-col items-center text-center gap-8 overflow-hidden"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold tracking-tighter max-w-xl leading-tight">
              Not sure which service you need?
            </h2>
            <p className="text-white/40 max-w-lg">
              Get in touch and we will be happy to advise you on the best treatment for your vehicle.
            </p>
            <Link 
              href="/contact" 
              className="bg-white text-brand-black px-12 py-5 rounded-xl font-bold flex items-center gap-3 hover:bg-brand-accent hover:text-white transition-all active:scale-95 group"
            >
              Request a quote
              <ArrowRight weight="bold" size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
