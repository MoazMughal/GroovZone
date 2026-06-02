"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import OrderModal from "./OrderModal";

export default function FinalCTA() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <section
        id="cta"
        className="py-20 sm:py-32 px-4 sm:px-6 md:px-12 bg-gradient-to-br from-blue-600 via-blue-500 to-indigo-600 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-64 sm:w-96 h-64 sm:h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/3 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-48 sm:w-64 h-48 sm:h-64 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/3 pointer-events-none" />

        <motion.div
          ref={ref}
          className="relative max-w-3xl mx-auto text-center"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <motion.div
            className="inline-flex items-center gap-2 bg-white/15 border border-white/30 text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest mb-6 sm:mb-8"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
            Limited Stock Available
          </motion.div>

          <motion.h2
            className="text-4xl sm:text-5xl md:text-7xl font-black text-white leading-tight mb-4 sm:mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            Upgrade Your Grip Today
          </motion.h2>

          <motion.p
            className="text-blue-100 text-base sm:text-lg mb-8 sm:mb-10 max-w-xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.25 }}
          >
            Join thousands of athletes who&apos;ve already transformed their performance.
            One device. Every sport. Unstoppable grip.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.35 }}
          >
            <motion.button
              onClick={() => setModalOpen(true)}
              className="bg-white hover:bg-blue-50 text-blue-600 font-black px-10 py-4 rounded-full text-base transition-colors duration-200 shadow-xl w-full sm:w-auto"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
            >
              Order Now
            </motion.button>
            <p className="text-blue-200 text-sm">Free shipping on all orders</p>
          </motion.div>

          <motion.div
            className="mt-12 sm:mt-16 grid grid-cols-3 gap-4 sm:gap-6 border-t border-white/20 pt-10 sm:pt-12"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            {[
              { value: "40%", label: "Grip Strength Gain" },
              { value: "8 Wks", label: "Average Results" },
              { value: "5 Stars", label: "Avg. Rating" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-2xl sm:text-3xl font-black text-white">{stat.value}</p>
                <p className="text-blue-200 text-xs mt-1">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      <OrderModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
