"use client";

import { motion } from "framer-motion";
import GridBackground from "./svg/GridBackground";
import DataPipelineAnimation from "./svg/DataPipelineAnimation";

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

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center border-b border-border overflow-hidden">
      <GridBackground />

      <div className="relative max-w-[1200px] mx-auto px-6 pt-28 pb-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Content */}
          <div className="lg:col-span-5">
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

          {/* Right: Data Pipeline Animation */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.9,
              delay: 0.5,
              ease: [0.25, 0.1, 0.25, 1] as const,
            }}
            className="lg:col-span-7"
          >
            <div className="border border-border bg-white relative">
              {/* Header bar */}
              <div className="h-10 border-b border-border flex items-center justify-between px-4">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-accent" />
                  <span className="text-[12px] font-mono font-medium text-text-secondary tracking-wide uppercase">
                    Data Pipeline — Active
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <motion.div
                    className="w-2 h-2 bg-green-500"
                    animate={{ opacity: [1, 0.3, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                  <span className="text-[12px] font-mono text-green-600">
                    LIVE
                  </span>
                </div>
              </div>

              {/* Pipeline visualization */}
              <div className="p-4 h-[420px]">
                <DataPipelineAnimation />
              </div>

              {/* Bottom stats bar */}
              <div className="grid grid-cols-4 border-t border-border">
                {[
                  { label: "Throughput", value: "1.2M/s" },
                  { label: "Latency", value: "< 400ms" },
                  { label: "Sources", value: "2,847" },
                  { label: "Accuracy", value: "99.97%" },
                ].map((stat, i) => (
                  <div
                    key={stat.label}
                    className={`px-4 py-3 ${
                      i < 3 ? "border-r border-border" : ""
                    }`}
                  >
                    <p className="text-[12px] font-mono uppercase text-text-secondary tracking-wider">
                      {stat.label}
                    </p>
                    <p className="mt-0.5 text-[18px] font-bold tracking-tight text-text-primary">
                      {stat.value}
                    </p>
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
