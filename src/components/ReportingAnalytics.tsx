"use client";

import { motion } from "framer-motion";
import AbstractWaveGrid from "./svg/AbstractWaveGrid";

const reportFeatures = [
  {
    title: "Automated Report Generation",
    description:
      "Define report templates once. Precision generates structured outputs on schedule or trigger.",
  },
  {
    title: "Multi-Format Export",
    description:
      "PDF, CSV, JSON, or direct API delivery. Every report maintains consistent schema across formats.",
  },
  {
    title: "Real-Time Dashboards",
    description:
      "Live metrics with sub-second refresh. No manual data pulls. Structured views for every stakeholder level.",
  },
  {
    title: "Comparative Analysis",
    description:
      "Period-over-period, entity-vs-entity, scenario modeling. All computed deterministically.",
  },
];

export default function ReportingAnalytics() {
  return (
    <section id="analytics" className="relative bg-bg-alt border-b border-border overflow-hidden">
      {/* Abstract background animation */}
      <div className="absolute right-[-50px] top-[40px] w-[550px] h-[400px] pointer-events-none opacity-95">
        <AbstractWaveGrid />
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
              Reporting & Analytics
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-[36px] sm:text-[42px] font-bold leading-[1.1] tracking-[-0.02em] text-text-primary"
          >
            Generate Structured
            <br />
            Analytical Reports Instantly
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-5 text-[17px] leading-[1.65] text-text-secondary"
          >
            From raw computation to executive-ready output.
            Every report is versioned, auditable, and deterministic.
          </motion.p>
        </div>

        {/* Split: Features + Mock UI */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 relative z-10">
          {/* Features */}
          <div className="lg:col-span-5 border border-border bg-white">
            {reportFeatures.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`p-6 ${
                  i < reportFeatures.length - 1
                    ? "border-b border-border"
                    : ""
                }`}
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-1.5 h-1.5 bg-accent" />
                  <h3 className="text-[16px] font-semibold text-text-primary">
                    {feature.title}
                  </h3>
                </div>
                <p className="text-[14px] leading-[1.65] text-text-secondary pl-3.5">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Mock Report UI */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-7 border border-border border-l-0 bg-white"
          >
            {/* Report Header */}
            <div className="h-10 border-b border-border flex items-center px-4 justify-between">
              <span className="text-[12px] font-mono font-medium text-text-secondary tracking-wide uppercase">
                Report Preview — Q4 Financial Analysis
              </span>
              <span className="text-[12px] font-mono text-accent">
                v2.4.1
              </span>
            </div>

            {/* Report Summary Stats */}
            <div className="grid grid-cols-3 border-b border-border">
              {[
                { label: "Total Revenue", value: "$48.2M", change: "+12.3%" },
                { label: "Net Margin", value: "23.7%", change: "+2.1%" },
                { label: "EBITDA", value: "$11.4M", change: "+8.6%" },
              ].map((stat, i) => (
                <div
                  key={stat.label}
                  className={`p-4 ${
                    i < 2 ? "border-r border-border" : ""
                  }`}
                >
                  <p className="text-[12px] font-mono uppercase tracking-wider text-text-secondary">
                    {stat.label}
                  </p>
                  <p className="mt-1 text-[24px] font-bold tracking-tight text-text-primary">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 text-[12px] font-mono text-accent">
                    {stat.change}
                  </p>
                </div>
              ))}
            </div>

            {/* Chart Area */}
            <div className="p-6 border-b border-border">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[12px] font-mono uppercase tracking-wider text-text-secondary">
                  Revenue Trend — 12 Months
                </span>
                <div className="flex gap-4">
                  <span className="flex items-center gap-1.5 text-[12px] font-mono text-text-secondary">
                    <span className="w-3 h-[2px] bg-text-primary inline-block" />
                    Actual
                  </span>
                  <span className="flex items-center gap-1.5 text-[12px] font-mono text-text-secondary">
                    <span className="w-3 h-[2px] bg-accent inline-block" />
                    Forecast
                  </span>
                </div>
              </div>

              <svg
                viewBox="0 0 700 160"
                className="w-full h-auto"
                preserveAspectRatio="xMidYMid meet"
              >
                {/* Grid lines */}
                {[0, 40, 80, 120, 160].map((y) => (
                  <line
                    key={y}
                    x1="0"
                    y1={y}
                    x2="700"
                    y2={y}
                    stroke="#E5E7EB"
                    strokeWidth="0.5"
                  />
                ))}

                {/* Actual line */}
                <polyline
                  points="0,130 58,120 116,105 175,110 233,95 291,80 350,85 408,70 466,60 525,55"
                  fill="none"
                  stroke="#0F1115"
                  strokeWidth="2"
                />

                {/* Forecast line (dashed) */}
                <polyline
                  points="525,55 583,45 641,35 700,25"
                  fill="none"
                  stroke="#FE5038"
                  strokeWidth="2"
                  strokeDasharray="6 4"
                />

                {/* Data points */}
                {[
                  [0, 130], [58, 120], [116, 105], [175, 110], [233, 95],
                  [291, 80], [350, 85], [408, 70], [466, 60], [525, 55],
                ].map(([x, y], i) => (
                  <rect
                    key={i}
                    x={x - 2.5}
                    y={y - 2.5}
                    width="5"
                    height="5"
                    fill="#0F1115"
                  />
                ))}
              </svg>
            </div>

            {/* Mini Table */}
            <div>
              <div className="grid grid-cols-4 px-4 py-2 border-b border-border">
                {["Division", "Revenue", "Margin", "YoY"].map((h) => (
                  <span
                    key={h}
                    className="text-[12px] font-mono uppercase text-text-secondary tracking-wider"
                  >
                    {h}
                  </span>
                ))}
              </div>
              {[
                { div: "Enterprise", rev: "$28.1M", margin: "26.4%", yoy: "+14.2%" },
                { div: "Mid-Market", rev: "$12.8M", margin: "21.1%", yoy: "+9.8%" },
                { div: "SMB", rev: "$7.3M", margin: "19.3%", yoy: "+11.4%" },
              ].map((row, i) => (
                <div
                  key={row.div}
                  className={`grid grid-cols-4 px-4 py-2.5 ${
                    i < 2 ? "border-b border-border" : ""
                  }`}
                >
                  <span className="text-[12px] font-medium text-text-primary">
                    {row.div}
                  </span>
                  <span className="text-[12px] font-mono text-text-primary">
                    {row.rev}
                  </span>
                  <span className="text-[12px] font-mono text-text-primary">
                    {row.margin}
                  </span>
                  <span className="text-[12px] font-mono text-accent">
                    {row.yoy}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
