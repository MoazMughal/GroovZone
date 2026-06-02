"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import OrderModal from "./OrderModal";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 sm:px-6 md:px-12 py-3 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm"
            : "bg-transparent border-b border-transparent"
        }`}
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        {/* Logo + brand name */}
        <div className="flex items-center gap-2 sm:gap-3">
          <Image
            src="/GZ1.png"
            alt="GroovZone Logo"
            width={52}
            height={52}
            className="object-contain w-10 h-10 sm:w-14 sm:h-14"
          />
          <span className={`text-xl sm:text-2xl font-black tracking-tight transition-colors duration-300 ${scrolled ? "text-slate-900" : "text-white"}`}>
            Groov<span className="text-blue-400">Zone</span>
          </span>
        </div>

        {/* Order Now */}
        <motion.button
          onClick={() => setModalOpen(true)}
          className="bg-blue-500 hover:bg-blue-600 text-white font-bold px-4 sm:px-6 py-2 sm:py-2.5 rounded-full text-sm transition-colors duration-200 shadow-md shadow-blue-500/30"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
        >
          Order Now
        </motion.button>
      </motion.nav>

      <OrderModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
