"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "@phosphor-icons/react";

const faqs = [
  {
    question: "How long does a full detail take?",
    answer: "A comprehensive interior and exterior detail typically takes between 4 to 6 hours, depending on the vehicle's condition."
  },
  {
    question: "Do I drop my car off at your location?",
    answer: "Yes, we operate out of a dedicated detailing studio to ensure the perfect environment for achieving showroom results."
  },
  {
    question: "What is the difference between wax and ceramic coating?",
    answer: "Wax provides short-term gloss and protection (1-3 months), while ceramic coating forms a permanent chemical bond for years of protection (1-5 years)."
  },
  {
    question: "Do you offer interior-only services?",
    answer: "Absolutely. We have specific packages focused solely on restoring and protecting your vehicle's interior surfaces."
  }
];

const FAQItem = ({ faq, index }: { faq: typeof faqs[0], index: number }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div 
      initial={{ y: 10, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="border-b border-white/5 py-8 first:border-t"
    >
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between text-left group"
      >
        <span className="font-heading text-lg md:text-xl font-bold text-white group-hover:text-brand-accent transition-colors">
          {faq.question}
        </span>
        <div className="w-10 h-10 rounded-full border border-white/10 grid place-items-center bg-white/5 transition-all group-hover:bg-white group-hover:text-brand-black">
          {isOpen ? <Minus weight="bold" size={16} /> : <Plus weight="bold" size={16} />}
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="py-6 text-white/50 text-sm md:text-base leading-relaxed max-w-2xl">
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const FAQ = () => {
  return (
    <section className="py-32 bg-[#050505]">
      <div className="container-custom">
        <div className="flex flex-col items-center text-center mb-24">
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/40 mb-4">Support</span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold tracking-tighter mb-6">Questions & answers</h2>
        </div>

        <div className="max-w-3xl mx-auto flex flex-col">
          {faqs.map((faq, idx) => (
            <FAQItem key={idx} faq={faq} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
