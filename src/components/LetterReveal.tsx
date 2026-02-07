"use client";

import { motion } from "framer-motion";

export default function LetterReveal({
  text,
  className = "",
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  // Total time for all letters to finish revealing
  const revealDone = delay + text.length * 0.12 + 0.7;

  return (
    <motion.span
      className={className}
      // After reveal completes, start a heartbeat pulse on the whole name
      animate={{
        opacity: [0.45, 1, 1, 0.45],
        filter: [
          "drop-shadow(0 0 8px rgba(255,100,150,0.2))",
          "drop-shadow(0 0 35px rgba(255,80,130,0.9))",
          "drop-shadow(0 0 20px rgba(255,100,150,0.5))",
          "drop-shadow(0 0 8px rgba(255,100,150,0.2))",
        ],
        scale: [1, 1.03, 1, 0.98, 1],
      }}
      transition={{
        delay: revealDone,
        duration: 2.2,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      {text.split("").map((char, i) => (
        <motion.span
          key={i}
          initial={{
            opacity: 0,
            y: 30,
            scale: 0.5,
            filter: "blur(8px)",
          }}
          animate={{
            opacity: 1,
            y: 0,
            scale: 1,
            filter: "blur(0px)",
            textShadow: [
              "0 0 0px rgba(255,150,180,0)",
              "0 0 30px rgba(255,100,150,0.8)",
              "0 0 10px rgba(255,100,150,0.3)",
            ],
          }}
          transition={{
            delay: delay + i * 0.12,
            duration: 0.7,
            ease: "easeOut",
            textShadow: {
              delay: delay + i * 0.12 + 0.3,
              duration: 1,
            },
          }}
          className="inline-block"
          style={{ whiteSpace: char === " " ? "pre" : undefined }}
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </motion.span>
  );
}
