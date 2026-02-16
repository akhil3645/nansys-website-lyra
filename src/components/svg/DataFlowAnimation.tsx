"use client";

import { motion } from "framer-motion";

/**
 * Animated data flow topology for Infrastructure Overview.
 * Replaces the static SVG with flowing data particles.
 */
export default function DataFlowAnimation() {
  const boxes = [
    { x: 0, label: "Sources", sub: "200+" },
    { x: 220, label: "Ingestion", sub: "Layer 01" },
    { x: 440, label: "Compute", sub: "Layer 02" },
    { x: 660, label: "Decision", sub: "Layer 03" },
    { x: 880, label: "Output", sub: "Layer 04" },
  ];

  const paths = boxes.slice(0, -1).map((box, i) => {
    const next = boxes[i + 1];
    return `M ${box.x + 100} 60 L ${next.x} 60`;
  });

  return (
    <svg
      viewBox="0 0 1000 120"
      className="w-full h-auto"
      preserveAspectRatio="xMidYMid meet"
    >
      {/* Flow connections with animated packets */}
      {paths.map((pathD, i) => (
        <g key={`flow-${i}`}>
          {/* Static dashed line */}
          <path d={pathD} fill="none" stroke="#E5E7EB" strokeWidth="1" strokeDasharray="4 4" />

          {/* Arrow */}
          <polygon
            points={`${boxes[i + 1].x - 5},55 ${boxes[i + 1].x},60 ${boxes[i + 1].x - 5},65`}
            fill="#FE5038"
          />

          {/* Animated data packet */}
          <motion.rect
            width="16"
            height="4"
            fill="#FE5038"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 1, 0] }}
            transition={{
              duration: 1.8,
              delay: i * 0.5,
              repeat: Infinity,
              repeatDelay: 1,
              ease: "easeInOut",
            }}
          >
            <animateMotion
              dur="1.8s"
              begin={`${i * 0.5}s`}
              repeatCount="indefinite"
              path={pathD}
            />
          </motion.rect>

          {/* Secondary packet (staggered) */}
          <motion.rect
            width="8"
            height="3"
            fill="#FE5038"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.6, 0.6, 0] }}
            transition={{
              duration: 1.8,
              delay: i * 0.5 + 1,
              repeat: Infinity,
              repeatDelay: 1,
              ease: "easeInOut",
            }}
          >
            <animateMotion
              dur="1.8s"
              begin={`${i * 0.5 + 1}s`}
              repeatCount="indefinite"
              path={pathD}
            />
          </motion.rect>
        </g>
      ))}

      {/* Flow boxes */}
      {boxes.map((box, i) => (
        <g key={box.label}>
          <rect
            x={box.x}
            y="20"
            width="100"
            height="80"
            fill="white"
            stroke={i === 2 ? "#FE5038" : "#E5E7EB"}
            strokeWidth={i === 2 ? "1.5" : "1"}
          />
          {/* Active indicator */}
          <motion.rect
            x={box.x + 42}
            y="28"
            width={16}
            height={4}
            fill={i === 2 ? "#FE5038" : "#0F1115"}
            animate={{
              opacity: [0.15, 0.5, 0.15],
            }}
            transition={{
              duration: 2,
              delay: i * 0.3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <text
            x={box.x + 50}
            y="55"
            textAnchor="middle"
            className="text-[13px] font-semibold"
            fill="#0F1115"
          >
            {box.label}
          </text>
          <text
            x={box.x + 50}
            y="75"
            textAnchor="middle"
            className="text-[12px] font-mono"
            fill="#5B616E"
          >
            {box.sub}
          </text>
        </g>
      ))}
    </svg>
  );
}
