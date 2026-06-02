"use client";

import dynamic from "next/dynamic";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const ProductScene = dynamic(() => import("./ProductScene"), { ssr: false });

export default function Product3D() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-24 px-6 md:px-12 bg-white relative overflow-hidden">
      {/* Subtle background */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-br from-blue-50/60 via-white to-indigo-50/40" />

      <div className="max-w-6xl mx-auto relative">
        <motion.div
          ref={ref}
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="text-blue-500 text-sm font-bold uppercase tracking-widest">Interactive 3D</span>
          <h2 className="text-4xl md:text-5xl font-black mt-3 text-slate-900">See It From Every Angle</h2>
          <p className="text-slate-500 mt-4 max-w-md mx-auto">
            Drag to rotate. Explore the precision engineering behind every grip.
          </p>
        </motion.div>

        <motion.div
          className="relative mx-auto w-full max-w-lg h-[420px] md:h-[520px] rounded-3xl bg-white border border-slate-200 shadow-lg overflow-hidden"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <ProductScene />

          <motion.p
            className="absolute bottom-4 left-1/2 -translate-x-1/2 text-slate-400 text-xs flex items-center gap-1.5 bg-white/80 backdrop-blur-sm px-3 py-1.5 rounded-full border border-slate-200"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ repeat: Infinity, duration: 2.5 }}
          >
            ⟳ Drag to rotate
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
