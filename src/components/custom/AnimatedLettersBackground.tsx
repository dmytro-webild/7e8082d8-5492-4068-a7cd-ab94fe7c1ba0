import { motion } from "motion/react";

export default function AnimatedLettersBackground() {
  return (
    <div className="fixed inset-0 -z-10 bg-[#0a0a0a] overflow-hidden pointer-events-none select-none">
      {/* Soft ambient background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,255,102,0.06),transparent_70%)]" />

      {/* Glowing Green G */}
      <motion.div
        className="absolute left-[5%] top-[15%] text-[28vw] font-black leading-none text-[#00ff66] opacity-30 select-none pointer-events-none"
        style={{
          textShadow: "0 0 35px #00ff66, 0 0 80px #00ff66, 0 0 140px rgba(0,255,102,0.7)",
          fontFamily: "var(--font-sans)",
        }}
        animate={{
          y: [-50, 60, -50],
          scale: [1, 1.04, 1],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        G
      </motion.div>

      {/* Glowing Green C */}
      <motion.div
        className="absolute right-[5%] bottom-[15%] text-[28vw] font-black leading-none text-[#00ff66] opacity-30 select-none pointer-events-none"
        style={{
          textShadow: "0 0 35px #00ff66, 0 0 80px #00ff66, 0 0 140px rgba(0,255,102,0.7)",
          fontFamily: "var(--font-sans)",
        }}
        animate={{
          y: [60, -50, 60],
          scale: [1, 1.04, 1],
        }}
        transition={{
          duration: 11,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        C
      </motion.div>

      {/* Matte vignette finish */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,#0a0a0a_90%)]" />
    </div>
  );
}
