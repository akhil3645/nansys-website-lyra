"use client";

import { motion } from "framer-motion";

/**
 * Abstract hexagonal ring structure with orbiting elements.
 * Geometric tech-inspired ambient animation.
 */
export default function AbstractHexRing() {
  const cx = 200;
  const cy = 200;

  // Create hexagon points at various radii
  // Pre-computed hex points (rounded to avoid SSR hydration mismatch)
  const outerHex = [
    { x: 350, y: 200 }, { x: 275, y: 330 }, { x: 125, y: 330 },
    { x: 50, y: 200 }, { x: 125, y: 70 }, { x: 275, y: 70 },
  ];
  const midHex = [
    { x: 287, y: 150 }, { x: 287, y: 250 }, { x: 200, y: 300 },
    { x: 113, y: 250 }, { x: 113, y: 150 }, { x: 200, y: 100 },
  ];
  const innerHex = [
    { x: 250, y: 200 }, { x: 225, y: 243 }, { x: 175, y: 243 },
    { x: 150, y: 200 }, { x: 175, y: 157 }, { x: 225, y: 157 },
  ];

  const toPath = (points: { x: number; y: number }[]) =>
    points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ") + " Z";

  return (
    <svg viewBox="0 0 400 400" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
      {/* Outer hexagon - slow rotate */}
      <motion.path
        d={toPath(outerHex)}
        fill="none"
        stroke="#0F1115"
        strokeWidth="0.5"
        opacity={0.07}
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        style={{ transformOrigin: `${cx}px ${cy}px` }}
      />

      {/* Mid hexagon - counter rotate */}
      <motion.path
        d={toPath(midHex)}
        fill="none"
        stroke="#0F1115"
        strokeWidth="0.5"
        opacity={0.06}
        animate={{ rotate: -360 }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        style={{ transformOrigin: `${cx}px ${cy}px` }}
      />

      {/* Inner hexagon - accent */}
      <motion.path
        d={toPath(innerHex)}
        fill="none"
        stroke="#FE5038"
        strokeWidth="1"
        opacity={0.1}
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        style={{ transformOrigin: `${cx}px ${cy}px` }}
      />

      {/* Vertex dots on outer hex */}
      {outerHex.map((p, i) => (
        <motion.rect
          key={`outer-${i}`}
          x={p.x - 3}
          y={p.y - 3}
          width={6}
          height={6}
          fill="#FE5038"
          opacity={0.15}
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: `${cx}px ${cy}px` }}
        />
      ))}

      {/* Connecting spokes from inner to outer */}
      {innerHex.map((inner, i) => {
        const outer = outerHex[i];
        return (
          <motion.line
            key={`spoke-${i}`}
            x1={inner.x}
            y1={inner.y}
            x2={outer.x}
            y2={outer.y}
            stroke="#0F1115"
            strokeWidth="0.3"
            strokeDasharray="4 8"
            opacity={0.05}
            animate={{ opacity: [0.03, 0.1, 0.03] }}
            transition={{
              duration: 3,
              delay: i * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        );
      })}

      {/* Center pulsing square */}
      <motion.rect
        x={cx - 6}
        y={cy - 6}
        width={12}
        height={12}
        fill="#FE5038"
        animate={{ opacity: [0.15, 0.4, 0.15] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />
    </svg>
  );
}
