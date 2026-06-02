"use client";

import Image from "next/image";

const links = ["Features", "How It Works", "Sports", "Testimonials"];

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white">
      {/* Main footer */}
      <div className="max-w-6xl mx-auto px-6 md:px-12 py-14 grid grid-cols-1 md:grid-cols-3 gap-10">

        {/* Brand */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <Image src="/GZ1.png" alt="GroovZone" width={44} height={44} className="object-contain rounded-lg" />
            <span className="text-xl font-black">
              Groov<span className="text-blue-400">Zone</span>
            </span>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
            Premium grip strength trainer engineered for athletes across tennis, cricket, gym, and more.
          </p>
        </div>

        {/* Quick links */}
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4">Quick Links</p>
          <ul className="space-y-2">
            {links.map((l) => (
              <li key={l}>
                <a
                  href={`#${l.toLowerCase().replace(/\s+/g, "-")}`}
                  className="text-slate-400 hover:text-white text-sm transition-colors duration-200"
                >
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* CTA */}
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4">Get Yours</p>
          <p className="text-slate-400 text-sm mb-5 leading-relaxed">
            Train Your Grip. Control Your Game. Order today with free shipping.
          </p>
          <a
            href="#cta"
            className="inline-block bg-blue-500 hover:bg-blue-400 text-white font-bold px-6 py-2.5 rounded-full text-sm transition-colors duration-200 shadow-lg shadow-blue-500/20"
          >
            Order Now →
          </a>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-800 py-5 px-6 md:px-12">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-slate-600 text-xs">
            © {new Date().getFullYear()} GroovZone. All rights reserved.
          </p>
          <p className="text-slate-700 text-xs">Built for champions.</p>
        </div>
      </div>
    </footer>
  );
}
