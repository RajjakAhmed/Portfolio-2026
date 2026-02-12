"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import WordReveal from "@/components/wordreveal";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "SecureVault",
    desc: "Secure file-sharing backend with encryption, VirusTotal scanning, JWT auth, and QR-based downloads.",
    tech: "Node.js • TypeScript • PostgreSQL • Prisma",
    live: "https://securevaultfrontend-fh6e.vercel.app/",
    image: "/projects/securevault.png",
  },
  {
    title: "Space AI Satellite Classifier",
    desc: "AI-powered full-stack app to classify satellite imagery using deep learning models.",
    tech: "React • Python • ML • Full Stack",
    live: "https://satteliteintelligence-omega.vercel.app/",
    image: "/projects/sattelite.png", // must exist in public/projects/
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-44 px-6 flex justify-center">
      <div className="max-w-6xl w-full space-y-20">
        {/* Premium Heading */}
        <WordReveal
          text="Featured Works"
          className="text-5xl md:text-7xl font-bold tracking-tight"
        />

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-10">
          {projects.map((project, i) => (
            <ProjectCard key={i} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================= */
/* Premium Project Card Component */
/* ============================= */

function ProjectCard({ project }: { project: any }) {
  return (
    <a href={project.live} target="_blank" rel="noopener noreferrer">
      <motion.div
        whileHover="hover"
        initial="rest"
        animate="rest"
        className="group relative rounded-3xl border border-white/10 
        bg-white/5 backdrop-blur-xl overflow-hidden shadow-xl
        hover:border-white/30 transition duration-500"
      >
        {/* Project Image Preview */}
        <motion.div
          variants={{
            rest: { scale: 1, opacity: 0.55 },
            hover: { scale: 1.1, opacity: 1 },
          }}
          transition={{ duration: 0.9 }}
          className="absolute inset-0"
        >
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover"
            priority
          />
        </motion.div>

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/70 group-hover:bg-black/40 transition duration-700" />

        {/* Content */}
        <div className="relative z-10 p-10 flex flex-col justify-end h-[420px]">
          {/* Title */}
          <h3 className="text-3xl font-semibold mb-3">
            {project.title}
          </h3>

          {/* Description */}
          <p className="text-white/70 leading-relaxed mb-5">
            {project.desc}
          </p>

          {/* Tech */}
          <p className="text-sm text-white/50 mb-8">
            {project.tech}
          </p>

          {/* Live CTA on Hover */}
          <motion.div
            variants={{
              rest: { opacity: 0, y: 15 },
              hover: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 text-white font-medium text-lg"
          >
            Live Demo <ArrowUpRight size={20} />
          </motion.div>
        </div>

        {/* Glow Effect */}
        <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition duration-700">
          <div className="absolute inset-0 bg-white/5 blur-2xl" />
        </div>
      </motion.div>
    </a>
  );
}
