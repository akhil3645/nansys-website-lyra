"use client";

import { motion } from "framer-motion";
import AbstractPulseField from "./svg/AbstractPulseField";

const controls = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <rect x="3" y="9" width="14" height="8" stroke="#0F1115" strokeWidth="1.5" />
        <path d="M6 9V6a4 4 0 118 0v3" stroke="#0F1115" strokeWidth="1.5" />
      </svg>
    ),
    title: "Role-Based Access Control",
    description:
      "Granular permissions across every layer. Define who can read, compute, approve, and export at the entity level.",
    specs: ["RBAC / ABAC", "SSO / SAML 2.0", "MFA enforcement"],
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M3 17V3h14v14H3z" stroke="#0F1115" strokeWidth="1.5" />
        <path d="M3 7h14M7 7v10" stroke="#0F1115" strokeWidth="1.5" />
      </svg>
    ),
    title: "Complete Audit Trail",
    description:
      "Every computation, access event, and configuration change is logged with timestamp, user, and context.",
    specs: ["Immutable logs", "Tamper-proof", "Exportable"],
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <circle cx="10" cy="10" r="7" stroke="#0F1115" strokeWidth="1.5" />
        <path d="M10 6v4l3 2" stroke="#0F1115" strokeWidth="1.5" />
      </svg>
    ),
    title: "Compliance Automation",
    description:
      "Pre-built compliance frameworks for SOC 2, GDPR, HIPAA, and SOX. Automated evidence collection and reporting.",
    specs: ["SOC 2 Type II", "GDPR", "HIPAA / SOX"],
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <rect x="2" y="2" width="7" height="7" stroke="#0F1115" strokeWidth="1.5" />
        <rect x="11" y="2" width="7" height="7" stroke="#0F1115" strokeWidth="1.5" />
        <rect x="2" y="11" width="7" height="7" stroke="#0F1115" strokeWidth="1.5" />
        <rect x="11" y="11" width="7" height="7" stroke="#0F1115" strokeWidth="1.5" />
      </svg>
    ),
    title: "Environment Isolation",
    description:
      "Separate development, staging, and production environments. Data never crosses boundaries without explicit promotion.",
    specs: ["Dev / Stage / Prod", "Data isolation", "Promotion gates"],
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M10 2v16M2 10h16" stroke="#0F1115" strokeWidth="1.5" />
        <path d="M4 4l12 12M16 4L4 16" stroke="#0F1115" strokeWidth="0.5" opacity="0.4" />
      </svg>
    ),
    title: "Data Encryption",
    description:
      "AES-256 at rest, TLS 1.3 in transit. Customer-managed keys supported. Zero-knowledge architecture available.",
    specs: ["AES-256", "TLS 1.3", "CMK support"],
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M3 3h14v3H3zM3 9h14v3H3zM3 15h14v3H3z" stroke="#0F1115" strokeWidth="1.5" />
      </svg>
    ),
    title: "Version Control",
    description:
      "Every calculation model, report template, and workflow is versioned. Rollback to any previous state instantly.",
    specs: ["Git-like versioning", "Diff views", "Instant rollback"],
  },
];

export default function EnterpriseControls() {
  return (
    <section id="enterprise" className="relative border-b border-border overflow-hidden">
      {/* Abstract background animation */}
      <div className="absolute right-[-60px] bottom-[-60px] w-[480px] h-[480px] pointer-events-none opacity-75">
        <AbstractPulseField />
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
              Enterprise Controls
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-[36px] sm:text-[42px] font-bold leading-[1.1] tracking-[-0.02em] text-text-primary"
          >
            Security, Compliance,
            <br />
            and Governance
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-5 text-[17px] leading-[1.65] text-text-secondary"
          >
            Enterprise-grade controls at every layer. Built for regulated
            industries and organizations that require complete auditability.
          </motion.p>
        </div>

        {/* Controls Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-l border-t border-border">
          {controls.map((control, i) => (
            <motion.div
              key={control.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="border-r border-b border-border p-8 bg-white"
            >
              <div className="mb-5">{control.icon}</div>

              <h3 className="text-[18px] font-semibold tracking-tight text-text-primary mb-2">
                {control.title}
              </h3>

              <p className="text-[14px] leading-[1.65] text-text-secondary mb-5">
                {control.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {control.specs.map((spec) => (
                  <span
                    key={spec}
                    className="text-[12px] font-mono px-2 py-0.5 border border-border text-text-secondary"
                  >
                    {spec}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
