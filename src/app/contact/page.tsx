"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Phone, MapPin, WhatsappLogo, InstagramLogo, FacebookLogo, CalendarBlank, Clock } from "@phosphor-icons/react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/sections/Footer";
import DateTimePicker from "@/components/DateTimePicker";
import { AnimatePresence } from "framer-motion";

const ContactInfoItem = ({ icon: Icon, title, content }: { icon: any, title: string, content: string }) => (
  <div className="flex gap-4 items-start">
    <Icon size={20} className="text-white/40 mt-1" />
    <div className="flex flex-col">
      <span className="text-white/80 text-sm">{content}</span>
    </div>
  </div>
);

export default function ContactPage() {
  const [name, setName] = useState('');
  const [service, setService] = useState('Exterior Detailing');
  const [dateTime, setDateTime] = useState('');
  const [comments, setComments] = useState('');
  const [isPickerOpen, setIsPickerOpen] = useState(false);

  const formatDateTime = (dt: string) => {
    if (!dt) return "";
    const date = new Date(dt);
    return date.toLocaleString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  const handleWhatsAppBooking = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hey, my name is ${name}, I want to book ${service}, at ${dateTime}. ${comments ? `Additionally: ${comments}` : ''}`;
    const url = `https://wa.me/32470404356?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <main className="bg-[#050505] text-white selection:bg-brand-accent/30 min-h-screen">
      <Navbar isAbsolute={false} />

      {/* HERO */}
      <section className="py-24 md:py-32 bg-[#050505]">
        <div className="container-custom text-center flex flex-col items-center">
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/40 mb-6"
          >
            CONTACT
          </motion.span>
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="font-heading text-5xl md:text-7xl font-extrabold tracking-tighter mb-8"
          >
            Get in touch
          </motion.h1>
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-white/60 text-lg max-w-2xl leading-relaxed mx-auto text-balance"
          >
            Do you have a question or want a free quote? Fill in the form to send us a message in Whatsapp, or call us
          </motion.p>
        </div>
      </section>

      {/* CONTACT GRID */}
      <section className="pb-32">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 md:gap-24">
            
            {/* LEFT: INFO */}
            <div className="lg:col-span-5 flex flex-col gap-12">
              <div className="flex flex-col gap-6">
                <h3 className="text-[14px] font-bold uppercase tracking-widest text-white mb-2">Contact Details</h3>
                <ContactInfoItem icon={Phone} title="Phone" content="0470 40 43 56" />
                <ContactInfoItem icon={MapPin} title="Location" content="Rue Vanderlinden 39A, 1030 Schaerbeek" />
              </div>

              <div className="flex gap-4">
                <motion.a 
                  href="#" 
                  whileHover={{ backgroundColor: "rgba(255,255,255,0.1)" }}
                  className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/60 transition-colors"
                >
                  <InstagramLogo size={20} />
                </motion.a>
                <motion.a 
                  href="#" 
                  whileHover={{ backgroundColor: "rgba(255,255,255,0.1)" }}
                  className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/60 transition-colors"
                >
                  <FacebookLogo size={20} />
                </motion.a>
              </div>
            </div>

            {/* RIGHT: FORM */}
            <div className="lg:col-span-7">
              <div className="bg-[#111111] border border-white/5 p-8 md:p-12 rounded-[2rem] shadow-2xl">
                <form onSubmit={handleWhatsAppBooking} className="flex flex-col gap-8">
                  <div className="flex flex-col gap-3">
                    <label className="text-[12px] font-bold uppercase tracking-widest text-white ml-1">Name</label>
                    <input 
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="bg-[#0a0a0a] border border-white/10 rounded-lg px-6 py-4 outline-none focus:border-brand-accent transition-colors placeholder:text-white/20 text-white"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="flex flex-col gap-3">
                      <label className="text-[12px] font-bold uppercase tracking-widest text-white ml-1">Service</label>
                      <select 
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="bg-[#0a0a0a] border border-white/10 rounded-lg px-6 py-4 outline-none focus:border-brand-accent transition-colors text-white appearance-none"
                        required
                      >
                        <option value="Exterior Detailing">Exterior Detailing</option>
                        <option value="Interior Restoration">Interior Restoration</option>
                        <option value="Ceramic Coating">Ceramic Coating</option>
                        <option value="Fleet Management">Fleet Management</option>
                      </select>
                    </div>

                    <div className="flex flex-col gap-3 relative">
                      <label className="text-[12px] font-bold uppercase tracking-widest text-white ml-1">Date & Time</label>
                      <button 
                        type="button"
                        onClick={() => setIsPickerOpen(true)}
                        className="bg-[#0a0a0a] border border-white/10 rounded-lg px-6 py-4 outline-none focus:border-brand-accent transition-colors text-white cursor-pointer w-full text-sm text-left flex items-center justify-between group"
                      >
                        <span className={dateTime ? "text-white" : "text-white/20"}>
                          {dateTime ? formatDateTime(dateTime) : "Select date & time"}
                        </span>
                        <CalendarBlank weight="bold" size={18} className="text-white/20 group-hover:text-brand-accent transition-colors" />
                      </button>
                    </div>

                    <AnimatePresence>
                      {isPickerOpen && (
                        <DateTimePicker 
                          value={dateTime}
                          onChange={setDateTime}
                          onClose={() => setIsPickerOpen(false)}
                        />
                      )}
                    </AnimatePresence>
                  </div>

                  <div className="flex flex-col gap-3">
                    <label className="text-[12px] font-bold uppercase tracking-widest text-white ml-1">Comments</label>
                    <textarea 
                      rows={5}
                      value={comments}
                      onChange={(e) => setComments(e.target.value)}
                      placeholder="Any specific requests or details..."
                      className="bg-[#0a0a0a] border border-white/10 rounded-lg px-6 py-4 outline-none focus:border-brand-accent transition-colors placeholder:text-white/20 text-white resize-none"
                    />
                  </div>

                  <button 
                    type="submit"
                    className="bg-[#25D366] text-white px-12 py-5 rounded-lg font-bold flex items-center justify-center gap-3 hover:bg-[#20bd5a] transition-all active:scale-[0.98] mt-4 shadow-xl shadow-[#25D366]/20"
                  >
                    <WhatsappLogo size={24} weight="fill" />
                    Book via WhatsApp
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
