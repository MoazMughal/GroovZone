"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const sports = [
  {
    name: "Tennis",
    description: "Dominate every serve and volley. Superior grip strength translates directly to racket control and shot power.",
    emoji: "🎾",
    tag: "bg-yellow-50 text-yellow-700 border-yellow-200",
    image: "/Images/WhatsApp Image 2026-04-29 at 10.08.57 PM.jpeg",
    extraImage: "/Tenis.png",
    extraAlt: "Tennis grip training in action",
  },
  {
    name: "Cricket",
    description: "Grip the bat with confidence. Improve your batting stance and bowling precision with targeted forearm training.",
    emoji: "🏏",
    tag: "bg-green-50 text-green-700 border-green-200",
    image: "/Images/WhatsApp Image 2026-04-29 at 10.08.58 PM.jpeg",
    extraImage: "/Cric.png",
    extraAlt: "Cricket grip training in action",
  },
  {
    name: "Gym",
    description: "Lift heavier, hold longer. Eliminate grip as the weak link in your deadlifts, pull-ups, and rows.",
    emoji: "🏋️",
    tag: "bg-blue-50 text-blue-700 border-blue-200",
    image: "/Images/WhatsApp Image 2026-04-29 at 10.08.59 PM.jpeg",
    extraImage: null,
    extraAlt: null,
  },
];

function SportCard({ sport, index }: { sport: (typeof sports)[0]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      className="rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-sm hover:shadow-lg transition-shadow duration-300 group flex flex-col"
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
    >
      {/* Primary product image */}
      <div className="relative bg-white overflow-hidden" style={{ aspectRatio: "4/3" }}>
        <Image
          src={sport.image}
          alt={sport.name}
          fill
          className="object-contain p-4 transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>

      {/* Extra sport image (Tennis / Cricket only) — full natural size */}
      {sport.extraImage && (
        <div className="border-t border-slate-100 bg-white w-full">
          <Image
            src={sport.extraImage}
            alt={sport.extraAlt ?? sport.name}
            width={0}
            height={0}
            sizes="(max-width: 768px) 100vw, 33vw"
            className="w-full h-auto block"
          />
        </div>
      )}

      {/* Content */}
      <div className="p-6 border-t border-slate-100 flex-1">
        <div className="flex items-center gap-2 mb-3">
          <span className={`text-xs font-bold px-3 py-1 rounded-full border ${sport.tag}`}>
            {sport.emoji} {sport.name}
          </span>
        </div>
        <p className="text-slate-500 text-sm leading-relaxed">{sport.description}</p>
      </div>
    </motion.div>
  );
}

export default function SportsUsage() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section className="py-24 px-6 md:px-12 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="text-blue-500 text-sm font-bold uppercase tracking-widest">Versatile Performance</span>
          <h2 className="text-4xl md:text-5xl font-black mt-3 text-slate-900">One Device. Every Sport.</h2>
          <p className="text-slate-500 mt-4 max-w-xl mx-auto">
            Whether you&apos;re on the court, pitch, or gym floor — GroovZone keeps you at the top of your game.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {sports.map((s, i) => (
            <SportCard key={s.name} sport={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
