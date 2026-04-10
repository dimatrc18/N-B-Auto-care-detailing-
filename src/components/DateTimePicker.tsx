"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CaretLeft, CaretRight, X, Clock, CalendarBlank } from "@phosphor-icons/react";

interface DateTimePickerProps {
  value: string;
  onChange: (value: string) => void;
  onClose: () => void;
}

export default function DateTimePicker({ value, onChange, onClose }: DateTimePickerProps) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(value ? new Date(value) : null);
  const [selectedTime, setSelectedTime] = useState(value ? value.split('T')[1]?.substring(0, 5) : "");
  const [view, setView] = useState<"date" | "time">("date");

  const daysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay();

  const handlePrevMonth = () => {
    const prevMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1);
    const now = new Date();
    now.setDate(1);
    now.setHours(0, 0, 0, 0);
    if (prevMonth >= now) {
      setCurrentDate(prevMonth);
    }
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const times = [
    "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
    "12:00", "12:30", "13:00", "13:30", "14:00", "14:30",
    "15:00", "15:30", "16:00", "16:30", "17:00", "17:30", "18:30"
  ];

  const handleDateSelect = (day: number) => {
    const newDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    setSelectedDate(newDate);
    setView("time");
  };

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time);
    if (selectedDate) {
      const year = selectedDate.getFullYear();
      const month = String(selectedDate.getMonth() + 1).padStart(2, '0');
      const day = String(selectedDate.getDate()).padStart(2, '0');
      onChange(`${year}-${month}-${day}T${time}`);
      onClose();
    }
  };

  const days = [];
  const totalDays = daysInMonth(currentDate.getFullYear(), currentDate.getMonth());
  const firstDay = firstDayOfMonth(currentDate.getFullYear(), currentDate.getMonth());

  for (let i = 0; i < firstDay; i++) {
    days.push(<div key={`empty-${i}`} className="h-10" />);
  }

  for (let d = 1; d <= totalDays; d++) {
    const dateToCheck = new Date(currentDate.getFullYear(), currentDate.getMonth(), d);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const isPast = dateToCheck < today;
    const isSelected = selectedDate?.getDate() === d && 
                       selectedDate?.getMonth() === currentDate.getMonth() && 
                       selectedDate?.getFullYear() === currentDate.getFullYear();
    const isToday = new Date().getDate() === d && 
                    new Date().getMonth() === currentDate.getMonth() && 
                    new Date().getFullYear() === currentDate.getFullYear();

    days.push(
      <button
        key={d}
        type="button"
        disabled={isPast}
        onClick={() => handleDateSelect(d)}
        className={`h-10 w-full rounded-lg text-sm font-medium transition-all ${
          isSelected 
            ? 'bg-brand-accent text-white shadow-lg shadow-brand-accent/20' 
            : isPast
              ? 'text-white/5 cursor-not-allowed'
              : isToday 
                ? 'border border-brand-accent text-brand-accent hover:bg-brand-accent/5' 
                : 'hover:bg-white/5 text-white/70 hover:text-white'
        }`}
      >
        {d}
      </button>
    );
  }

  const isTimePast = (time: string) => {
    if (!selectedDate) return false;
    const today = new Date();
    const [hours, minutes] = time.split(':').map(Number);
    const timeToCheck = new Date(selectedDate);
    timeToCheck.setHours(hours, minutes, 0, 0);
    return timeToCheck < today;
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-brand-black/80 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="bg-[#111] border border-white/10 w-full max-w-md rounded-[2.5rem] overflow-hidden shadow-2xl"
      >
        {/* HEADER */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-brand-accent/10 flex items-center justify-center">
              {view === "date" ? <CalendarBlank weight="bold" className="text-brand-accent" /> : <Clock weight="bold" className="text-brand-accent" />}
            </div>
            <h3 className="font-heading font-bold text-lg">
              {view === "date" ? "Select Date" : "Select Time"}
            </h3>
          </div>
          <button 
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-white/5 flex items-center justify-center text-white/40 hover:text-white transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* CONTENT */}
        <div className="p-6">
          <AnimatePresence mode="wait">
            {view === "date" ? (
              <motion.div
                key="date"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
              >
                <div className="flex items-center justify-between mb-6 px-2">
                  <span className="font-bold text-white/90">
                    {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
                  </span>
                  <div className="flex gap-2">
                    <button 
                      onClick={handlePrevMonth} 
                      type="button" 
                      disabled={currentDate.getMonth() <= new Date().getMonth() && currentDate.getFullYear() <= new Date().getFullYear()}
                      className="p-2 hover:bg-white/5 disabled:opacity-0 disabled:cursor-not-allowed rounded-lg text-white/40 hover:text-white"
                    >
                      <CaretLeft weight="bold" />
                    </button>
                    <button onClick={handleNextMonth} type="button" className="p-2 hover:bg-white/5 rounded-lg text-white/40 hover:text-white"><CaretRight weight="bold" /></button>
                  </div>
                </div>
                
                <div className="grid grid-cols-7 gap-1 text-center mb-2">
                  {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(day => (
                    <div key={day} className="text-[10px] uppercase font-bold text-white/20 pb-2">{day}</div>
                  ))}
                </div>
                
                <div className="grid grid-cols-7 gap-1">
                  {days}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="time"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <div className="flex items-center justify-between mb-6">
                  <button 
                    onClick={() => setView("date")}
                    type="button"
                    className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-accent hover:opacity-80 transition-all"
                  >
                    <CaretLeft weight="bold" />
                    Back to Calendar
                  </button>
                  <span className="text-white/40 text-xs font-bold">
                    {selectedDate?.toLocaleDateString()}
                  </span>
                </div>

                <div className="grid grid-cols-4 gap-2 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                  {times.map(time => {
                    const disabled = isTimePast(time);
                    return (
                      <button
                        key={time}
                        type="button"
                        disabled={disabled}
                        onClick={() => handleTimeSelect(time)}
                        className={`py-3 rounded-xl text-xs font-bold transition-all border ${
                          selectedTime === time 
                            ? 'bg-brand-accent border-brand-accent text-white shadow-lg shadow-brand-accent/20' 
                            : disabled
                              ? 'bg-white/[0.02] border-white/5 text-white/5 cursor-not-allowed'
                              : 'bg-white/5 border-white/5 text-white/60 hover:border-white/20 hover:text-white'
                        }`}
                      >
                        {time}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* FOOTER */}
        <div className="p-6 bg-white/[0.02] border-t border-white/10 flex justify-end gap-3">
          {view === "time" && selectedTime && (
             <button
               type="button"
               onClick={() => {
                 if (selectedDate) {
                   const year = selectedDate.getFullYear();
                   const month = String(selectedDate.getMonth() + 1).padStart(2, '0');
                   const day = String(selectedDate.getDate()).padStart(2, '0');
                   onChange(`${year}-${month}-${day}T${selectedTime}`);
                   onClose();
                 }
               }}
               className="bg-white text-black px-6 py-2 rounded-full text-xs font-bold hover:bg-brand-accent hover:text-white transition-all"
             >
               Confirm
             </button>
          )}
        </div>
      </motion.div>
    </div>
  );
}
