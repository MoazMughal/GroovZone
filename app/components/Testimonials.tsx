"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const reviews = [
  {
    name: "Arjun Mehta",
    role: "Professional Cricket Player",
    avatar: "AM",
    avatarBg: "bg-green-100 text-green-700",
    rating: 5,
    text: "My batting grip improved noticeably within 3 weeks. The adjustable resistance is a game-changer — I use it during warm-ups before every match.",
  },
  {
    name: "Sarah Williams",
    role: "Tennis Coach, ITF Certified",
    avatar: "SW",
    avatarBg: "bg-yellow-100 text-yellow-700",
    rating: 5,
    text: "I recommend GroovZone to all my students. The ergonomic design prevents strain and the results speak for themselves. Grip strength up 35% in 6 weeks.",
  },
  {
    name: "Marcus Chen",
    role: "Competitive Powerlifter",
    avatar: "MC",
    avatarBg: "bg-blue-100 text-blue-700",
    rating: 5,
    text: "Grip used to be my limiting factor on deadlifts. Not anymore. This thing is built solid and the resistance levels are perfect for progressive overload.",
  },
  {
    name: "Priya Nair",
    role: "Fitness Trainer",
    avatar: "PN",
    avatarBg: "bg-violet-100 text-violet-700",
    rating: 5,
    text: "Compact, durable, and effective. I carry it everywhere. My clients love it and the results are consistent across all fitness levels.",
  },
];

function TestimonialCard({ review, index }: { review: (typeof reviews)[0]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-300"
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
    >
      {/* Stars */}
      <div className="flex gap-0.5 mb-4">
        {Array.from({ length: review.rating }).map((_, i) => (
          <span key={i} className="text-yellow-400 text-base">★</span>
        ))}
      </div>

      <p className="text-slate-600 text-sm leading-relaxed mb-6">
        &ldquo;{review.text}&rdquo;
      </p>

      <div className="flex items-center gap-3">
        <div className={`w-10 h-10 rounded-full ${review.avatarBg} flex items-center justify-center text-xs font-bold`}>
          {review.avatar}
        </div>
        <div>
          <p className="text-slate-900 text-sm font-bold">{review.name}</p>
          <p className="text-slate-400 text-xs">{review.role}</p>
        </div>
      </div>
    </motion.div>
  );
}

export default function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section className="py-24 px-6 md:px-12 bg-slate-50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="text-blue-500 text-sm font-bold uppercase tracking-widest">Real Results</span>
          <h2 className="text-4xl md:text-5xl font-black mt-3 text-slate-900">Athletes Love It</h2>
          <p className="text-slate-500 mt-4">Trusted by professionals across sports and fitness.</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((r, i) => <TestimonialCard key={r.name} review={r} index={i} />)}
        </div>
      </div>
    </section>
  );
}
