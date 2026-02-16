"use client";

import { motion } from "framer-motion";
import GeometricCTAAnimation from "./svg/GeometricCTAAnimation";

export default function FinalCTA() {
  return (
    <section id="cta" className="relative border-b border-border overflow-hidden">
      {/* Background geometric animation */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] opacity-[0.06] pointer-events-none">
        <GeometricCTAAnimation />
      </div>

      <div className="relative max-w-[1200px] mx-auto px-6 py-[120px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Left: CTA content */}
          <div className="lg:col-span-7">
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="text-[40px] sm:text-[48px] font-bold leading-[1.08] tracking-[-0.03em] text-text-primary"
            >
              Replace Manual
              <br />
              Analytical Chaos
              <br />
              <span className="text-accent">With Structured Intelligence.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-7 text-[18px] leading-[1.65] text-text-secondary max-w-[520px]"
            >
              Deploy precision-grade analytical infrastructure.
              Automate calculations. Structure decisions.
              Generate reports that your organization can trust.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-4"
            >
              <a
                href="#"
                className="h-14 px-10 bg-accent text-white text-[16px] font-semibold flex items-center justify-center hover:bg-[#e5472f] transition-colors duration-200"
              >
                Request Access
              </a>
              <a
                href="#"
                className="h-14 px-10 border border-text-primary text-text-primary text-[16px] font-medium flex items-center justify-center hover:bg-text-primary hover:text-white transition-colors duration-200"
              >
                Schedule Technical Review
              </a>
            </motion.div>
          </div>

          {/* Right: Quick specs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-5 border border-border"
          >
            <div className="px-6 py-4 border-b border-border">
              <span className="text-[12px] font-mono font-medium tracking-widest uppercase text-text-secondary">
                Platform Summary
              </span>
            </div>

            {[
              { label: "Deployment", value: "Cloud / On-Premise / Hybrid" },
              { label: "Uptime SLA", value: "99.99%" },
              { label: "Data Residency", value: "US / EU / APAC" },
              { label: "Support", value: "24/7 Enterprise" },
              { label: "Onboarding", value: "< 2 Weeks" },
              { label: "Compliance", value: "SOC 2 / GDPR / HIPAA" },
            ].map((item, i) => (
              <div
                key={item.label}
                className={`px-6 py-3.5 flex items-center justify-between ${
                  i < 5 ? "border-b border-border" : ""
                }`}
              >
                <span className="text-[13px] text-text-secondary">
                  {item.label}
                </span>
                <span className="text-[13px] font-medium text-text-primary">
                  {item.value}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
