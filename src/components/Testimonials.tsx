"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";

const testimonials = [
  {
    company: "Meridian Capital",
    role: "Director of Financial Analytics",
    name: "Sarah Chen",
    quote:
      "Precision replaced three separate systems we were using for financial modeling. The deterministic computation engine means we get identical results every time — our audit team trusts the outputs completely.",
  },
  {
    company: "Atlas Manufacturing",
    role: "VP of Operations",
    name: "Marcus Webb",
    quote:
      "We automated 80% of our monthly reporting cycle. What used to take our team two weeks now generates in under a minute. The structured decision workflows have fundamentally changed how we allocate resources.",
  },
  {
    company: "Northwind Healthcare",
    role: "Chief Data Officer",
    name: "Dr. Elena Vasquez",
    quote:
      "HIPAA compliance was non-negotiable. Precision gave us enterprise-grade security with complete audit trails while still being fast enough for real-time clinical analytics across 12 hospital systems.",
  },
  {
    company: "Quantum Logistics",
    role: "Head of Supply Chain",
    name: "Raj Patel",
    quote:
      "The integration layer connected our SAP, Salesforce, and custom warehouse systems in under a week. Data that was trapped in silos now flows through a single analytical pipeline.",
  },
  {
    company: "Pinnacle Insurance",
    role: "Actuarial Director",
    name: "James Thornton",
    quote:
      "Our actuarial models require absolute precision. Precision delivers deterministic outputs with full version control — we can reproduce any calculation from any point in time for regulatory review.",
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollToIndex = (index: number) => {
    const clamped = Math.max(0, Math.min(index, testimonials.length - 1));
    setCurrentIndex(clamped);
    if (scrollRef.current) {
      const card = scrollRef.current.children[clamped] as HTMLElement;
      if (card) {
        scrollRef.current.scrollTo({
          left: card.offsetLeft - 24,
          behavior: "smooth",
        });
      }
    }
  };

  return (
    <section className="relative bg-text-primary border-b border-border overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6 py-[120px]">
        {/* Header */}
        <div className="flex items-end justify-between mb-16">
          <div>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-2 mb-4"
            >
              <div className="w-8 h-[1px] bg-accent" />
              <span className="text-[12px] font-mono font-medium tracking-widest uppercase text-accent">
                Testimonials
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-[36px] sm:text-[42px] font-bold leading-[1.1] tracking-[-0.02em] text-white"
            >
              Trusted by Enterprise
              <br />
              Organizations
            </motion.h2>
          </div>

          {/* Navigation arrows */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex items-center gap-3"
          >
            <button
              onClick={() => scrollToIndex(currentIndex - 1)}
              disabled={currentIndex === 0}
              className="w-12 h-12 border border-[#333] flex items-center justify-center text-white hover:border-accent hover:text-accent transition-colors duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
              aria-label="Previous testimonial"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M10 4L6 8l4 4" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>
            <button
              onClick={() => scrollToIndex(currentIndex + 1)}
              disabled={currentIndex === testimonials.length - 1}
              className="w-12 h-12 border border-[#333] flex items-center justify-center text-white hover:border-accent hover:text-accent transition-colors duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
              aria-label="Next testimonial"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>
          </motion.div>
        </div>

        {/* Cards — horizontal scroll */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-hidden scroll-smooth"
        >
          {testimonials.map((t, i) => (
            <motion.div
              key={t.company}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="min-w-[360px] max-w-[400px] border border-[#2A2D35] p-8 flex flex-col justify-between shrink-0"
            >
              {/* Top: company + colored bar */}
              <div>
                <div className="w-10 h-1 bg-accent mb-6" />
                <p className="text-[15px] leading-[1.7] text-[#A0A4AD] mb-6">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>

              {/* Bottom: attribution */}
              <div className="pt-6 border-t border-[#2A2D35]">
                <p className="text-[15px] font-semibold text-white">
                  {t.name}
                </p>
                <p className="text-[13px] text-[#6B7080] mt-1">
                  {t.role}
                </p>
                <p className="text-[13px] font-medium text-accent mt-1">
                  {t.company}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Dot indicators */}
        <div className="flex items-center gap-2 mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => scrollToIndex(i)}
              className={`h-1 transition-all duration-300 ${
                i === currentIndex
                  ? "w-8 bg-accent"
                  : "w-3 bg-[#333]"
              }`}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
