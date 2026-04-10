"use client";

import React, { useState, useEffect } from "react";
import { CaretUp } from "@phosphor-icons/react";
import { motion, AnimatePresence } from "framer-motion";

export const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          onClick={scrollToTop}
          className="fixed bottom-8 left-8 z-[100] w-12 h-12 flex items-center justify-center rounded-full bg-brand-accent text-white shadow-xl hover:bg-white hover:text-black transition-colors duration-300 border border-white/20"
          aria-label="Scroll to top"
        >
          <CaretUp weight="bold" size={24} />
        </motion.button>
      )}
    </AnimatePresence>
  );
};
