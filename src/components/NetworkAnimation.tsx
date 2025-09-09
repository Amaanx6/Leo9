import React from 'react';
import { motion } from 'framer-motion';

const NetworkAnimation: React.FC = () => {
  const nodes = [
    { x: 100, y: 60, color: 'red', size: 8 },
    { x: 180, y: 40, color: 'purple', size: 6 },
    { x: 250, y: 80, color: 'blue', size: 10 },
    { x: 320, y: 120, color: 'red', size: 7 },
    { x: 380, y: 60, color: 'blue', size: 9 },
    { x: 450, y: 100, color: 'purple', size: 5 },
    { x: 520, y: 140, color: 'blue', size: 8 },
    { x: 140, y: 140, color: 'black', size: 6 },
    { x: 200, y: 160, color: 'black', size: 7 },
    { x: 280, y: 200, color: 'red', size: 6 },
    { x: 360, y: 220, color: 'purple', size: 8 },
    { x: 440, y: 180, color: 'black', size: 5 },
    { x: 120, y: 220, color: 'red', size: 7 },
    { x: 160, y: 280, color: 'purple', size: 6 },
    { x: 240, y: 300, color: 'blue', size: 9 },
    { x: 320, y: 340, color: 'red', size: 5 },
    { x: 400, y: 320, color: 'purple', size: 7 },
    { x: 480, y: 280, color: 'blue', size: 8 },
    { x: 520, y: 240, color: 'black', size: 6 },
  ];

  const connections = [
    { from: 0, to: 1 }, { from: 1, to: 2 }, { from: 2, to: 3 },
    { from: 3, to: 4 }, { from: 4, to: 5 }, { from: 5, to: 6 },
    { from: 0, to: 7 }, { from: 7, to: 8 }, { from: 8, to: 9 },
    { from: 9, to: 10 }, { from: 10, to: 11 }, { from: 11, to: 6 },
    { from: 7, to: 12 }, { from: 12, to: 13 }, { from: 13, to: 14 },
    { from: 14, to: 15 }, { from: 15, to: 16 }, { from: 16, to: 17 },
    { from: 17, to: 18 }, { from: 2, to: 8 }, { from: 4, to: 11 },
    { from: 9, to: 16 }, { from: 1, to: 5 }, { from: 3, to: 10 },
  ];

  const getNodeColor = (color: string, isDark: boolean = false) => {
    const colors = {
      red: isDark ? '#ef4444' : '#ef4444',
      blue: isDark ? '#3b82f6' : '#3b82f6',
      purple: isDark ? '#8b5cf6' : '#8b5cf6',
      black: isDark ? '#ffffff' : '#000000',
    };
    return colors[color as keyof typeof colors] || colors.black;
  };

  return (
    <div className="relative w-full h-96 overflow-hidden">
      <svg viewBox="0 0 600 400" className="w-full h-full">
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge> 
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Connections */}
        {connections.map((connection, index) => {
          const fromNode = nodes[connection.from];
          const toNode = nodes[connection.to];
          
          return (
            <motion.line
              key={index}
              x1={fromNode.x}
              y1={fromNode.y}
              x2={toNode.x}
              y2={toNode.y}
              stroke="currentColor"
              strokeWidth="1"
              strokeDasharray="5,5"
              className="text-gray-300 dark:text-gray-600"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{
                duration: 2,
                delay: index * 0.1,
                repeat: Infinity,
                repeatType: "loop",
                repeatDelay: 5,
              }}
            />
          );
        })}

        {/* Nodes */}
        {nodes.map((node, index) => (
          <motion.circle
            key={index}
            cx={node.x}
            cy={node.y}
            r={node.size}
            fill={getNodeColor(node.color)}
            filter="url(#glow)"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ 
              scale: [0, 1.2, 1],
              opacity: 1,
            }}
            transition={{
              duration: 0.6,
              delay: index * 0.05,
              repeat: Infinity,
              repeatType: "loop",
              repeatDelay: 3,
            }}
          />
        ))}

        {/* Animated pulse rings */}
        {nodes.slice(0, 6).map((node, index) => (
          <motion.circle
            key={`pulse-${index}`}
            cx={node.x}
            cy={node.y}
            r={node.size}
            fill="none"
            stroke={getNodeColor(node.color)}
            strokeWidth="2"
            opacity={0.5}
            animate={{
              r: [node.size, node.size + 20],
              opacity: [0.5, 0],
            }}
            transition={{
              duration: 2,
              delay: index * 0.3,
              repeat: Infinity,
              repeatType: "loop",
            }}
          />
        ))}
      </svg>
    </div>
  );
};

export default NetworkAnimation;