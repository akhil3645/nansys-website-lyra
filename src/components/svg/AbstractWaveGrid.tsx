"use client";

import { motion } from "framer-motion";

/**
 * Abstract flowing grid with pulsing intersections.
 * Tech-inspired ambient background animation.
 */
export default function AbstractWaveGrid() {
  const cols = 8;
  const rows = 6;
  const spacing = 60;
  const offsetX = 30;
  const offsetY = 20;

  const nodes: { x: number; y: number }[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      nodes.push({ x: offsetX + c * spacing, y: offsetY + r * spacing });
    }
  }

  return (
    <svg viewBox="0 0 500 360" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
      {/* Horizontal lines */}
      {Array.from({ length: rows }).map((_, r) => (
        <motion.line
          key={`h-${r}`}
          x1={offsetX}
          y1={offsetY + r * spacing}
          x2={offsetX + (cols - 1) * spacing}
          y2={offsetY + r * spacing}
          stroke="#0F1115"
          strokeWidth="0.5"
          initial={{ opacity: 0.04 }}
          animate={{ opacity: [0.04, 0.1, 0.04] }}
          transition={{
            duration: 4,
            delay: r * 0.3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Vertical lines */}
      {Array.from({ length: cols }).map((_, c) => (
        <motion.line
          key={`v-${c}`}
          x1={offsetX + c * spacing}
          y1={offsetY}
          x2={offsetX + c * spacing}
          y2={offsetY + (rows - 1) * spacing}
          stroke="#0F1115"
          strokeWidth="0.5"
          initial={{ opacity: 0.04 }}
          animate={{ opacity: [0.04, 0.1, 0.04] }}
          transition={{
            duration: 4,
            delay: c * 0.25,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Intersection dots that pulse in a wave */}
      {nodes.map((node, i) => {
        const row = Math.floor(i / cols);
        const col = i % cols;
        const waveDelay = (row + col) * 0.2;
        return (
          <motion.rect
            key={`dot-${i}`}
            x={node.x - 2}
            y={node.y - 2}
            width={4}
            height={4}
            fill="#FE5038"
            animate={{ opacity: [0, 0.5, 0] }}
            transition={{
              duration: 2,
              delay: waveDelay,
              repeat: Infinity,
              repeatDelay: 3,
              ease: "easeInOut",
            }}
          />
        );
      })}

      {/* Traveling highlight line (horizontal) */}
      <motion.line
        x1={offsetX - 10}
        y1={0}
        x2={offsetX - 10}
        y2={360}
        stroke="#FE5038"
        strokeWidth="1"
        opacity={0.08}
        animate={{ x1: [offsetX - 10, offsetX + (cols - 1) * spacing + 10], x2: [offsetX - 10, offsetX + (cols - 1) * spacing + 10] }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "linear",
        }}
      />
    </svg>
  );
}
