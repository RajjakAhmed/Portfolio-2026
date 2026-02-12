"use client";

import { motion, useMotionValue, useMotionTemplate } from "framer-motion";
import Image from "next/image";
import { Download } from "lucide-react";
import { useState } from "react";
import Me from "@/assets/me.png";

export default function PhotoReveal() {
  /* Cursor Parallax Motion */
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const [hovered, setHovered] = useState(false);

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();

    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  }

  return (
    <section className="relative py-56 px-6 overflow-hidden">
      {/* =============================== */}
      {/* Background Atmosphere */}
      {/* =============================== */}
      <div className="absolute inset-0">
        {/* Deep Green Orb */}
        <div
          className="absolute top-1/2 left-1/2 h-[1000px] w-[1000px]
          -translate-x-1/2 -translate-y-1/2 rounded-full
          bg-green-500/10 blur-[280px]"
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

      {/* =============================== */}
      {/* Split Layout */}
      {/* =============================== */}
      <motion.div
        initial={{ opacity: 0, y: 120 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{
          duration: 1.4,
          ease: [0.25, 0.1, 0.25, 1],
        }}
        viewport={{ once: false, amount: 0.4 }}
        className="relative z-10 max-w-6xl mx-auto grid md:grid-cols-2 gap-20 items-center"
      >
        {/* =============================== */}
        {/* LEFT: Cinematic Parallax Portrait */}
        {/* =============================== */}
        <motion.div
          onMouseMove={handleMove}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          className="relative flex justify-center items-center"
        >
          {/* Cursor Reactive Glow Lens */}
          <motion.div
            className="absolute inset-0 rounded-full"
            style={{
              background: useMotionTemplate`
                radial-gradient(
                  320px circle at ${mouseX}px ${mouseY}px,
                  rgba(0,255,140,0.22),
                  transparent 72%
                )
              `,
            }}
          />

          {/* Soft Halo Behind Portrait */}
          <div
            className="absolute top-1/2 left-1/2 h-[520px] w-[520px]
            -translate-x-1/2 -translate-y-1/2 rounded-full
            bg-green-400/20 blur-[160px]"
          />

          {/* Ground Shadow Anchor */}
          <div className="absolute bottom-8 h-20 w-72 bg-black/50 blur-3xl rounded-full" />

          {/* True Parallax Movement */}
          <motion.div
            animate={
              hovered
                ? {
                    x: mouseX.get() / 35 - 8,
                    y: mouseY.get() / 35 - 8,
                  }
                : { x: 0, y: 0 }
            }
            transition={{
              type: "spring",
              stiffness: 90,
              damping: 18,
            }}
            className="relative"
          >
            <Image
              src={Me}
              alt="Rajjak portrait"
              priority
              className="w-[380px] md:w-[470px]
              opacity-95
              drop-shadow-[0_0_90px_rgba(0,255,140,0.25)]"
            />
          </motion.div>

          {/* Glass Ring Hover */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.4 }}
            className="absolute top-1/2 left-1/2 h-[520px] w-[520px]
            -translate-x-1/2 -translate-y-1/2 rounded-full
            border border-white/15"
          />
        </motion.div>

        {/* =============================== */}
        {/* RIGHT: Text Content */}
        {/* =============================== */}
        <div className="space-y-10 md:-translate-y-6">
          {/* Label */}
          <p className="text-sm uppercase tracking-[0.35em] text-white/40">
            Behind the work
          </p>

          {/* Statement */}
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight">
            I build secure systems <br />
            with cinematic precision.
          </h2>

          {/* Description */}
          <p className="text-lg md:text-xl text-white/60 leading-relaxed max-w-xl">
            I’m Rajjak Ahmed — an aspiring full stack developer focused on
            backend engineering, encryption-first architectures, and building
            products that feel modern, minimal, and powerful.
          </p>

          {/* Resume Button */}
          <motion.a
            href="/Rajjak_Ahmed_Resume.pdf"
            download
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-3 px-11 py-5 rounded-full
            bg-white text-black font-medium text-lg shadow-2xl
            hover:shadow-[0_0_50px_rgba(0,255,140,0.25)]
            transition"
          >
            <Download size={20} />
            Download Resume
          </motion.a>

          {/* Signature */}
          <p className="text-sm text-white/40 tracking-wide">
            Secure Backend • Full Stack • Cinematic UI
          </p>
        </div>
      </motion.div>
    </section>
  );
}
