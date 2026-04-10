"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Image from "next/image";

const Navbar = ({ isAbsolute = true }: { isAbsolute?: boolean }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {!isAbsolute && <div className="h-[104px]" />}
      <motion.nav 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className={`fixed top-0 left-0 w-full z-[100] transition-colors duration-300 ${
          scrolled ? 'py-4 bg-[#050505]/95 backdrop-blur-md' : 'py-8 bg-transparent'
        }`}
      >
      <div className="container-custom flex items-center justify-between">
        {/* LOGO */}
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

        {/* LINKS */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide text-white/70">
          <Link href="/services" className="hover:text-white transition-colors">Services</Link>
           <Link href="/pricing" className="hover:text-white transition-colors">Pricing</Link>
          <Link href="/discover" className="hover:text-white transition-colors">Discover</Link>
          <Link href="/about" className="hover:text-white transition-colors">About</Link>
          <Link href="/contact" className="hover:text-white transition-colors">Contact</Link>
        </div>

        {/* CTA */}
        <Link 
          href="/contact" 
          className="bg-white text-brand-black px-6 py-2.5 rounded-full text-sm font-bold hover:bg-white/90 transition-all active:scale-95"
        >
          Book Now
        </Link>
      </div>
      </motion.nav>
    </>
  );
};

export default Navbar;
