"use client";

import React, { useState } from "react";
import Image from "next/image";

export const BeforeAfter = ({ before, after, label }: { before: string, after: string, label: string }) => {
  const [sliderPos, setSliderPos] = useState(50);

  const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    const pos = ((x - rect.left) / rect.width) * 100;
    setSliderPos(Math.min(Math.max(pos, 0), 100));
  };

  return (
    <div className="flex flex-col items-center gap-6 group">
      <div 
        className="relative aspect-[16/10] w-full max-w-4xl rounded-[2.5rem] overflow-hidden cursor-ew-resize border border-white/10 shadow-2xl"
        onMouseMove={handleMove}
        onTouchMove={handleMove}
      >
        {/* AFTER */}
        <Image src={after} alt="After" fill className="object-cover" />
        
        {/* BEFORE (clipped) */}
        <div 
          className="absolute inset-0 z-10" 
          style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
        >
          <Image src={before} alt="Before" fill className="object-cover" />
        </div>

        {/* SLIDER LINE */}
        <div 
          className="absolute inset-y-0 z-20 w-px bg-white/50 backdrop-blur-sm shadow-[0_0_15px_rgba(255,255,255,0.5)]"
          style={{ left: `${sliderPos}%` }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-xl">
            <div className="flex gap-1">
              <div className="w-1 h-1 bg-brand-black rounded-full" />
              <div className="w-1 h-1 bg-brand-black rounded-full" />
            </div>
          </div>
        </div>

        {/* LABELS */}
        <div className="absolute bottom-6 left-6 z-30 px-4 py-2 bg-black/60 backdrop-blur-md rounded-lg text-[10px] uppercase tracking-widest font-bold border border-white/10">Before</div>
        <div className="absolute bottom-6 right-6 z-30 px-4 py-2 bg-brand-accent rounded-lg text-[10px] uppercase tracking-widest font-bold">After</div>
      </div>
      <p className="text-white/40 text-[10px] uppercase tracking-[0.3em] font-bold">{label}</p>
    </div>
  );
};
