import { motion } from "motion/react";

export default function AnimatedLettersBackground() {
  return (
    <div className="fixed inset-0 -z-10 bg-[#0a0a0a] overflow-hidden pointer-events-none select-none">
      {/* Matte black ambient gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,255,102,0.12),transparent_70%)]" />

      {/* Floating Green Glowing G */}
      <motion.div
        className="absolute left-[5vw] top-[15vh] text-[35vw] font-black leading-none text-[#00ff66] pointer-events-none select-none"
        style={{
          textShadow: "0 0 20px #00ff66, 0 0 50px #00ff66, 0 0 100px rgba(0, 255, 102, 0.8)",
          fontFamily: "var(--font-sans)",
        }}
        animate={{
          y: [-50, 50, -50],
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        G
      </motion.div>

      {/* Floating Green Glowing C */}
      <motion.div
        className="absolute right-[5vw] bottom-[15vh] text-[35vw] font-black leading-none text-[#00ff66] pointer-events-none select-none"
        style={{
          textShadow: "0 0 20px #00ff66, 0 0 50px #00ff66, 0 0 100px rgba(0, 255, 102, 0.8)",
          fontFamily: "var(--font-sans)",
        }}
        animate={{
          y: [50, -50, 50],
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 11,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        C
      </motion.div>
    </div>
  );
}
