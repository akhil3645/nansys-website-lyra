"use client";

import { motion } from "framer-motion";

/**
 * A looping data-pipeline animation for the hero section.
 * Isometric-inspired wireframe nodes connected by paths,
 * with data packets flowing through them continuously.
 */

const nodes = [
  // Left column (inputs)
  { x: 60, y: 80, label: "SRC" },
  { x: 60, y: 180, label: "API" },
  { x: 60, y: 280, label: "DB" },
  { x: 60, y: 380, label: "ERP" },
  // Middle column (processing)
  { x: 220, y: 130, label: "" },
  { x: 220, y: 280, label: "" },
  // Central hub
  { x: 380, y: 200, label: "ENGINE" },
  // Right column (outputs)
  { x: 540, y: 100, label: "RPT" },
  { x: 540, y: 200, label: "API" },
  { x: 540, y: 300, label: "DWH" },
];

// Connection paths: [fromIndex, toIndex]
const connections = [
  [0, 4], [1, 4], [2, 5], [3, 5],
  [4, 6], [5, 6],
  [6, 7], [6, 8], [6, 9],
];

function getPath(from: typeof nodes[0], to: typeof nodes[0]) {
  const midX = (from.x + to.x) / 2;
  return `M ${from.x} ${from.y} C ${midX} ${from.y}, ${midX} ${to.y}, ${to.x} ${to.y}`;
}

export default function DataPipelineAnimation() {
  return (
    <div className="w-full h-full relative">
      <svg
        viewBox="0 0 600 460"
        className="w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Connection lines */}
        {connections.map(([fi, ti], i) => {
          const from = nodes[fi];
          const to = nodes[ti];
          const pathD = getPath(from, to);
          return (
            <g key={`conn-${i}`}>
              {/* Static path */}
              <path
                d={pathD}
                fill="none"
                stroke="#E5E7EB"
                strokeWidth="1"
              />
              {/* Animated data packet */}
              <motion.circle
                r="4"
                fill="#FE5038"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 1, 0] }}
                transition={{
                  duration: 2.5,
                  delay: i * 0.3,
                  repeat: Infinity,
                  repeatDelay: 1,
                  ease: "easeInOut",
                }}
              >
                <animateMotion
                  dur={`${2.5}s`}
                  begin={`${i * 0.3}s`}
                  repeatCount="indefinite"
                  path={pathD}
                />
              </motion.circle>
            </g>
          );
        })}

        {/* Node boxes */}
        {nodes.map((node, i) => {
          const isHub = i === 6;
          const size = isHub ? 56 : 36;
          return (
            <g key={`node-${i}`}>
              {/* Outer box */}
              <motion.rect
                x={node.x - size / 2}
                y={node.y - size / 2}
                width={size}
                height={size}
                fill="white"
                stroke={isHub ? "#FE5038" : "#E5E7EB"}
                strokeWidth={isHub ? 2 : 1}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{
                  duration: 0.4,
                  delay: 0.3 + i * 0.08,
                  ease: "easeOut",
                }}
              />
              {/* Inner indicator */}
              {isHub ? (
                <motion.rect
                  x={node.x - 8}
                  y={node.y - 8}
                  width={16}
                  height={16}
                  fill="#FE5038"
                  animate={{
                    opacity: [0.4, 1, 0.4],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              ) : (
                <rect
                  x={node.x - 4}
                  y={node.y - 4}
                  width={8}
                  height={8}
                  fill={i < 4 ? "#0F1115" : "#5B616E"}
                  opacity={0.15}
                />
              )}
              {/* Label */}
              {node.label && (
                <text
                  x={node.x}
                  y={isHub ? node.y + size / 2 + 16 : node.y + size / 2 + 14}
                  textAnchor="middle"
                  className="text-[12px] font-mono"
                  fill="#5B616E"
                >
                  {node.label}
                </text>
              )}
            </g>
          );
        })}

        {/* Column labels */}
        <text x="60" y="30" textAnchor="middle" className="text-[12px] font-mono font-medium" fill="#0F1115" opacity="0.3">
          INPUTS
        </text>
        <text x="220" y="30" textAnchor="middle" className="text-[12px] font-mono font-medium" fill="#0F1115" opacity="0.3">
          AGGREGATE
        </text>
        <text x="380" y="30" textAnchor="middle" className="text-[12px] font-mono font-medium" fill="#0F1115" opacity="0.3">
          COMPUTE
        </text>
        <text x="540" y="30" textAnchor="middle" className="text-[12px] font-mono font-medium" fill="#0F1115" opacity="0.3">
          OUTPUTS
        </text>

        {/* Horizontal guide lines */}
        <line x1="0" y1="50" x2="600" y2="50" stroke="#E5E7EB" strokeWidth="0.5" strokeDasharray="4 4" />
        <line x1="0" y1="430" x2="600" y2="430" stroke="#E5E7EB" strokeWidth="0.5" strokeDasharray="4 4" />

        {/* Vertical column separators */}
        {[140, 300, 460].map((x) => (
          <line key={x} x1={x} y1="50" x2={x} y2="430" stroke="#E5E7EB" strokeWidth="0.5" strokeDasharray="2 6" />
        ))}
      </svg>
    </div>
  );
}
