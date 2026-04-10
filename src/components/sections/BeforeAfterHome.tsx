import React from "react";
import { BeforeAfter } from "@/components/BeforeAfter";

export default function BeforeAfterHome() {
  return (
    <section className="pt-32 pb-16 bg-[#050505]">
      <div className="container-custom">
        <div className="flex flex-col items-center text-center mb-24">
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/40 mb-4">Before & After</span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold tracking-tighter mb-6">Seeing the difference</h2>
          <p className="text-white/60 max-w-xl leading-relaxed text-balance">
            Real transformations. Restoring that new car feeling.
          </p>
        </div>

        <div className="flex flex-col gap-16">
          <BeforeAfter 
            before="/images/home_before.png" 
            after="/images/home_after.png" 
            label="Transformed back to showroom condition." 
          />
        </div>
      </div>
    </section>
  );
}
