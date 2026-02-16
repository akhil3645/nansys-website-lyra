"use client";

import { motion } from "framer-motion";

/**
 * Bold geometric animation for the Final CTA section.
 * Rotating/transforming wireframe shapes with accent highlights.
 */
export default function GeometricCTAAnimation() {
  return (
    <svg viewBox="0 0 400 400" className="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
      {/* Outer rotating square */}
      <motion.rect
        x="60"
        y="60"
        width="280"
        height="280"
        fill="none"
        stroke="#E5E7EB"
        strokeWidth="1"
        animate={{ rotate: [0, 90, 90, 180] }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{ transformOrigin: "200px 200px" }}
      />

      {/* Second rotating square (offset) */}
      <motion.rect
        x="100"
        y="100"
        width="200"
        height="200"
        fill="none"
        stroke="#E5E7EB"
        strokeWidth="1"
        animate={{ rotate: [45, 135, 135, 225] }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{ transformOrigin: "200px 200px" }}
      />

      {/* Inner accent square */}
      <motion.rect
        x="150"
        y="150"
        width="100"
        height="100"
        fill="none"
        stroke="#FE5038"
        strokeWidth="2"
        animate={{ rotate: [0, -90, -90, -180], scale: [1, 0.8, 1.2, 1] }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{ transformOrigin: "200px 200px" }}
      />

      {/* Center pulsing dot */}
      <motion.rect
        x="190"
        y="190"
        width="20"
        height="20"
        fill="#FE5038"
        animate={{ opacity: [0.3, 1, 0.3], scale: [1, 1.3, 1] }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{ transformOrigin: "200px 200px" }}
      />

      {/* Cross lines through center */}
      <motion.line
        x1="200"
        y1="60"
        x2="200"
        y2="340"
        stroke="#E5E7EB"
        strokeWidth="0.5"
        animate={{ opacity: [0.3, 0.8, 0.3] }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.line
        x1="60"
        y1="200"
        x2="340"
        y2="200"
        stroke="#E5E7EB"
        strokeWidth="0.5"
        animate={{ opacity: [0.3, 0.8, 0.3] }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      />

      {/* Corner accent markers */}
      {[
        [60, 60],
        [340, 60],
        [60, 340],
        [340, 340],
      ].map(([cx, cy], i) => (
        <motion.rect
          key={`corner-${i}`}
          x={cx - 4}
          y={cy - 4}
          width={8}
          height={8}
          fill="#FE5038"
          animate={{ opacity: [0, 1, 0] }}
          transition={{
            duration: 2,
            delay: i * 0.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Diagonal accent lines */}
      <motion.line
        x1="60"
        y1="60"
        x2="340"
        y2="340"
        stroke="#FE5038"
        strokeWidth="0.5"
        strokeDasharray="4 8"
        animate={{ opacity: [0.1, 0.4, 0.1] }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.line
        x1="340"
        y1="60"
        x2="60"
        y2="340"
        stroke="#FE5038"
        strokeWidth="0.5"
        strokeDasharray="4 8"
        animate={{ opacity: [0.1, 0.4, 0.1] }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
      />
    </svg>
  );
}
