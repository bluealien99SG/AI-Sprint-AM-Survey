import React, { useEffect, useState } from "react";
import { motion } from "motion/react";

interface Particle {
  id: number;
  color: string;
  size: number;
  shape: "rect" | "circle" | "sparkle";
  startX: number;
  startY: number;
  keyframesX: number[];
  keyframesY: number[];
  keyframesRotate: number[];
  duration: number;
  delay: number;
}

const COLORS = [
  "#FFD200", // Strategic Yellow
  "#37B6FF", // GovTech Blue
  "#011E41", // Deep Navy
  "#EF4444", // Energy Red
  "#10B981", // Success Green
  "#EC4899", // Magenta Spark
  "#F97316", // Bright Orange
  "#8B5CF6", // Purple Vibe
];

export function CelebrationConfetti() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const generateParticles = () => {
      const list: Particle[] = [];
      const particleCount = 75; // Optimal count to look spectacular without hurting performance

      for (let i = 0; i < particleCount; i++) {
        const id = i;
        const color = COLORS[Math.floor(Math.random() * COLORS.length)];
        const size = Math.floor(Math.random() * 12) + 6; // 6px to 18px
        const shapeRand = Math.random();
        const shape = shapeRand < 0.4 ? "rect" : shapeRand < 0.7 ? "circle" : "sparkle";

        // Determine if launching from left side or right side of screen
        const fromLeft = Math.random() > 0.5;
        const startX = fromLeft ? -20 : window.innerWidth + 20;
        const startY = window.innerHeight * 0.85;

        // Custom trajectories
        const peakY = window.innerHeight * (0.15 + Math.random() * 0.4); // how high it flies (upwards)
        const targetX = fromLeft
          ? window.innerWidth * (0.2 + Math.random() * 0.5)
          : window.innerWidth * (0.3 + Math.random() * 0.5);

        // Drift values
        const driftX = targetX + (Math.random() * 160 - 80);

        // Timings
        const duration = 2.2 + Math.random() * 1.8; // 2.2s to 4.0s
        const delay = Math.random() * 0.7; // slightly staggered entry

        list.push({
          id,
          color,
          size,
          shape,
          startX,
          startY,
          keyframesX: [startX, targetX, driftX],
          keyframesY: [startY, peakY, window.innerHeight + 50],
          keyframesRotate: [0, Math.random() * 360, Math.random() * 1080 - 540],
          duration,
          delay,
        });
      }

      // Add central sparkles that pop outwards
      for (let j = 0; j < 25; j++) {
        const id = 1000 + j;
        const color = ["#FFD200", "#FFFFFF", "#37B6FF", "#EAB308"][Math.floor(Math.random() * 4)];
        const size = Math.floor(Math.random() * 10) + 8; // 8px to 18px
        const shape = "sparkle";
        const startX = window.innerWidth / 2;
        const startY = window.innerHeight * 0.45; // Center height area

        // Radial explosion
        const angle = Math.random() * Math.PI * 2;
        const distance = 80 + Math.random() * 220;
        const targetX = startX + Math.cos(angle) * distance;
        const targetY = startY + Math.sin(angle) * distance;

        // Fall down afterwards
        const finalX = targetX + (Math.random() * 60 - 30);
        const finalY = window.innerHeight + 50;

        const duration = 1.8 + Math.random() * 1.2;
        const delay = Math.random() * 0.3; // fast starting burst

        list.push({
          id,
          color,
          size,
          shape,
          startX,
          startY,
          keyframesX: [startX, targetX, finalX],
          keyframesY: [startY, targetY, finalY],
          keyframesRotate: [0, Math.random() * 180, Math.random() * 720 - 360],
          duration,
          delay,
        });
      }

      setParticles(list);
    };

    generateParticles();

    // Re-generate particles if window resizes to match screen dimensions
    const handleResize = () => {
      // Just let existing particles handle, but avoids layout breakages
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden">
      {particles.map((p) => {
        const style: React.CSSProperties = {
          position: "absolute",
          width: p.shape === "rect" ? `${p.size * 1.5}px` : `${p.size}px`,
          height: `${p.size}px`,
          backgroundColor: p.shape !== "sparkle" ? p.color : "transparent",
          borderRadius: p.shape === "circle" ? "50%" : p.shape === "rect" ? "3px" : "0",
        };

        return (
          <motion.div
            key={p.id}
            style={style}
            initial={{ opacity: 1, x: p.startX, y: p.startY }}
            animate={{
              x: p.keyframesX,
              y: p.keyframesY,
              rotate: p.keyframesRotate,
              opacity: [1, 1, 1, 0.8, 0],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              ease: "easeOut",
            }}
          >
            {p.shape === "sparkle" && (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                style={{ width: "100%", height: "100%", color: p.color }}
              >
                <path
                  d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z"
                  fill="currentColor"
                />
              </svg>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}
