"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const steps = [
  {
    title: "Hold the Device",
    description: "Wrap your fingers naturally around the ergonomic body. The contoured grip aligns with your hand's natural position.",
    icon: "✋",
    color: "bg-blue-50 border-blue-200",
    numColor: "bg-blue-500",
  },
  {
    title: "Adjust Resistance",
    description: "Dial in your resistance level — from light warm-up to maximum strength training. 5 levels for every stage.",
    icon: "⚙️",
    color: "bg-indigo-50 border-indigo-200",
    numColor: "bg-indigo-500",
  },
  {
    title: "Squeeze and Train",
    description: "Perform controlled reps. Feel the resistance build grip strength, forearm endurance, and finger dexterity.",
    icon: "💪",
    color: "bg-violet-50 border-violet-200",
    numColor: "bg-violet-500",
  },
];

function StepCard({ step, index }: { step: (typeof steps)[0]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      className="flex flex-col items-center text-center"
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
    >
      <motion.div
        className={`relative w-24 h-24 rounded-2xl ${step.color} border-2 flex items-center justify-center mb-6 text-4xl shadow-sm`}
        whileHover={{ scale: 1.08, transition: { duration: 0.2 } }}
      >
        {step.icon}
        <span className={`absolute -top-3 -right-3 w-7 h-7 rounded-full ${step.numColor} text-white text-xs font-black flex items-center justify-center shadow`}>
          {index + 1}
        </span>
      </motion.div>
      <h3 className="text-xl font-bold text-slate-900 mb-3">{step.title}</h3>
      <p className="text-slate-500 text-sm leading-relaxed max-w-xs">{step.description}</p>
    </motion.div>
  );
}

export default function HowItWorks() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section className="py-24 px-6 md:px-12 bg-slate-50">
      <div className="max-w-5xl mx-auto">
        <motion.div
          ref={ref}
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="text-blue-500 text-sm font-bold uppercase tracking-widest">Simple Process</span>
          <h2 className="text-4xl md:text-5xl font-black mt-3 text-slate-900">How It Works</h2>
          <p className="text-slate-500 mt-4 max-w-md mx-auto">Three simple steps to stronger grip performance.</p>
        </motion.div>

        <div className="relative">
          {/* Connecting line */}
          <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-blue-200 via-indigo-200 to-violet-200" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {steps.map((s, i) => <StepCard key={s.title} step={s} index={i} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
