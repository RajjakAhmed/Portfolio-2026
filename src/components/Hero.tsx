"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";

/* Rotating Hero Phrases */
const phrases = [
  "backend systems.",
  "cinematic UI/UX .",
  " ML models.",
];

export default function Hero() {
  const [index, setIndex] = useState(0);

  /* Rotate phrase every 2.8s */
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % phrases.length);
    }, 2800);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center px-6 overflow-hidden"
    >
      {/* Background Atmosphere */}
      <div className="absolute inset-0">
        {/* Glow Orb */}
        <div
          className="absolute top-1/2 left-1/2 h-[850px] w-[850px]
          -translate-x-1/2 -translate-y-1/2 rounded-full
          bg-white/10 blur-[220px]"
        />

        {/* Grain Texture */}
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "url('https://grainy-gradients.vercel.app/noise.svg')",
          }}
        />
      </div>

      {/* Main Content */}
      <div className="relative max-w-6xl mx-auto w-full">
        <div className="space-y-5">
          {/* Intro */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-sm uppercase tracking-[0.35em] text-white/45"
          >
            Portfolio 2026 
          </motion.p>

          {/* Hero Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 70 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1.3,
              ease: [0.25, 0.1, 0.25, 1],
            }}
            className="text-5xl sm:text-6xl md:text-8xl font-bold tracking-tight
            leading-[1.15] sm:leading-[1.05]"
          >
            Rajjak Ahmed <br />

            {/* Builds + Rotating Phrase */}
            builds{" "}
            <span
              className="
                relative text-white/50 font-semibold
                overflow-hidden align-bottom
                h-[1.35em] sm:h-[1.2em]
                block sm:inline-block
                mt-2 sm:mt-0
              "
            >
              <AnimatePresence mode="wait">
                <motion.span
                  key={index}
                  initial={{
                    opacity: 0,
                    y: "100%",
                    filter: "blur(10px)",
                  }}
                  animate={{
                    opacity: 1,
                    y: "0%",
                    filter: "blur(0px)",
                  }}
                  exit={{
                    opacity: 0,
                    y: "-100%",
                    filter: "blur(10px)",
                  }}
                  transition={{
                    duration: 0.65,
                    ease: "easeInOut",
                  }}
                  className="block"
                >
                  {phrases[index]}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 1 }}
            className="max-w-2xl text-lg md:text-2xl text-white/60 leading-relaxed"
          >
            I’m an aspiring software developer focused on scalable full stack
            applications, security-first engineering, and building products that
            feel modern and cinematic.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 1 }}
            className="flex flex-col sm:flex-row gap-5 pt-4"
          >
            {/* Primary CTA */}
            <a
              href="#projects"
              className="group inline-flex items-center justify-center gap-2 px-11 py-5 rounded-full 
              bg-white text-black font-medium text-lg shadow-2xl
              hover:scale-[1.04] transition duration-500"
            >
              View Projects
              <ArrowUpRight className="opacity-70 group-hover:translate-x-1 group-hover:-translate-y-1 transition duration-300" />
            </a>

            {/* Secondary CTA */}
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-11 py-5 rounded-full 
              border border-white/20 bg-white/5 backdrop-blur-xl
              text-white/75 text-lg font-medium
              hover:border-white/50 hover:text-white transition duration-500"
            >
              Contact Me
            </a>
          </motion.div>

          {/* Scroll Hint */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4, duration: 1 }}
            className="pt-16 text-sm text-white/35 tracking-wide"
          >
            Scroll to explore ↓
          </motion.div>
        </div>
      </div>
    </section>
  );
}
