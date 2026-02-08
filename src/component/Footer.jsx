import { useEffect, useState } from "react";
import { useContact } from "../context/ContactContext";
import "../styles/button.css";

export default function Footer() {
  const { openContact } = useContact();
  const [isLoaded, setIsLoaded] = useState(false);
 useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <footer className="relative w-full bg-[#231042] text-white overflow-hidden isolate">
      
      {/* Edge ambient gradients (lg+) */}
      <div className="pointer-events-none hidden lg:block absolute inset-0">
        <div className="absolute left-0 top-0 h-full w-1/4 bg-gradient-to-r from-[#6D33D0]/10 to-transparent" />
        <div className="absolute right-0 top-0 h-full w-1/4 bg-gradient-to-l from-[#6D33D0]/10 to-transparent" />
      </div>

      {/* SVG wave */}
      <svg
        className="pointer-events-none absolute top-0 left-0 w-full h-40 will-change-transform transform-gpu"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
      >
        <path
          fill="#6D33D0"
          fillOpacity="0.25"
          d="M0,160 C120,140 240,180 360,186.7 C480,193 600,167 720,144 C840,120 960,96 1080,106.7 C1200,117 1320,160 1440,170 L1440,0 L0,0 Z"
        >
          <animate
            attributeName="d"
            dur="10s"
            repeatCount="indefinite"
            values="
              M0,160 C120,140 240,180 360,186.7 C480,193 600,167 720,144 C840,120 960,96 1080,106.7 C1200,117 1320,160 1440,170 L1440,0 L0,0 Z;
              M0,170 C120,160 240,140 360,150 C480,160 600,190 720,180 C840,170 960,140 1080,130 C1200,120 1320,140 1440,150 L1440,0 L0,0 Z;
              M0,160 C120,140 240,180 360,186.7 C480,193 600,167 720,144 C840,120 960,96 1080,106.7 C1200,117 1320,160 1440,170 L1440,0 L0,0 Z
            "
          />
        </path>
      </svg>


      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-32 pb-14 flex flex-col items-center text-center gap-6">
        
<h2
  className="
    text-[11px]
    sm:text-xs
    md:text-sm
    lg:text-base
    text-[#6D33D0]
    text-center
    leading-relaxed
    tracking-tight
    md:tracking-wider
    transition-colors duration-300
    md:hover:text-[#E24AA8]
  "
  style={{ fontFamily: "'Press Start 2P', monospace" }}
>
  Let’s build something
  <br className="md:hidden" />
  meaningful
</h2>

    <p className="max-w-md text-center">
  <span className="block text-lg font-light tracking-[0.2em] text-white/80 uppercase">
    Design · Motion · Identity
  </span>
  <span className="block mt-2 text-sm text-white/50 font-serif italic">
    Crafted with precision
  </span>
</p>


       {!isLoaded ? (
  /* -------- SIMPLE BUTTON (while loading) -------- */
  <button
    className="px-8 py-3 rounded-full bg-[#6D33D0]/70 text-white font-medium cursor-not-allowed"
    disabled
  >
    Get in touch
  </button>
) : (
  /* -------- CREATIVE BUTTON (after loading) -------- */
  <button
    onClick={openContact}
    className="creative-btn"
  >
    <div className="left"></div>
    Get in touch
    <div className="right"></div>
  </button>
)}



        <div className="w-24 h-[2px] bg-[#6D33D0]/60 mt-4 animate-pulse" />

        <p className="text-xs text-white/40">
          © {new Date().getFullYear()} • Designed by jr.sahoo
        </p>
      </div>
    </footer>
  );
}
