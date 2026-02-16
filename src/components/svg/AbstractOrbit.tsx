"use client";

import { motion } from "framer-motion";

/**
 * Abstract orbiting geometric shapes.
 * Concentric rotating squares with accent traces.
 */
export default function AbstractOrbit() {
  const cx = 200;
  const cy = 200;

  return (
    <svg viewBox="0 0 400 400" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
      {/* Outer rotating square */}
      <motion.rect
        x={cx - 160}
        y={cy - 160}
        width={320}
        height={320}
        fill="none"
        stroke="#0F1115"
        strokeWidth="0.5"
        opacity={0.08}
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        style={{ transformOrigin: `${cx}px ${cy}px` }}
      />

      {/* Mid rotating square (counter) */}
      <motion.rect
        x={cx - 110}
        y={cy - 110}
        width={220}
        height={220}
        fill="none"
        stroke="#0F1115"
        strokeWidth="0.5"
        opacity={0.06}
        animate={{ rotate: -360 }}
        transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
        style={{ transformOrigin: `${cx}px ${cy}px` }}
      />

      {/* Inner accent square */}
      <motion.rect
        x={cx - 60}
        y={cy - 60}
        width={120}
        height={120}
        fill="none"
        stroke="#FE5038"
        strokeWidth="1"
        opacity={0.12}
        animate={{ rotate: 360 }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        style={{ transformOrigin: `${cx}px ${cy}px` }}
      />

      {/* Orbiting dot 1 */}
      <motion.circle
        cx={cx + 160}
        cy={cy}
        r="3"
        fill="#FE5038"
        opacity={0.3}
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        style={{ transformOrigin: `${cx}px ${cy}px` }}
      />

      {/* Orbiting dot 2 */}
      <motion.circle
        cx={cx}
        cy={cy - 110}
        r="2.5"
        fill="#FE5038"
        opacity={0.2}
        animate={{ rotate: -360 }}
        transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
        style={{ transformOrigin: `${cx}px ${cy}px` }}
      />

      {/* Orbiting dot 3 */}
      <motion.rect
        x={cx + 57}
        y={cy - 3}
        width={6}
        height={6}
        fill="#FE5038"
        opacity={0.25}
        animate={{ rotate: 360 }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        style={{ transformOrigin: `${cx}px ${cy}px` }}
      />

      {/* Cross hairs */}
      <line x1={cx} y1={cy - 170} x2={cx} y2={cy + 170} stroke="#0F1115" strokeWidth="0.3" opacity={0.05} />
      <line x1={cx - 170} y1={cy} x2={cx + 170} y2={cy} stroke="#0F1115" strokeWidth="0.3" opacity={0.05} />
    </svg>
  );
}
