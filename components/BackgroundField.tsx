"use client";

import { motion } from "motion/react";

export function BackgroundField() {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Dot grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle, var(--border) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
          maskImage:
            "radial-gradient(ellipse 60% 50% at 50% 40%, black 0%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 60% 50% at 50% 40%, black 0%, transparent 75%)",
          opacity: 0.6,
        }}
      />

      {/* Drifting orange glow */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: "640px",
          height: "640px",
          left: "50%",
          top: "20%",
          marginLeft: "-320px",
          background:
            "radial-gradient(circle, rgba(255,128,0,0.16) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
        animate={{
          x: [0, 60, -40, 0],
          y: [0, 40, 20, 0],
          scale: [1, 1.08, 0.96, 1],
        }}
        transition={{
          duration: 24,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Second smaller glow, offset timing */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: "420px",
          height: "420px",
          left: "65%",
          top: "45%",
          marginLeft: "-210px",
          background:
            "radial-gradient(circle, rgba(255,128,0,0.10) 0%, transparent 70%)",
          filter: "blur(50px)",
        }}
        animate={{
          x: [0, -50, 30, 0],
          y: [0, -30, 10, 0],
        }}
        transition={{
          duration: 28,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
      />
    </div>
  );
}
