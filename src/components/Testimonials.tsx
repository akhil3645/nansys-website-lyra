"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const testimonials = [
  {
    company: "Meridian Capital",
    role: "Director of Financial Analytics",
    name: "Sarah Chen",
    quote:
      "Precision replaced three separate systems we were using for financial modeling. The deterministic computation engine means we get identical results every time — our audit team trusts the outputs completely.",
    metric: "3x",
    metricLabel: "Systems Consolidated",
  },
  {
    company: "Atlas Manufacturing",
    role: "VP of Operations",
    name: "Marcus Webb",
    quote:
      "We automated 80% of our monthly reporting cycle. What used to take our team two weeks now generates in under a minute. The structured decision workflows have fundamentally changed how we allocate resources.",
    metric: "80%",
    metricLabel: "Reporting Automated",
  },
  {
    company: "Northwind Healthcare",
    role: "Chief Data Officer",
    name: "Dr. Elena Vasquez",
    quote:
      "HIPAA compliance was non-negotiable. Precision gave us enterprise-grade security with complete audit trails while still being fast enough for real-time clinical analytics across 12 hospital systems.",
    metric: "12",
    metricLabel: "Hospital Systems",
  },
  {
    company: "Quantum Logistics",
    role: "Head of Supply Chain",
    name: "Raj Patel",
    quote:
      "The integration layer connected our SAP, Salesforce, and custom warehouse systems in under a week. Data that was trapped in silos now flows through a single analytical pipeline.",
    metric: "<1wk",
    metricLabel: "Integration Time",
  },
  {
    company: "Pinnacle Insurance",
    role: "Actuarial Director",
    name: "James Thornton",
    quote:
      "Our actuarial models require absolute precision. Precision delivers deterministic outputs with full version control — we can reproduce any calculation from any point in time for regulatory review.",
    metric: "100%",
    metricLabel: "Reproducibility",
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goTo = (index: number) => {
    const clamped = Math.max(0, Math.min(index, testimonials.length - 1));
    setCurrentIndex(clamped);
  };

  const current = testimonials[currentIndex];

  return (
    <section className="relative bg-bg-alt border-b border-border">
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
              className="text-[36px] sm:text-[42px] font-bold leading-[1.1] tracking-[-0.02em] text-text-primary"
            >
              Trusted by Enterprise
              <br />
              Organizations
            </motion.h2>
          </div>

          {/* Navigation */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex items-center gap-3"
          >
            <button
              onClick={() => goTo(currentIndex - 1)}
              disabled={currentIndex === 0}
              className="w-12 h-12 border border-border flex items-center justify-center text-text-primary hover:border-accent hover:text-accent transition-colors duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
              aria-label="Previous testimonial"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M10 4L6 8l4 4" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>
            <span className="text-[13px] font-mono text-text-secondary min-w-[48px] text-center">
              {String(currentIndex + 1).padStart(2, "0")} / {String(testimonials.length).padStart(2, "0")}
            </span>
            <button
              onClick={() => goTo(currentIndex + 1)}
              disabled={currentIndex === testimonials.length - 1}
              className="w-12 h-12 border border-border flex items-center justify-center text-text-primary hover:border-accent hover:text-accent transition-colors duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
              aria-label="Next testimonial"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>
          </motion.div>
        </div>

        {/* Testimonial Card — full width, single at a time */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="border border-border bg-white"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12"
            >
              {/* Left: Metric highlight */}
              <div className="lg:col-span-3 border-b lg:border-b-0 lg:border-r border-border p-8 flex flex-col justify-center items-center lg:items-start">
                <span className="text-[56px] font-bold tracking-[-0.03em] text-accent leading-none">
                  {current.metric}
                </span>
                <span className="text-[13px] font-mono uppercase tracking-wider text-text-secondary mt-3">
                  {current.metricLabel}
                </span>
              </div>

              {/* Right: Quote + Attribution */}
              <div className="lg:col-span-9 p-8 lg:p-10">
                <div className="mb-8">
                  <div className="w-10 h-1 bg-accent mb-6" />
                  <p className="text-[18px] leading-[1.7] text-text-secondary">
                    &ldquo;{current.quote}&rdquo;
                  </p>
                </div>

                <div className="flex items-center justify-between pt-6 border-t border-border">
                  <div>
                    <p className="text-[15px] font-semibold text-text-primary">
                      {current.name}
                    </p>
                    <p className="text-[13px] text-text-secondary mt-0.5">
                      {current.role}
                    </p>
                  </div>
                  <span className="text-[13px] font-medium text-accent">
                    {current.company}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* Progress indicators */}
        <div className="flex items-center gap-1.5 mt-6">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`h-[3px] transition-all duration-300 ${
                i === currentIndex
                  ? "w-10 bg-accent"
                  : "w-4 bg-border hover:bg-text-secondary"
              }`}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
