"use client";

import { motion } from "framer-motion";
import AbstractHexRing from "./svg/AbstractHexRing";

const integrations = [
  { name: "Salesforce", category: "CRM" },
  { name: "SAP", category: "ERP" },
  { name: "Oracle", category: "Database" },
  { name: "Snowflake", category: "Data Warehouse" },
  { name: "PostgreSQL", category: "Database" },
  { name: "HubSpot", category: "CRM" },
  { name: "Stripe", category: "Payments" },
  { name: "QuickBooks", category: "Accounting" },
  { name: "Workday", category: "HR" },
  { name: "NetSuite", category: "ERP" },
  { name: "BigQuery", category: "Analytics" },
  { name: "Redshift", category: "Data Warehouse" },
  { name: "MySQL", category: "Database" },
  { name: "MongoDB", category: "Database" },
  { name: "Jira", category: "Project Mgmt" },
  { name: "Slack", category: "Communication" },
  { name: "Azure SQL", category: "Cloud DB" },
  { name: "Databricks", category: "Analytics" },
  { name: "Shopify", category: "Commerce" },
  { name: "Xero", category: "Accounting" },
];

const stats = [
  { label: "Enterprise Connectors", value: "200+" },
  { label: "Custom API Support", value: "REST / GraphQL" },
  { label: "Avg. Sync Latency", value: "< 2s" },
  { label: "Data Format Support", value: "JSON / CSV / XML" },
];

export default function DataIntegrations() {
  return (
    <section id="integrations" className="relative border-b border-border overflow-hidden">
      {/* Abstract background animation */}
      <div className="absolute left-[-80px] top-[60%] -translate-y-1/2 w-[450px] h-[450px] pointer-events-none opacity-50">
        <AbstractHexRing />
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
              Data Integrations
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-[36px] sm:text-[42px] font-bold leading-[1.1] tracking-[-0.02em] text-text-primary"
          >
            Unify Disparate
            <br />
            Data Streams
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-5 text-[17px] leading-[1.65] text-text-secondary"
          >
            Connect any enterprise system. Normalize schemas automatically.
            Route data through structured pipelines with zero manual intervention.
          </motion.p>
        </div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 border border-border mb-16 relative z-10"
        >
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`p-6 bg-white ${
                i < 3 ? "border-r border-border" : ""
              }`}
            >
              <p className="text-[12px] font-mono uppercase tracking-wider text-text-secondary mb-2">
                {s.label}
              </p>
              <p className="text-[18px] font-bold tracking-tight text-text-primary">
                {s.value}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Integration Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 border-l border-t border-border relative z-10">
          {integrations.map((integration, i) => (
            <motion.div
              key={integration.name}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: i * 0.03 }}
              className="border-r border-b border-border p-5 flex flex-col items-center justify-center gap-2 group hover:bg-bg-alt transition-colors duration-200 min-h-[100px] bg-white"
            >
              {/* Abstract icon */}
              <div className="w-8 h-8 border border-border flex items-center justify-center group-hover:border-accent transition-colors duration-200">
                <span className="text-[12px] font-mono font-medium text-text-secondary group-hover:text-accent transition-colors duration-200">
                  {integration.name.slice(0, 2).toUpperCase()}
                </span>
              </div>
              <span className="text-[12px] font-medium text-text-primary text-center">
                {integration.name}
              </span>
              <span className="text-[12px] font-mono text-text-secondary">
                {integration.category}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Custom Integration Note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-8 flex items-center justify-between border border-border p-6 bg-white relative z-10"
        >
          <div>
            <p className="text-[14px] font-medium text-text-primary">
              Need a custom connector?
            </p>
            <p className="text-[14px] text-text-secondary mt-1">
              Build custom integrations using our SDK and REST API.
            </p>
          </div>
          <a
            href="#cta"
            className="text-[13px] font-medium text-accent hover:underline"
          >
            View SDK Docs →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
