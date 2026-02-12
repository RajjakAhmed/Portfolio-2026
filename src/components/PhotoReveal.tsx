"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Download } from "lucide-react";
import Me from "@/assets/me.jpeg";

export default function PhotoReveal() {
  return (
    <section className="relative py-52 px-6 overflow-hidden">
      {/* =============================== */}
      {/* Soft Premium Background */}
      {/* =============================== */}
      <div className="absolute inset-0">
        {/* Glow Orb */}
        <div
          className="absolute top-1/4 left-1/2 h-[750px] w-[750px]
          -translate-x-1/2 -translate-y-1/2 rounded-full
          bg-green-500/10 blur-[220px]"
        />

        {/* Grain */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "url('https://grainy-gradients.vercel.app/noise.svg')",
          }}
        />
      </div>

      {/* =============================== */}
      {/* Layout */}
      {/* =============================== */}
      <motion.div
        initial={{ opacity: 0, y: 90 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2 }}
        viewport={{ once: true }}
        className="relative z-10 max-w-6xl mx-auto grid md:grid-cols-2 gap-20 items-center"
      >
        {/* =============================== */}
        {/* LEFT: Proper Profile Image */}
        {/* =============================== */}
        <motion.div
          whileHover={{ scale: 1.04 }}
          transition={{ duration: 0.6 }}
          className="relative flex justify-center"
        >
          {/* Outer Ring */}
          <div className="absolute h-[360px] w-[360px] md:h-[430px] md:w-[430px] rounded-full border border-white/15" />

          {/* Soft Glow */}
          <div className="absolute h-[360px] w-[360px] md:h-[430px] md:w-[430px] rounded-full bg-green-400/10 blur-[110px]" />

          {/* Profile Image Frame */}
          <div
            className="relative h-[320px] w-[320px] md:h-[390px] md:w-[390px]
            rounded-full overflow-hidden shadow-2xl border border-white/10"
          >
            <Image
              src={Me}
              alt="Rajjak Ahmed"
              fill
              priority
              className="object-cover object-center"
            />
          </div>
        </motion.div>

        {/* =============================== */}
        {/* RIGHT: Text */}
        {/* =============================== */}
        <div className="space-y-10 text-center md:text-left">
          {/* Label */}
          <p className="text-sm uppercase tracking-[0.35em] text-white/40">
            Profile
          </p>

          {/* Heading */}
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight">
            Rajjak Ahmed
          </h2>

          {/* Description */}
          <p className="text-lg md:text-xl text-white/60 leading-relaxed max-w-xl mx-auto md:mx-0">
            I’m an aspiring full stack developer focused on building secure,
            scalable backend systems, modern UI experiences, and impactful
            real-world products.
          </p>

          {/* Resume Button */}
          <motion.a
            href="/Rajjak_Ahmed_Resume.pdf"
            download
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center justify-center gap-3 px-10 py-5 rounded-full
            bg-white text-black font-medium text-lg shadow-xl
            hover:shadow-[0_0_40px_rgba(0,255,140,0.18)]
            transition"
          >
            <Download size={20} />
            Download Resume
          </motion.a>

          {/* Signature */}
          <p className="text-sm text-white/40 tracking-wide">
            Full Stack • Security • Clean Engineering
          </p>
        </div>
      </motion.div>
    </section>
  );
}
