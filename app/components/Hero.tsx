"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useState, useEffect } from "react";

const sports = [
  { key: "all",        label: "All Sports",  emoji: "🏅", slide: "/Slideshow/All sports.png" },
  { key: "pickleball", label: "Pickleball",  emoji: "🏓", slide: "/Slideshow/WhatsApp Image 2026-04-30 at 1.22.50 PM.jpeg" },
  { key: "padel",      label: "Padel",       emoji: "🎾", slide: "/Slideshow/WhatsApp Image 2026-04-30 at 1.22.50 PM (1).jpeg" },
  { key: "golf",       label: "Golf",        emoji: "⛳", slide: "/Slideshow/WhatsApp Image 2026-04-30 at 1.22.51 PM.jpeg" },
  { key: "cricket",    label: "Cricket",     emoji: "�", slide: "/Slideshow/WhatsApp Image 2026-04-30 at 1.22.51 PM (1).jpeg" },
  { key: "tennis",     label: "Tennis",      emoji: "🎾", slide: "/Slideshow/WhatsApp Image 2026-04-30 at 1.22.54 PM.jpeg" },
];

export default function Hero() {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    const t = setInterval(() => {
      setDirection(1);
      setActive((p) => (p + 1) % sports.length);
    }, 3200);
    return () => clearInterval(t);
  }, []);

  const goTo = (idx: number) => {
    setDirection(idx > active ? 1 : -1);
    setActive(idx);
  };

  const current = sports[active];

  return (
    <section className="relative w-full h-screen overflow-hidden bg-black">

      {/* ── Full-screen background image ── */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          className="absolute inset-0"
          initial={{ opacity: 0, x: direction > 0 ? 80 : -80 }}
          animate={{ opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" } }}
          exit={{ opacity: 0, x: direction > 0 ? -80 : 80, transition: { duration: 0.35, ease: "easeIn" } }}
        >
          <Image
            src={current.slide}
            alt={current.label}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-black/35" />
        </motion.div>
      </AnimatePresence>

      {/* ── Brand text — top center ── */}
      <motion.div
        className="absolute top-16 left-1/2 -translate-x-1/2 z-20 text-center w-full px-4"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-white/70 mb-1">
          Premium Grip Trainer
        </p>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white leading-tight drop-shadow-lg">
          Groov<span className="text-blue-400">Zone</span>
        </h1>
        <p className="text-white/70 text-sm sm:text-base mt-1 font-medium">
          Train Your Grip. Control Your Game.
        </p>
      </motion.div>

      {/* ── Sport buttons — responsive grid at bottom on mobile, floating on desktop ── */}

      {/* Mobile: horizontal scrollable row */}
      <div className="absolute bottom-16 left-0 right-0 z-20 flex md:hidden justify-center gap-3 px-4 flex-wrap">
        {sports.map((sport, i) => (
          <motion.button
            key={sport.key}
            onClick={() => goTo(i)}
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 + i * 0.07 }}
            whileTap={{ scale: 0.92 }}
            aria-label={sport.label}
          >
            <div className={`
              relative flex flex-col items-center justify-center gap-0.5
              w-14 h-14 rounded-full border-2 transition-all duration-300
              ${active === i
                ? "bg-blue-500 border-blue-400 shadow-xl shadow-blue-500/50"
                : "bg-white/20 backdrop-blur-md border-white/40 shadow-md"
              }
            `}>
              <span className="text-base leading-none">{sport.emoji}</span>
              <span className="text-[9px] font-black leading-tight text-center text-white px-0.5">{sport.label}</span>
              {active === i && (
                <motion.div
                  className="absolute inset-0 rounded-full border-2 border-blue-300"
                  animate={{ scale: [1, 1.45], opacity: [0.7, 0] }}
                  transition={{ repeat: Infinity, duration: 1.3 }}
                />
              )}
            </div>
          </motion.button>
        ))}
      </div>

      {/* Desktop: floating positions */}
      {sports.map((sport, i) => {
        const positions = [
          "top-[32%] left-1/2 -translate-x-1/2",
          "top-[45%] left-[6%]",
          "top-[45%] right-[6%]",
          "top-[63%] left-[6%]",
          "top-[63%] right-[6%]",
          "bottom-[10%] left-1/2 -translate-x-1/2",
        ];
        return (
          <motion.button
            key={sport.key}
            onClick={() => goTo(i)}
            className={`absolute z-20 hidden md:block ${positions[i]}`}
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 + i * 0.08 }}
            whileHover={{ scale: 1.12 }}
            whileTap={{ scale: 0.95 }}
            aria-label={sport.label}
          >
            <div className={`
              relative flex flex-col items-center justify-center gap-0.5
              w-[68px] h-[68px] rounded-full border-2 transition-all duration-300
              ${active === i
                ? "bg-blue-500 border-blue-400 shadow-xl shadow-blue-500/50"
                : "bg-white/20 backdrop-blur-md border-white/40 hover:bg-white/30 hover:border-white/70 shadow-lg"
              }
            `}>
              <span className="text-lg leading-none">{sport.emoji}</span>
              <span className="text-[10px] font-black leading-tight text-center text-white px-1">{sport.label}</span>
              {active === i && (
                <motion.div
                  className="absolute inset-0 rounded-full border-2 border-blue-300"
                  animate={{ scale: [1, 1.45], opacity: [0.7, 0] }}
                  transition={{ repeat: Infinity, duration: 1.3 }}
                />
              )}
            </div>
          </motion.button>
        );
      })}

      {/* ── Dot indicators ── */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {sports.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            aria-label={`Slide ${i + 1}`}
            className={`transition-all duration-300 rounded-full ${
              active === i ? "w-6 h-2 bg-white" : "w-2 h-2 bg-white/40 hover:bg-white/70"
            }`}
          />
        ))}
      </div>

      {/* ── Prev / Next arrows ── */}
      <button
        onClick={() => goTo((active - 1 + sports.length) % sports.length)}
        aria-label="Previous"
        className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white hover:bg-white/40 flex items-center justify-center text-2xl transition-all"
      >‹</button>
      <button
        onClick={() => goTo((active + 1) % sports.length)}
        aria-label="Next"
        className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white hover:bg-white/40 flex items-center justify-center text-2xl transition-all"
      >›</button>

    </section>
  );
}
