"use client";

import { motion } from "framer-motion";
import AbstractOrbit from "./svg/AbstractOrbit";

const steps = [
  {
    phase: "Input",
    label: "Data Acquisition",
    items: [
      "Structured API endpoints",
      "Database connectors",
      "File system watchers",
      "Real-time event streams",
    ],
  },
  {
    phase: "Processing",
    label: "Computation Core",
    items: [
      "Multi-variable calculations",
      "Statistical analysis engines",
      "Conditional logic trees",
      "Parallel thread execution",
    ],
  },
  {
    phase: "Output",
    label: "Structured Results",
    items: [
      "Deterministic outputs",
      "Versioned result sets",
      "Audit trail records",
      "Downstream API delivery",
    ],
  },
];

const benchmarks = [
  { metric: "Calculations / Second", value: "1.2M" },
  { metric: "Average Latency", value: "< 400ms" },
  { metric: "Concurrent Pipelines", value: "10,000+" },
  { metric: "Result Accuracy", value: "99.97%" },
];

export default function CalculationEngine() {
  return (
    <section id="engine" className="relative bg-bg-alt border-b border-border overflow-hidden">
      {/* Abstract background animation */}
      <div className="absolute right-[-100px] top-1/2 -translate-y-1/2 w-[500px] h-[500px] pointer-events-none opacity-90">
        <AbstractOrbit />
      </div>

      <div className="relative max-w-[1200px] mx-auto px-6 py-[120px]">
        {/* Section Header */}
        <div className="max-w-[600px] mb-20">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 mb-4"
          >
            <div className="w-8 h-[1px] bg-accent" />
            <span className="text-[12px] font-mono font-medium tracking-widest uppercase text-accent">
              Computation Engine
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-[36px] sm:text-[42px] font-bold leading-[1.1] tracking-[-0.02em] text-text-primary"
          >
            Deterministic Computation
            <br />
            at Enterprise Scale
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-5 text-[17px] leading-[1.65] text-text-secondary"
          >
            Every calculation produces identical results given identical inputs.
            Full auditability. Zero ambiguity.
          </motion.p>
        </div>

        {/* Flow Diagram: Input → Processing → Output */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-border bg-white relative z-10">
          {steps.map((step, i) => (
            <motion.div
              key={step.phase}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className={`p-8 relative ${
                i < 2 ? "md:border-r border-border" : ""
              } ${i > 0 ? "border-t md:border-t-0 border-border" : ""}`}
            >
              {/* Phase indicator */}
              <div className="flex items-center gap-3 mb-6">
                <span className="w-8 h-8 border border-accent text-accent text-[12px] font-mono font-medium flex items-center justify-center">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-[12px] font-mono tracking-widest uppercase text-accent">
                  {step.phase}
                </span>
              </div>

              <h3 className="text-[20px] font-semibold tracking-tight text-text-primary mb-4">
                {step.label}
              </h3>

              <ul className="space-y-2.5">
                {step.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <div className="w-1 h-1 bg-accent mt-2 shrink-0" />
                    <span className="text-[15px] leading-[1.5] text-text-secondary">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Arrow between columns */}
              {i < 2 && (
                <div className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 z-10 w-6 h-6 bg-bg-alt items-center justify-center">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path
                      d="M2 6h8M7 3l3 3-3 3"
                      stroke="#FE5038"
                      strokeWidth="1.5"
                    />
                  </svg>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Benchmarks */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 border border-border bg-white relative z-10"
        >
          {benchmarks.map((b, i) => (
            <div
              key={b.metric}
              className={`p-6 ${
                i < 3 ? "border-r border-border" : ""
              }`}
            >
              <p className="text-[12px] font-mono uppercase tracking-wider text-text-secondary mb-2">
                {b.metric}
              </p>
              <p className="text-[28px] font-bold tracking-tight text-text-primary">
                {b.value}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
