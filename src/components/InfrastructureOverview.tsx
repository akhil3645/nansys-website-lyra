"use client";

import { motion } from "framer-motion";
import CircuitBackground from "./svg/CircuitBackground";

const layers = [
  {
    label: "Data Ingestion Layer",
    tag: "LAYER 01",
    description:
      "Connects to 200+ enterprise data sources. Normalizes, validates, and routes incoming data streams through structured pipelines.",
    specs: ["REST / GraphQL / SFTP", "Real-time & batch", "Schema validation"],
  },
  {
    label: "Computation Engine",
    tag: "LAYER 02",
    description:
      "Executes complex multi-variable calculations with deterministic outputs. Parallel processing across distributed nodes.",
    specs: ["Deterministic output", "Parallel execution", "Audit trail"],
  },
  {
    label: "Decision Framework",
    tag: "LAYER 03",
    description:
      "Structures analytical workflows into reproducible decision paths. Conditional logic, threshold triggers, and approval chains.",
    specs: ["Workflow DAGs", "Threshold triggers", "Approval routing"],
  },
  {
    label: "Reporting & Output",
    tag: "LAYER 04",
    description:
      "Generates structured reports, dashboards, and data exports. Automated scheduling and distribution.",
    specs: ["PDF / CSV / API", "Scheduled delivery", "Template engine"],
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay: i * 0.1,
      ease: [0.25, 0.1, 0.25, 1] as const,
    },
  }),
};

export default function InfrastructureOverview() {
  return (
    <section id="infrastructure" className="relative border-b border-border">
      <CircuitBackground />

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
              System Architecture
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-[36px] sm:text-[42px] font-bold leading-[1.1] tracking-[-0.02em] text-text-primary"
          >
            Four-Layer
            <br />
            Processing Architecture
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-5 text-[17px] leading-[1.65] text-text-secondary"
          >
            Each layer operates independently with defined interfaces.
            Data flows through a deterministic pipeline from ingestion
            to structured output.
          </motion.p>
        </div>

        {/* Layers */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border border-border bg-white relative z-10">
          {layers.map((layer, i) => (
            <motion.div
              key={layer.tag}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className={`p-8 ${
                i < 2 ? "border-b border-border" : ""
              } ${i % 2 === 0 ? "md:border-r border-border" : ""}`}
            >
              <div className="flex items-center justify-between mb-5">
                <span className="text-[11px] font-mono font-medium tracking-widest uppercase text-accent">
                  {layer.tag}
                </span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M4 8h8M8 4v8"
                    stroke="#E5E7EB"
                    strokeWidth="1"
                  />
                </svg>
              </div>

              <h3 className="text-[22px] font-semibold tracking-[-0.01em] text-text-primary mb-3">
                {layer.label}
              </h3>

              <p className="text-[14px] leading-[1.65] text-text-secondary mb-5">
                {layer.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {layer.specs.map((spec) => (
                  <span
                    key={spec}
                    className="text-[11px] font-mono px-2.5 py-1 border border-border text-text-secondary"
                  >
                    {spec}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Architecture Diagram */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-16 border border-border p-8 bg-white relative z-10"
        >
          <div className="flex items-center gap-2 mb-6">
            <span className="text-[11px] font-mono font-medium tracking-widest uppercase text-text-secondary">
              Data Flow Topology
            </span>
          </div>

          <svg
            viewBox="0 0 1000 120"
            className="w-full h-auto"
            preserveAspectRatio="xMidYMid meet"
          >
            {/* Flow boxes */}
            {[
              { x: 0, label: "Sources", sub: "200+" },
              { x: 220, label: "Ingestion", sub: "Layer 01" },
              { x: 440, label: "Compute", sub: "Layer 02" },
              { x: 660, label: "Decision", sub: "Layer 03" },
              { x: 880, label: "Output", sub: "Layer 04" },
            ].map((box, i) => (
              <g key={box.label}>
                <rect
                  x={box.x}
                  y="20"
                  width="100"
                  height="80"
                  fill="none"
                  stroke="#E5E7EB"
                  strokeWidth="1"
                />
                <text
                  x={box.x + 50}
                  y="55"
                  textAnchor="middle"
                  className="text-[13px] font-semibold"
                  fill="#0F1115"
                >
                  {box.label}
                </text>
                <text
                  x={box.x + 50}
                  y="75"
                  textAnchor="middle"
                  className="text-[10px] font-mono"
                  fill="#5B616E"
                >
                  {box.sub}
                </text>
                {i < 4 && (
                  <line
                    x1={box.x + 100}
                    y1="60"
                    x2={box.x + 220}
                    y2="60"
                    stroke="#E5E7EB"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                  />
                )}
                {i < 4 && (
                  <polygon
                    points={`${box.x + 215},55 ${box.x + 220},60 ${box.x + 215},65`}
                    fill="#FE5038"
                  />
                )}
              </g>
            ))}
          </svg>
        </motion.div>
      </div>
    </section>
  );
}
