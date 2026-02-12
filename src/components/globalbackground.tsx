"use client";

import CodeBackground from "@/components/codebackground";

export default function GlobalBackground() {
  return (
    <div className="fixed inset-0 -z-10">
      {/* Animated Code + Binary */}
      <CodeBackground />

      {/* Dark Overlay for readability */}
      <div className="absolute inset-0 bg-black/70" />

      {/* Extra Cinematic Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-green-500/10 via-black to-black" />
    </div>
  );
}
