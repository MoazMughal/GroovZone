"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const videos = [
  "/Vid1.mp4",
  "/Vid2.mp4",
  "/vid3.mp4",
  "/vid4.mp4",
];

function VideoCard({ src, index }: { src: string; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      className="rounded-2xl overflow-hidden bg-black shadow-lg hover:shadow-2xl transition-shadow duration-300 border border-slate-200"
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.12 }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
    >
      <div style={{ aspectRatio: "9/16" }}>
        <video
          src={src}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        />
      </div>
    </motion.div>
  );
}

export default function VideoSection() {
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
          <span className="text-blue-500 text-sm font-bold uppercase tracking-widest">In Action</span>
          <h2 className="text-4xl md:text-5xl font-black mt-3 text-slate-900">See GroovZone Perform</h2>
          <p className="text-slate-500 mt-4 max-w-xl mx-auto">
            Watch real training sessions — grip strength building in action across every sport.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {videos.map((v, i) => (
            <VideoCard key={v} src={v} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
