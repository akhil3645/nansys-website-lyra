"use client";

const footerLinks = [
  {
    heading: "Product",
    links: [
      "Infrastructure Overview",
      "Calculation Engine",
      "Data Integrations",
      "Reporting",
      "Enterprise Controls",
    ],
  },
  {
    heading: "Resources",
    links: [
      "Documentation",
      "API Reference",
      "SDK",
      "Status",
      "Changelog",
    ],
  },
  {
    heading: "Company",
    links: [
      "About",
      "Careers",
      "Security",
      "Privacy Policy",
      "Terms of Service",
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-text-primary text-white">
      <div className="max-w-[1200px] mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Logo + tagline */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 bg-accent flex items-center justify-center">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <rect x="0" y="0" width="6" height="6" fill="white" />
                  <rect x="8" y="0" width="6" height="6" fill="white" opacity="0.5" />
                  <rect x="0" y="8" width="6" height="6" fill="white" opacity="0.5" />
                  <rect x="8" y="8" width="6" height="6" fill="white" />
                </svg>
              </div>
              <span className="text-[15px] font-semibold tracking-tight">
                Precision
              </span>
            </div>
            <p className="text-[13px] leading-[1.65] text-[#8B8F99] max-w-[280px]">
              Structured Decision Infrastructure for modern enterprise
              organizations.
            </p>
          </div>

          {/* Link columns */}
          {footerLinks.map((group) => (
            <div key={group.heading} className="md:col-span-2">
              <h4 className="text-[12px] font-mono font-medium tracking-widest uppercase text-[#8B8F99] mb-4">
                {group.heading}
              </h4>
              <ul className="space-y-2.5">
                {group.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-[13px] text-[#C1C4CC] hover:text-white transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact */}
          <div className="md:col-span-2">
            <h4 className="text-[12px] font-mono font-medium tracking-widest uppercase text-[#8B8F99] mb-4">
              Contact
            </h4>
            <ul className="space-y-2.5">
              <li>
                <a
                  href="#"
                  className="text-[13px] text-[#C1C4CC] hover:text-white transition-colors duration-200"
                >
                  Sales
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-[13px] text-[#C1C4CC] hover:text-white transition-colors duration-200"
                >
                  Support
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-[13px] text-[#C1C4CC] hover:text-white transition-colors duration-200"
                >
                  Partners
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-6 border-t border-[#252730] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[12px] text-[#5B616E]">
            © 2026 Precision Intelligence, Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2 text-[12px] text-[#5B616E]">
              <span className="w-1.5 h-1.5 bg-green-500" />
              All systems operational
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
