"use client";

import { motion } from "framer-motion";

const paths = [
  "M 520 20 L 380 20 L 380 70 L 260 70",
  "M 520 60 L 430 60 L 430 120 L 320 120 L 320 180",
  "M 520 110 L 460 110 L 460 180 L 380 180 L 380 250",
  "M 520 170 L 440 170 L 440 260 L 350 260",
  "M 520 230 L 470 230 L 470 310 L 400 310",
  "M 260 70 L 260 150 L 200 150",
  "M 320 180 L 320 260 L 260 260",
  "M 380 180 L 320 180",
  "M 380 250 L 350 250 L 350 260",
  "M 200 150 L 200 230 L 150 230",
  "M 260 260 L 260 330 L 200 330",
  "M 400 310 L 350 310 L 350 360",
  "M 520 290 L 480 290 L 480 360",
];

const nodes = [
  { x: 260, y: 70 },
  { x: 320, y: 120 },
  { x: 380, y: 180 },
  { x: 350, y: 260 },
  { x: 200, y: 150 },
  { x: 320, y: 180 },
  { x: 260, y: 260 },
  { x: 150, y: 230 },
  { x: 200, y: 330 },
  { x: 400, y: 310 },
  { x: 350, y: 360 },
  { x: 460, y: 180 },
  { x: 470, y: 310 },
  { x: 380, y: 250 },
];

const pulseNodes = [
  { x: 380, y: 20 },
  { x: 430, y: 120 },
  { x: 460, y: 180 },
  { x: 260, y: 150 },
  { x: 350, y: 260 },
];

export default function CircuitBackground() {
  return (
    <div
      className="absolute top-0 right-0 w-[540px] h-[420px] pointer-events-none"
      style={{
        maskImage:
          "linear-gradient(to left, black 40%, transparent 100%), linear-gradient(to top, transparent 0%, black 30%)",
        WebkitMaskImage:
          "linear-gradient(to left, black 40%, transparent 100%), linear-gradient(to top, transparent 0%, black 30%)",
        maskComposite: "intersect",
        WebkitMaskComposite: "source-in",
      }}
    >
      <svg
        width="540"
        height="420"
        viewBox="0 0 540 420"
        xmlns="http://www.w3.org/2000/svg"
      >
        {paths.map((d, i) => (
          <motion.path
            key={i}
            d={d}
            fill="none"
            stroke="#0F1115"
            strokeWidth="1"
            strokeDasharray="800"
            initial={{ strokeDashoffset: 800, opacity: 0 }}
            whileInView={{ strokeDashoffset: 0, opacity: 0.14 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{
              strokeDashoffset: {
                duration: 1.6,
                delay: 0.2 + i * 0.1,
                ease: "easeInOut",
              },
              opacity: {
                duration: 0.3,
                delay: 0.2 + i * 0.1,
              },
            }}
          />
        ))}

        {nodes.map((node, i) => (
          <motion.rect
            key={`n-${i}`}
            x={node.x - 2.5}
            y={node.y - 2.5}
            width="5"
            height="5"
            fill="#0F1115"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.18 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{
              duration: 0.3,
              delay: 1 + i * 0.05,
              ease: "easeOut",
            }}
          />
        ))}

        {pulseNodes.map((node, i) => (
          <motion.circle
            key={`p-${i}`}
            cx={node.x}
            cy={node.y}
            r="2.5"
            fill="#FE5038"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: [0, 0.4, 0] }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{
              duration: 2.5,
              delay: 2 + i * 0.4,
              repeat: Infinity,
              repeatDelay: 2.5,
              ease: "easeInOut",
            }}
          />
        ))}
      </svg>
    </div>
  );
}
