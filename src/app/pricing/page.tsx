"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check, ArrowRight, WhatsappLogo, Calendar } from "@phosphor-icons/react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/sections/Footer";

const pricingCategories = [
  {
    title: "Exterior cleaning",
    description: "Thorough exterior care — from regular cleaning to premium wax protection.",
    packages: [
      { name: "Fresh Wash", price: "from $80", features: ["Foam pre-wash", "Hand wash", "Tire dressing", "Glass cleaning", "Dry microfiber"], isFeatured: false },
      { name: "Regular Wash", price: "from $120", features: ["Fresh Wash +", "Decontamination", "Conditioner", "Spray sealant", "Final walkthrough"], isFeatured: false },
      { name: "Premium Wash", price: "from $180", features: ["Regular Wash +", "Hand wax coating", "Exterior protection", "Engine bay dusting", "Tire gel dressing"], isFeatured: true }
    ]
  },
  {
    title: "Interior cleaning",
    description: "Deep interior restoration — for a vehicle that feels as good as it looks.",
    packages: [
      { name: "Basic Clean", price: "from $100", features: ["Vacuuming", "Dashboard wipe", "Glass cleaning", "Door jambs"], isFeatured: false },
      { name: "Comfort Clean", price: "from $180", features: ["Basic Clean +", "Upholstery shampoo", "Leather conditioning", "Steam cleaning", "Full sanitization"], isFeatured: false },
      { name: "Premium Clean", price: "from $280", features: ["Comfort Clean +", "Deep stain removal", "Odor neutralization", "Trim restoration", "Fabric protection"], isFeatured: true }
    ]
  },
  {
    title: "Paint correction & polishing",
    description: "Restoring the depth and shine of your vehicle's paintwork.",
    packages: [
      { name: "Surface polishing", price: "from $350", features: ["1-stage polishing", "Swirl removal", "Mirror-like finish", "Sealant protection"], isFeatured: false },
      { name: "Multi-stage polishing", price: "from $600", features: ["2-stage correction", "Deep scratch removal", "Maximum gloss", "Paint thickness check", "Graphene preparation"], isFeatured: true }
    ]
  },
  {
    title: "Business & Fleet",
    description: "Professional appearance management for corporate automotive assets.",
    packages: [
      { name: "Professional business quote", price: "Custom", features: ["Custom service schedule", "Volume-based rates", "Corporate fleet management", "Dedicated support", "Monthly billing options"], isFeatured: true }
    ]
  },
  {
    title: "Motor vehicles",
    description: "Specialized detailing focused on motorcycles and high-performance bikes.",
    packages: [
      { name: "Bikers detailing", price: "from $150", features: ["Full engine detailing", "Chrome polishing", "Paint protection", "Leather seat care"], isFeatured: true }
    ]
  }
];

const PackageCard = ({ pkg, index }: { pkg: any, index: number }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1 }}
    className={`p-8 rounded-[2rem] border transition-all duration-500 flex flex-col gap-8 ${
      pkg.isFeatured 
        ? "bg-white border-white text-brand-black" 
        : "bg-white/5 border-white/5 text-white hover:border-white/20"
    }`}
  >
    <div className="flex flex-col gap-2">
      <h3 className="font-heading text-xl font-bold tracking-tight">{pkg.name}</h3>
      <span className={`text-[10px] uppercase tracking-widest font-bold ${pkg.isFeatured ? 'text-brand-black/40' : 'text-white/40'}`}>
        {pkg.price}
      </span>
    </div>

    <ul className="flex flex-col gap-4">
      {pkg.features.map((feature: string) => (
        <li key={feature} className="flex items-center gap-3 text-sm font-medium">
          <div className={`w-5 h-5 rounded-full flex items-center justify-center border ${pkg.isFeatured ? 'border-brand-black/20 bg-brand-black/5' : 'border-white/10 bg-white/5'}`}>
            <Check weight="bold" size={10} className={pkg.isFeatured ? 'text-brand-black' : 'text-white'} />
          </div>
          <span className={pkg.isFeatured ? 'text-brand-black/70' : 'text-white/60'}>{feature}</span>
        </li>
      ))}
    </ul>

    <Link 
      href="/contact"
      className={`mt-auto py-4 rounded-xl font-bold text-sm text-center flex items-center justify-center gap-2 transition-all active:scale-[0.98] ${
        pkg.isFeatured 
          ? "bg-brand-black text-white hover:bg-brand-accent" 
          : "border border-white/10 hover:bg-white/5"
      }`}
    >
      Request a quote
      <ArrowRight weight="bold" size={14} />
    </Link>
  </motion.div>
);

export default function PricingPage() {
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
            Pricing
          </motion.span>
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="font-heading text-5xl md:text-7xl font-extrabold tracking-tighter mb-8"
          >
            Our packages
          </motion.h1>
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-white/40 text-lg max-w-2xl leading-relaxed text-balance"
          >
            Everything for your car - from interior restoration to exterior protection. <br className="hidden md:block" /> With us you'll find the right care for your car.
          </motion.p>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="py-32 flex flex-col gap-48">
        {pricingCategories.map((category, catIdx) => (
          <div key={category.title} className="container-custom">
            <div className="mb-16 border-l-2 border-brand-accent pl-8">
              <h2 className="font-heading text-3xl md:text-4xl font-bold tracking-tight mb-4">{category.title}</h2>
              <p className="text-white/40 text-sm max-w-xl">{category.description}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {category.packages.map((pkg, pkgIdx) => (
                <PackageCard key={pkg.name} pkg={pkg} index={pkgIdx} />
              ))}
            </div>
          </div>
        ))}
      </section>


      {/* FINAL CTA */}
      <section className="py-48">
        <div className="container-custom">
          <div className="flex flex-col items-center text-center gap-12">
            <h2 className="font-heading text-5xl md:text-7xl font-extrabold tracking-tighter max-w-2xl leading-tight">
              Ready for a customised quote?
            </h2>
            <p className="text-white/40 max-w-lg leading-relaxed">
              No two cars are the same. Get in touch for a tailored package that fits your vehicle's specific needs and your budget.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <Link 
                href="/contact" 
                className="w-full sm:w-auto bg-white text-brand-black px-12 py-5 rounded-xl font-bold flex items-center justify-center gap-3 hover:bg-brand-accent hover:text-white transition-all active:scale-95 group"
              >
                <Calendar weight="bold" size={20} />
                Request a quote
              </Link>
              <Link 
                href="https://wa.me/yournumber" 
                className="w-full sm:w-auto bg-brand-accent text-white px-12 py-5 rounded-xl font-bold flex items-center justify-center gap-3 hover:bg-brand-accent/90 transition-all active:scale-95 group"
              >
                <WhatsappLogo weight="bold" size={20} />
                WhatsApp
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
