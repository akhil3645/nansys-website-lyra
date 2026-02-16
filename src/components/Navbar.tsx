"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Infrastructure", href: "#infrastructure" },
  { label: "Engine", href: "#engine" },
  { label: "Integrations", href: "#integrations" },
  { label: "Analytics", href: "#analytics" },
  { label: "Enterprise", href: "#enterprise" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
          scrolled
            ? "bg-white border-b border-border"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2">
            <div className="w-7 h-7 bg-accent flex items-center justify-center">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <rect x="0" y="0" width="6" height="6" fill="white" />
                <rect x="8" y="0" width="6" height="6" fill="white" opacity="0.5" />
                <rect x="0" y="8" width="6" height="6" fill="white" opacity="0.5" />
                <rect x="8" y="8" width="6" height="6" fill="white" />
              </svg>
            </div>
            <span className="text-[15px] font-semibold tracking-tight text-text-primary">
              Precision
            </span>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[13px] font-medium text-text-secondary hover:text-text-primary transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="#cta"
              className="text-[13px] font-medium text-text-secondary hover:text-text-primary transition-colors duration-200"
            >
              Documentation
            </a>
            <a
              href="#cta"
              className="h-9 px-5 bg-text-primary text-white text-[13px] font-medium flex items-center justify-center hover:bg-accent transition-colors duration-200"
            >
              Request Access
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden w-9 h-9 flex items-center justify-center"
            aria-label="Toggle menu"
          >
            <div className="flex flex-col gap-[5px]">
              <span
                className={`block w-5 h-[1.5px] bg-text-primary transition-all duration-200 ${
                  mobileOpen ? "rotate-45 translate-y-[3.25px]" : ""
                }`}
              />
              <span
                className={`block w-5 h-[1.5px] bg-text-primary transition-all duration-200 ${
                  mobileOpen ? "-rotate-45 -translate-y-[3.25px]" : ""
                }`}
              />
            </div>
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-white pt-16"
          >
            <div className="px-6 py-8 flex flex-col gap-1 border-t border-border">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.3 }}
                  className="text-[18px] font-medium text-text-primary py-3 border-b border-border"
                >
                  {link.label}
                </motion.a>
              ))}
              <div className="mt-6">
                <a
                  href="#cta"
                  onClick={() => setMobileOpen(false)}
                  className="w-full h-12 bg-accent text-white text-[15px] font-semibold flex items-center justify-center"
                >
                  Request Access
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
