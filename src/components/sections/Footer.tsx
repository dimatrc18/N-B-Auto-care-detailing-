"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Car, InstagramLogo, FacebookLogo, TwitterLogo, YoutubeLogo, CaretUp } from "@phosphor-icons/react";
import { motion } from "framer-motion";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="pt-32 pb-16 bg-[#050505] border-t border-white/5 relative isolate">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 lg:gap-32 mb-24">
          
          {/* BRAND */}
          <div className="flex flex-col gap-8">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-full flex items-center justify-center overflow-hidden border border-white/20 relative group-hover:border-white/50 transition-all">
                <Image 
                  src="/images/nb_logo.jpg" 
                  alt="N&B Auto Care Logo" 
                  fill 
                  className="object-cover"
                />
              </div>
              <span className="font-heading text-xl font-bold tracking-tight uppercase">
                N&B Auto Care
              </span>
            </Link>
            <p className="text-white/40 text-sm leading-relaxed text-balance">
              Professional automotive appearance management for enthusiasts, luxury car owners, and corporate fleets. Experience the showroom finish at our dedicated studio.
            </p>
            <div className="flex items-center gap-4 text-white/40">
              <Link href="#" className="hover:text-white transition-colors"><InstagramLogo size={24} weight="bold" /></Link>
              <Link href="#" className="hover:text-white transition-colors"><FacebookLogo size={24} weight="bold" /></Link>
              <Link href="#" className="hover:text-white transition-colors"><TwitterLogo size={24} weight="bold" /></Link>
              <Link href="#" className="hover:text-white transition-colors"><YoutubeLogo size={24} weight="bold" /></Link>
            </div>
          </div>

          {/* PAGES */}
          <div className="flex flex-col gap-8">
            <h4 className="font-heading font-bold text-sm uppercase tracking-widest text-white/90">Pages</h4>
            <div className="flex flex-col gap-4 text-sm text-white/40 font-medium">
              <Link href="/services" className="hover:text-white transition-colors">Services</Link>
              <Link href="/pricing" className="hover:text-white transition-colors">Pricing</Link>
              <Link href="/about" className="hover:text-white transition-colors">About Us</Link>
              <Link href="/contact" className="hover:text-white transition-colors">Contact</Link>
              <Link href="/discovery" className="hover:text-white transition-colors">Discovery</Link>
            </div>
          </div>

          {/* HOURS */}
          <div className="flex flex-col gap-8">
            <h4 className="font-heading font-bold text-sm uppercase tracking-widest text-white/90">Hours</h4>
            <div className="flex flex-col gap-2 text-sm text-white/40 font-medium">
              <div className="flex justify-between"><span>Mon</span><span>9 am–7 pm</span></div>
              <div className="flex justify-between"><span>Tue</span><span className="text-brand-accent">Closed</span></div>
              <div className="flex justify-between"><span>Wed - Sun</span><span>9 am–7 pm</span></div>
            </div>
          </div>

          {/* CONTACT INFO */}
          <div className="flex flex-col gap-8">
            <h4 className="font-heading font-bold text-sm uppercase tracking-widest text-white/90">Contact</h4>
            <div className="flex flex-col gap-4 text-sm text-white/40 font-medium">
              <span className="flex flex-col gap-1">
                <span className="text-white/60">Phone:</span>
                <Link href="tel:+320470404356" className="hover:text-white transition-colors">0470 40 43 56</Link>
              </span>
              <span className="flex flex-col gap-1">
                <span className="text-white/60">Location:</span>
                <span>Rue Vanderlinden 39A,<br />1030 Schaerbeek</span>
              </span>
            </div>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8 text-[10px] text-white/20 uppercase tracking-[0.2em] font-bold">
          <div>© 2026 N&B Auto Care. All rights reserved.</div>
          <div className="flex items-center gap-8">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
          <button 
            onClick={scrollToTop}
            className="group flex items-center gap-2 hover:text-white transition-all active:scale-95"
          >
            <span>Back to top</span>
            <div className="w-8 h-8 rounded-full border border-white/10 grid place-items-center bg-white/5 group-hover:bg-white/10 group-hover:border-white/20 transition-all">
              <CaretUp weight="bold" size={14} />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
