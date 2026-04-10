"use client";

import React from "react";
import { motion } from "framer-motion";
import { Star } from "@phosphor-icons/react";

const testimonials = [
  {
    name: "Marouan Benfkih",
    text: "Warm and professional welcome. The manager is extremely friendly and very attentive. It's not just a car wash, but a guaranteed service from start to finish. What more can I say than: \"I recommend it 100%.\"",
    rating: 5
  },
  {
    name: "Balde Diao",
    text: "Very professional, very welcoming, I was very happy with the car wash. They take the time to wash the car thoroughly.",
    rating: 5
  },
  {
    name: "Yasmina Tato",
    text: "This is the third time I've brought my car in and I've never been disappointed! The staff are very kind and respectful, and the work is outstanding. Plus, there's a waiting room available for women 🙌🏼 ...",
    rating: 5
  }
];

const Testimonials = () => {
  return (
    <section className="py-32 bg-[#050505] overflow-hidden">
      <div className="container-custom">
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/40 mb-4">Reviews</span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold tracking-tighter mb-6">What customers say</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((review, idx) => (
            <motion.div 
              key={review.name}
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-8 bg-white/5 rounded-[2rem] border border-white/5 flex flex-col gap-6 group hover:border-white/20 transition-all duration-500 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]"
            >
              <div className="flex gap-1">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} weight="fill" size={14} className="text-white/60 group-hover:text-white transition-colors" />
                ))}
              </div>
              <p className="text-white/60 italic leading-relaxed text-sm group-hover:text-white transition-colors">
                "{review.text}"
              </p>
              <div className="mt-auto pt-6 border-t border-white/5 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-white/10 grid place-items-center font-bold text-[10px] uppercase">
                  {review.name.charAt(0)}
                </div>
                <span className="font-heading font-bold text-sm tracking-tight">{review.name}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
