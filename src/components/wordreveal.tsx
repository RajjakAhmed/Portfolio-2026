"use client";

import { motion } from "framer-motion";

export default function WordReveal({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const words = text.split(" ");

  return (
    <motion.h2
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.6 }}
      className={className}
    >
      {words.map((word, i) => (
        <motion.span
          key={i}
          variants={{
            hidden: { opacity: 0, y: 25 },
            visible: {
              opacity: 1,
              y: 0,
              transition: {
                delay: i * 0.12, // word-by-word delay
                duration: 0.6,
                ease: [0.25, 0.1, 0.25, 1],
              },
            },
          }}
          className="inline-block mr-3"
        >
          {word}
        </motion.span>
      ))}
    </motion.h2>
  );
}
