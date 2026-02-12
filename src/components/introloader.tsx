"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function IntroLoader() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShow(false);
    }, 1800); // cinematic but short

    return () => clearTimeout(timer);
  }, []);

  if (!show) return null;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 1.2 }}
      className="fixed inset-0 z-[999] flex items-center justify-center bg-black overflow-hidden"
    >
      {/* Glow Orb */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0.4 }}
        animate={{ scale: 1.2, opacity: 0.8 }}
        transition={{
          repeat: Infinity,
          repeatType: "mirror",
          duration: 2,
          ease: "easeInOut",
        }}
        className="absolute h-[500px] w-[500px] rounded-full bg-white/10 blur-[140px]"
      />

      {/* Noise Overlay */}
      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "url('https://grainy-gradients.vercel.app/noise.svg')",
        }}
      />

      {/* Name Reveal */}
      <motion.h1
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative text-5xl md:text-7xl font-bold tracking-tight text-white"
      >
        Rajjak Ahmed
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 1 }}
        className="absolute bottom-20 text-white/40 text-sm tracking-[0.3em] uppercase"
      >
        Secure Backend Systems • Cinematic Web
      </motion.p>
    </motion.div>
  );
}
