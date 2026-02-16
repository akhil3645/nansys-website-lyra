"use client";

import { motion } from "framer-motion";

export default function GridBackground() {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern
          id="grid-sm"
          width="40"
          height="40"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 40 0 L 0 0 0 40"
            fill="none"
            stroke="#0F1115"
            strokeWidth="0.5"
            opacity="0.06"
          />
        </pattern>
        <pattern
          id="grid-lg"
          width="200"
          height="200"
          patternUnits="userSpaceOnUse"
        >
          <rect width="200" height="200" fill="url(#grid-sm)" />
          <path
            d="M 200 0 L 0 0 0 200"
            fill="none"
            stroke="#0F1115"
            strokeWidth="1"
            opacity="0.06"
          />
        </pattern>
      </defs>
      <motion.rect
        width="100%"
        height="100%"
        fill="url(#grid-lg)"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      />
    </svg>
  );
}
