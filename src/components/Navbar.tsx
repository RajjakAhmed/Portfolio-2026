"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [active, setActive] = useState("Home");
  const [scrollY, setScrollY] = useState(0);
  const [open, setOpen] = useState(false);

  /* Scroll Progress */
  useEffect(() => {
    const handleScroll = () => {
      const height =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

      setScrollY((window.scrollY / height) * 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* Close menu after click */
  const handleClick = (name: string) => {
    setActive(name);
    setOpen(false);
  };

  return (
    <header className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-full px-4">
      {/* Navbar */}
      <nav
        className="relative mx-auto flex items-center justify-between
        max-w-3xl px-6 py-3 rounded-full
        border border-white/15 bg-white/10 backdrop-blur-xl shadow-2xl"
      >
        {/* Brand */}
        <div className="px-4 py-2 rounded-full bg-white/10 border border-white/15">
          <span className="text-white font-semibold tracking-wide">
            Rajjak
          </span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex relative items-center gap-2">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onMouseEnter={() => setActive(link.name)}
              className="relative px-6 py-2 text-white/70 hover:text-white transition"
            >
              {active === link.name && (
                <motion.span
                  layoutId="glass-pill"
                  className="absolute inset-0 rounded-full bg-white/15 backdrop-blur-xl"
                  transition={{
                    type: "spring",
                    stiffness: 260,
                    damping: 20,
                  }}
                />
              )}

              <span className="relative z-10 font-medium">
                {link.name}
              </span>
            </a>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-3 rounded-full border border-white/15 bg-white/5 text-white/70 hover:text-white transition"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>

        {/* Scroll Progress */}
        <motion.div
          className="absolute bottom-0 left-0 h-[2px] bg-white/40 rounded-full"
          style={{ width: `${scrollY}%` }}
        />
      </nav>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
            className="md:hidden mt-4 mx-auto max-w-sm rounded-3xl
            border border-white/15 bg-white/10 backdrop-blur-xl shadow-2xl overflow-hidden"
          >
            <MobileTouchMenu
              links={navLinks}
              onSelect={handleClick}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/* ============================= */
/* iOS Style Mobile Touch Menu */
/* ============================= */

function MobileTouchMenu({
  links,
  onSelect,
}: {
  links: { name: string; href: string }[];
  onSelect: (name: string) => void;
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  /* Finger slide highlight */
  const handleTouchMove = (e: React.TouchEvent) => {
    const touchY = e.touches[0].clientY;
    const items = document.querySelectorAll(".mobile-item");

    items.forEach((item, index) => {
      const rect = item.getBoundingClientRect();
      if (touchY >= rect.top && touchY <= rect.bottom) {
        setActiveIndex(index);
      }
    });
  };

  /* Navigate smoothly on release */
  const handleTouchEnd = () => {
    if (activeIndex !== null) {
      const target = document.querySelector(
        links[activeIndex].href
      );

      target?.scrollIntoView({ behavior: "smooth" });

      onSelect(links[activeIndex].name);
    }
  };

  return (
    <div
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className="flex flex-col"
    >
      {links.map((link, i) => (
        <a
          key={link.name}
          href={link.href}
          onClick={() => onSelect(link.name)}
          className={`mobile-item px-7 py-5 text-lg font-medium transition
          ${
            activeIndex === i
              ? "bg-white/15 text-white"
              : "text-white/70"
          }`}
        >
          {link.name}
        </a>
      ))}
    </div>
  );
}
