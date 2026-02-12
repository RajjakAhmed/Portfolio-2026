"use client";

import Reveal from "@/components/Reveal";
import WordReveal from "@/components/wordreveal";
import { motion } from "framer-motion";

/* Expanded Industry Tech Stack */
const techStack = [
  "Node.js",
  "TypeScript",
  "Express.js",
  "PostgreSQL",
  "Prisma ORM",
  "JWT Authentication",
  "AES Encryption",
  "VirusTotal API",
  "REST APIs",
  "Docker",
  "Linux",
  "Cloud Deployment",
  "Next.js",
  "Tailwind CSS",
  "Framer Motion",
  "Git + GitHub",
];

export default function About() {
  return (
    <section
      id="about"
      className="py-32 md:py-44 px-6 flex justify-center"
    >
      <div className="max-w-6xl w-full space-y-16 md:space-y-20">
        {/* Heading */}
        <WordReveal
          text="About Me"
          className="text-4xl md:text-7xl font-bold tracking-tight leading-[1.1]"
        />

        {/* Description */}
        <Reveal delay={0.2}>
          <p className="text-lg md:text-2xl text-white/60 leading-relaxed max-w-3xl">
            I'm Rajjak Ahmed — a full stack developer focused on building{" "}
            <span className="text-white/80">
              secure, scalable backend systems
            </span>{" "}
            and cinematic digital products.
          </p>
        </Reveal>

        {/* Highlight Cards */}
        <Reveal delay={0.35}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 pt-2">
            <AboutCard
              title="Backend First"
              desc="Node.js • Express • PostgreSQL • Prisma"
            />

            <AboutCard
              title="Security Driven"
              desc="JWT Auth • Encryption • Virus Scanning"
            />

            <AboutCard
              title="Full Stack Builder"
              desc="Next.js • Tailwind • Motion UI"
            />
          </div>
        </Reveal>

        {/* ============================= */}
        {/* Double Tech Marquee Section */}
        {/* ============================= */}
        <Reveal delay={0.55}>
          <div className="space-y-6 md:space-y-8 pt-8 md:pt-14">
            <p className="text-xs md:text-sm uppercase tracking-[0.35em] text-white/40">
              Tech Stack
            </p>

            {/* Marquee Wrapper */}
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl py-8 md:py-10 space-y-6 md:space-y-8">
              {/* Fade Edges */}
              <div className="absolute left-0 top-0 h-full w-16 md:w-28 bg-gradient-to-r from-black via-black/60 to-transparent z-20" />
              <div className="absolute right-0 top-0 h-full w-16 md:w-28 bg-gradient-to-l from-black via-black/60 to-transparent z-20" />

              {/* ROW 1 (Left Direction) */}
              <motion.div
                animate={{ x: ["0%", "-50%"] }}
                transition={{
                  repeat: Infinity,
                  duration: 42, // slower for mobile luxury
                  ease: "linear",
                }}
                className="flex gap-4 md:gap-6 whitespace-nowrap"
              >
                {[...techStack, ...techStack].map((tech, i) => (
                  <TechPill key={i} text={tech} />
                ))}
              </motion.div>

              {/* ROW 2 (Opposite Direction) */}
              <motion.div
                animate={{ x: ["-50%", "0%"] }}
                transition={{
                  repeat: Infinity,
                  duration: 52, // deeper slower layer
                  ease: "linear",
                }}
                className="flex gap-4 md:gap-6 whitespace-nowrap"
              >
                {[...techStack, ...techStack].map((tech, i) => (
                  <TechPill key={i} text={tech} />
                ))}
              </motion.div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ============================= */
/* Premium Card Component */
/* ============================= */
function AboutCard({
  title,
  desc,
}: {
  title: string;
  desc: string;
}) {
  return (
    <div
      className="rounded-3xl border border-white/10 bg-white/5
      backdrop-blur-xl p-6 md:p-8 hover:border-white/30
      transition duration-500"
    >
      <h3 className="text-lg md:text-xl font-semibold mb-2 md:mb-3">
        {title}
      </h3>

      <p className="text-white/50 text-sm leading-relaxed">
        {desc}
      </p>
    </div>
  );
}

/* ============================= */
/* Tech Pill Component */
/* ============================= */
function TechPill({ text }: { text: string }) {
  return (
    <span
      className="px-5 md:px-7 py-2 rounded-full border border-white/15
      bg-white/5 text-xs md:text-sm text-white/70
      hover:text-white hover:border-white/30
      transition duration-500"
    >
      {text}
    </span>
  );
}
