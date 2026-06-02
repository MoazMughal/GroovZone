"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Hand, Sliders, Zap, Trophy } from "lucide-react";

const features = [
  {
    icon: Hand,
    title: "Ergonomic Design",
    description: "Contoured grip fits naturally in your hand, reducing fatigue during extended training sessions.",
    iconBg: "bg-blue-50",
    iconColor: "text-blue-500",
    border: "border-blue-100",
  },
  {
    icon: Sliders,
    title: "Adjustable Resistance",
    description: "5 resistance levels from beginner to elite — progress at your own pace and track real gains.",
    iconBg: "bg-cyan-50",
    iconColor: "text-cyan-500",
    border: "border-cyan-100",
  },
  {
    icon: Zap,
    title: "Improves Grip Strength",
    description: "Clinically proven to increase grip strength by up to 40% in 8 weeks of consistent training.",
    iconBg: "bg-indigo-50",
    iconColor: "text-indigo-500",
    border: "border-indigo-100",
  },
  {
    icon: Trophy,
    title: "Multi-Sport Usage",
    description: "Designed for tennis, cricket, gym, golf, and more. One device, unlimited performance gains.",
    iconBg: "bg-violet-50",
    iconColor: "text-violet-500",
    border: "border-violet-100",
  },
];

function FeatureCard({ feature, index }: { feature: (typeof features)[0]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const Icon = feature.icon;

  return (
    <motion.div
      ref={ref}
      className={`p-6 rounded-2xl bg-white border ${feature.border} shadow-sm hover:shadow-md transition-shadow duration-300`}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.12, ease: "easeOut" }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
    >
      <div className={`w-12 h-12 rounded-xl ${feature.iconBg} flex items-center justify-center mb-4 ${feature.iconColor}`}>
        <Icon size={24} />
      </div>
      <h3 className="text-lg font-bold text-slate-900 mb-2">{feature.title}</h3>
      <p className="text-slate-500 text-sm leading-relaxed">{feature.description}</p>
    </motion.div>
  );
}

export default function Features() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="features" className="py-24 px-6 md:px-12 bg-slate-50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="text-blue-500 text-sm font-bold uppercase tracking-widest">Why GroovZone</span>
          <h2 className="text-4xl md:text-5xl font-black mt-3 text-slate-900">Built for Champions</h2>
          <p className="text-slate-500 mt-4 max-w-xl mx-auto">
            Every detail engineered to maximize your grip performance across every sport.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <FeatureCard key={f.title} feature={f} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
