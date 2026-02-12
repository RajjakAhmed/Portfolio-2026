"use client";

import { motion, useMotionValue, useMotionTemplate } from "framer-motion";

export default function CodeBackground() {
  // Mouse position tracking
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const { left, top } = e.currentTarget.getBoundingClientRect();

    mouseX.set(e.clientX - left);
    mouseY.set(e.clientY - top);
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      className="absolute inset-0 overflow-hidden z-0 pointer-events-none"
    >
      {/* =============================== */}
      {/* LEFT SIDE: Developer Code */}
      {/* =============================== */}
      <motion.div
        initial={{ y: "0%" }}
        animate={{ y: "-100%" }}
        transition={{
          repeat: Infinity,
          duration: 28,
          ease: "linear",
        }}
        className="absolute top-0 left-10 w-[55%]
        opacity-[0.55] text-green-400 text-sm md:text-base
        leading-7 font-mono whitespace-pre"
      >
        {codeBlock}
      </motion.div>

      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: "0%" }}
        transition={{
          repeat: Infinity,
          duration: 28,
          ease: "linear",
        }}
        className="absolute top-0 left-10 w-[55%]
        opacity-[0.15] text-green-400 text-sm md:text-base
        leading-7 font-mono whitespace-pre"
      >
        {codeBlock}
      </motion.div>

      {/* =============================== */}
      {/* RIGHT SIDE: Binary Stream */}
      {/* =============================== */}
      <motion.div
        initial={{ y: "0%" }}
        animate={{ y: "-100%" }}
        transition={{
          repeat: Infinity,
          duration: 28,
          ease: "linear",
        }}
        className="absolute top-0 right-10 w-[35%]
        opacity-[0.4] text-green-300 text-xs md:text-sm
        leading-6 font-mono whitespace-pre text-right"
      >
        {binaryBlock}
      </motion.div>

      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: "0%" }}
        transition={{
          repeat: Infinity,
          duration: 28,
          ease: "linear",
        }}
        className="absolute top-0 right-10 w-[35%]
        opacity-[0.10] text-green-300 text-xs md:text-sm
        leading-6 font-mono whitespace-pre text-right"
      >
        {binaryBlock}
      </motion.div>

      {/* =============================== */}
      {/* CURSOR REACTIVE GLOW EFFECT */}
      {/* =============================== */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              400px circle at ${mouseX}px ${mouseY}px,
              rgba(34,197,94,0.18),
              transparent 70%
            )
          `,
        }}
      />

      {/* Cinematic Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-green-500/10 via-transparent to-black" />
    </div>
  );
}

/* ============================= */
/* Code Block */
const codeLines = [
  "INFO   api-gateway     request_id=9f3c latency=42ms status=200",
  "INFO   secure-vault    encryption=AES-256-GCM enabled=true",
  "WARN   antivirus       scan_pending provider=VirusTotal",
  "INFO   storage         encrypted_at_rest=true region=ap-south-1",
  "AUTH   jwt             verified user_id=8d21f",
  "TRACE  prisma          query=INSERT duration=12ms",
  "INFO   upload-service  checksum=sha256 validated=true",
  "INFO   audit-log       event_persisted=true",
  "INFO   monitoring      prometheus scrape=ok",
  "SEC    policy          zero_trust enforced=true",
];

const codeBlock = Array(25).fill(codeLines).flat().join("\n");

/* ============================= */
/* Binary Block */
const binaryLines = [
  "010101001011010101010101010101010   REQ:1000",
  "001100110011001100110011001100110   REQ:1001",
  "110011001100110011001100110011001   REQ:1002",
  "000111000111000111000111000111000   REQ:1003",
  "101010101010101010101010101010101   REQ:1004",
  "011001100110011001100110011001100   REQ:1005",
];

const binaryBlock = Array(35).fill(binaryLines).flat().join("\n");
