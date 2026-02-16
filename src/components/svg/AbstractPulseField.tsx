"use client";

import { motion } from "framer-motion";

/**
 * Abstract expanding concentric rectangles with pulse effect.
 * Radar/signal-like tech ambient animation.
 */
export default function AbstractPulseField() {
  const cx = 200;
  const cy = 200;

  const rings = [40, 80, 120, 160];

  return (
    <svg viewBox="0 0 400 400" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
      {/* Concentric expanding squares */}
      {rings.map((size, i) => (
        <motion.rect
          key={`ring-${i}`}
          x={cx - size}
          y={cy - size}
          width={size * 2}
          height={size * 2}
          fill="none"
          stroke={i === rings.length - 1 ? "#0F1115" : "#0F1115"}
          strokeWidth="0.5"
          animate={{
            opacity: [0.03, 0.12, 0.03],
            scale: [1, 1.02, 1],
          }}
          transition={{
            duration: 3,
            delay: i * 0.4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{ transformOrigin: `${cx}px ${cy}px` }}
        />
      ))}

      {/* Pulse wave expanding outward */}
      <motion.rect
        x={cx - 10}
        y={cy - 10}
        width={20}
        height={20}
        fill="none"
        stroke="#FE5038"
        strokeWidth="1.5"
        animate={{
          width: [20, 340],
          height: [20, 340],
          x: [cx - 10, cx - 170],
          y: [cy - 10, cy - 170],
          opacity: [0.4, 0],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeOut",
          repeatDelay: 1,
        }}
      />

      {/* Second staggered pulse */}
      <motion.rect
        x={cx - 10}
        y={cy - 10}
        width={20}
        height={20}
        fill="none"
        stroke="#FE5038"
        strokeWidth="1"
        animate={{
          width: [20, 340],
          height: [20, 340],
          x: [cx - 10, cx - 170],
          y: [cy - 10, cy - 170],
          opacity: [0.3, 0],
        }}
        transition={{
          duration: 3,
          delay: 1.5,
          repeat: Infinity,
          ease: "easeOut",
          repeatDelay: 1,
        }}
      />

      {/* Center dot */}
      <motion.rect
        x={cx - 5}
        y={cy - 5}
        width={10}
        height={10}
        fill="#FE5038"
        animate={{ opacity: [0.2, 0.6, 0.2] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Corner markers */}
      {[
        [cx - 160, cy - 160],
        [cx + 154, cy - 160],
        [cx - 160, cy + 154],
        [cx + 154, cy + 154],
      ].map(([x, y], i) => (
        <motion.rect
          key={`corner-${i}`}
          x={x}
          y={y}
          width={6}
          height={6}
          fill="#0F1115"
          animate={{ opacity: [0.05, 0.15, 0.05] }}
          transition={{
            duration: 3,
            delay: i * 0.4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </svg>
  );
}
