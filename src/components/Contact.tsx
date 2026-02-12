"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative py-52 px-6 flex justify-center overflow-hidden"
    >
      {/* Cinematic Background Glow */}
      <div className="absolute inset-0">
        <div
          className="absolute top-1/2 left-1/2 h-[650px] w-[650px]
          -translate-x-1/2 -translate-y-1/2 rounded-full
          bg-white/10 blur-[200px]"
        />

        {/* Grain */}
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "url('https://grainy-gradients.vercel.app/noise.svg')",
          }}
        />
      </div>

      <div className="relative z-10 max-w-5xl w-full text-center space-y-16">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          viewport={{ once: false, amount: 0.5 }}
          className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.05]"
        >
          Let’s build something <br />
          meaningful together.
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.25, duration: 1 }}
          viewport={{ once: false }}
          className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto leading-relaxed"
        >
          I’m Rajjak Ahmed — a full stack developer focused on{" "}
          <span className="text-white/80">
            secure backend systems
          </span>{" "}
          and cinematic digital products.
          <br />
          If you have an opportunity or collaboration in mind, let’s connect.
        </motion.p>

        {/* Main CTA */}
        <motion.a
          href="mailto:rajkhan78ahm@gmail.com"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          className="group inline-flex items-center gap-3 px-12 py-6 rounded-full 
          border border-white/20 bg-white/5 backdrop-blur-xl
          text-lg font-medium text-white
          hover:border-white/50 transition duration-500"
        >
          <Mail className="opacity-70 group-hover:opacity-100 transition" />
          Start a Conversation
          <ArrowUpRight className="opacity-60 group-hover:translate-x-1 group-hover:-translate-y-1 transition duration-300" />
        </motion.a>

        {/* Social Icons Only (Aziz Style) */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
          viewport={{ once: false }}
          className="flex justify-center gap-6 pt-6"
        >
          <SocialIcon
            href="https://github.com/rajjakahmed"
            icon={<Github size={20} />}
          />
          <SocialIcon
            href="https://linkedin.com/in/rajjakahmed"
            icon={<Linkedin size={20} />}
          />
        </motion.div>

        {/* Footer (No hydration issue) */}
        <p className="pt-24 text-sm text-white/25 tracking-wide">
          Crafted by Rajjak Ahmed © {new Date().getFullYear()}
        </p>
      </div>
    </section>
  );
}

/* Premium Social Icon */
function SocialIcon({
  href,
  icon,
}: {
  href: string;
  icon: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="p-4 rounded-full border border-white/10 bg-white/5
      text-white/50 hover:text-white hover:border-white/30
      transition duration-500"
    >
      {icon}
    </a>
  );
}
