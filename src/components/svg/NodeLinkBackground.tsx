"use client";

import { motion } from "framer-motion";

const nodes = [
  { x: 100, y: 60 },
  { x: 300, y: 120 },
  { x: 500, y: 40 },
  { x: 700, y: 140 },
  { x: 900, y: 80 },
  { x: 1100, y: 100 },
  { x: 200, y: 240 },
  { x: 400, y: 200 },
  { x: 600, y: 280 },
  { x: 800, y: 220 },
  { x: 1000, y: 260 },
  { x: 150, y: 380 },
  { x: 350, y: 340 },
  { x: 550, y: 400 },
  { x: 750, y: 360 },
  { x: 950, y: 380 },
];

const links = [
  [0, 1], [1, 2], [2, 3], [3, 4], [4, 5],
  [0, 6], [1, 7], [2, 8], [3, 9], [4, 10],
  [6, 7], [7, 8], [8, 9], [9, 10],
  [6, 11], [7, 12], [8, 13], [9, 14], [10, 15],
  [11, 12], [12, 13], [13, 14], [14, 15],
];

export default function NodeLinkBackground() {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid slice"
      viewBox="0 0 1200 440"
    >
      {links.map(([from, to], i) => (
        <motion.line
          key={`link-${i}`}
          x1={nodes[from].x}
          y1={nodes[from].y}
          x2={nodes[to].x}
          y2={nodes[to].y}
          stroke="#0F1115"
          strokeWidth="0.5"
          opacity="0"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.06 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{
            duration: 0.8,
            delay: i * 0.05,
            ease: "easeOut",
          }}
        />
      ))}
      {nodes.map((node, i) => (
        <motion.rect
          key={`node-${i}`}
          x={node.x - 3}
          y={node.y - 3}
          width="6"
          height="6"
          fill="none"
          stroke="#0F1115"
          strokeWidth="0.5"
          opacity="0"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.07 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{
            duration: 0.4,
            delay: 0.5 + i * 0.06,
            ease: "easeOut",
          }}
        />
      ))}
    </svg>
  );
}
