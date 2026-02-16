"use client";

import { motion } from "framer-motion";
import GridBackground from "./svg/GridBackground";

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      delay: 0.15 + i * 0.12,
      ease: [0.25, 0.1, 0.25, 1] as const,
    },
  }),
};

const metrics = [
  { label: "Processing Accuracy", value: "99.97%", trend: "+0.03%" },
  { label: "Avg. Computation Time", value: "0.4s", trend: "-12ms" },
  { label: "Data Sources Active", value: "2,847", trend: "+142" },
  { label: "Reports Generated", value: "18.4K", trend: "+1.2K" },
];

const tableRows = [
  { entity: "Revenue Model Q4", status: "Computed", delta: "+3.2%", time: "0.3s" },
  { entity: "Cost Structure FY26", status: "Computed", delta: "-1.8%", time: "0.4s" },
  { entity: "Margin Analysis", status: "Processing", delta: "—", time: "—" },
  { entity: "Cash Flow Forecast", status: "Queued", delta: "—", time: "—" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center border-b border-border overflow-hidden">
      <GridBackground />

      <div className="relative max-w-[1200px] mx-auto px-6 pt-28 pb-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Left: Content */}
          <div className="lg:col-span-6">
            <motion.div
              custom={0}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="flex items-center gap-2 mb-8"
            >
              <div className="w-2 h-2 bg-accent" />
              <span className="text-[13px] font-medium tracking-wide uppercase text-text-secondary">
                Precision Intelligence Platform
              </span>
            </motion.div>

            <motion.h1
              custom={1}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="text-[48px] sm:text-[56px] lg:text-[62px] font-bold leading-[1.04] tracking-[-0.03em] text-text-primary"
            >
              Automated Analytical
              <br />
              Infrastructure
              <br />
              <span className="text-text-secondary">for Modern Business</span>
            </motion.h1>

            <motion.p
              custom={2}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="mt-7 text-[18px] leading-[1.65] text-text-secondary max-w-[480px]"
            >
              Unify data integrations, automate calculations, and generate
              precision-driven reports across your organization.
            </motion.p>

            <motion.div
              custom={3}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="mt-10 flex items-center gap-4"
            >
              <a
                href="#cta"
                className="h-12 px-8 bg-accent text-white text-[15px] font-semibold flex items-center justify-center hover:bg-[#e5472f] transition-colors duration-200"
              >
                Request Access
              </a>
              <a
                href="#infrastructure"
                className="h-12 px-8 border border-border text-text-primary text-[15px] font-medium flex items-center justify-center hover:border-text-primary transition-colors duration-200"
              >
                View Architecture
              </a>
            </motion.div>

            <motion.div
              custom={4}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="mt-14 flex items-center gap-6 text-[13px] text-text-secondary"
            >
              <span className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-green-500" />
                All systems operational
              </span>
              <span>SOC 2 Type II</span>
              <span>99.99% SLA</span>
            </motion.div>
          </div>

          {/* Right: Mock Interface */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
            className="lg:col-span-6"
          >
            <div className="border border-border bg-white">
              {/* Interface Header */}
              <div className="h-10 border-b border-border flex items-center px-4 gap-3">
                <div className="w-2 h-2 bg-accent" />
                <span className="text-[11px] font-mono font-medium text-text-secondary tracking-wide uppercase">
                  Analytical Dashboard — Live
                </span>
              </div>

              {/* Metrics Row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 border-b border-border">
                {metrics.map((m, i) => (
                  <div
                    key={m.label}
                    className={`p-4 ${
                      i < 3 ? "border-r border-border" : ""
                    }`}
                  >
                    <p className="text-[10px] font-mono uppercase text-text-secondary tracking-wider">
                      {m.label}
                    </p>
                    <p className="mt-1.5 text-[22px] font-bold tracking-tight text-text-primary">
                      {m.value}
                    </p>
                    <p className="mt-1 text-[11px] font-mono text-accent">
                      {m.trend}
                    </p>
                  </div>
                ))}
              </div>

              {/* Mini Chart Area */}
              <div className="p-4 border-b border-border">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-mono uppercase text-text-secondary tracking-wider">
                    Computation Throughput — 24H
                  </span>
                  <span className="text-[10px] font-mono text-accent">
                    LIVE
                  </span>
                </div>
                <svg
                  viewBox="0 0 600 80"
                  className="w-full h-16"
                  preserveAspectRatio="none"
                >
                  {/* Bar chart */}
                  {Array.from({ length: 24 }).map((_, i) => {
                    const h = 20 + Math.sin(i * 0.8) * 15 + Math.random() * 20;
                    return (
                      <rect
                        key={i}
                        x={i * 25 + 2}
                        y={80 - h}
                        width="20"
                        height={h}
                        fill={i === 23 ? "#FE5038" : "#E5E7EB"}
                      />
                    );
                  })}
                </svg>
              </div>

              {/* Table */}
              <div>
                <div className="grid grid-cols-4 px-4 py-2 border-b border-border">
                  {["Entity", "Status", "Delta", "Time"].map((h) => (
                    <span
                      key={h}
                      className="text-[10px] font-mono uppercase text-text-secondary tracking-wider"
                    >
                      {h}
                    </span>
                  ))}
                </div>
                {tableRows.map((row, i) => (
                  <div
                    key={row.entity}
                    className={`grid grid-cols-4 px-4 py-2.5 ${
                      i < tableRows.length - 1
                        ? "border-b border-border"
                        : ""
                    }`}
                  >
                    <span className="text-[12px] font-medium text-text-primary">
                      {row.entity}
                    </span>
                    <span
                      className={`text-[12px] font-mono ${
                        row.status === "Computed"
                          ? "text-green-600"
                          : row.status === "Processing"
                          ? "text-accent"
                          : "text-text-secondary"
                      }`}
                    >
                      {row.status}
                    </span>
                    <span
                      className={`text-[12px] font-mono ${
                        row.delta.startsWith("+")
                          ? "text-accent"
                          : row.delta.startsWith("-")
                          ? "text-text-secondary"
                          : "text-text-secondary"
                      }`}
                    >
                      {row.delta}
                    </span>
                    <span className="text-[12px] font-mono text-text-secondary">
                      {row.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
