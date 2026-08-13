import { motion } from "motion/react";

export default function AnimatedLettersBackground() {
  return (
    <div className="fixed inset-0 -z-10 bg-[#080808] overflow-hidden pointer-events-none select-none">
      {/* Matte black ambient glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(0,255,102,0.15),transparent_65%)]" />

      {/* Floating Green Glowing G */}
      <motion.div
        className="absolute left-[3vw] top-[8vh] text-[32vw] font-extrabold leading-none text-[#00ff66] opacity-70 select-none pointer-events-none"
        style={{
          textShadow: "0 0 30px #00ff66, 0 0 70px #00ff66, 0 0 130px #00ff66, 0 0 200px rgba(0,255,102,0.8)",
          fontFamily: "var(--font-sans)",
        }}
        animate={{
          y: [-60, 60, -60],
          scale: [1, 1.06, 1],
          rotate: [-2, 2, -2],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        G
      </motion.div>

      {/* Floating Green Glowing C */}
      <motion.div
        className="absolute right-[3vw] bottom-[8vh] text-[32vw] font-extrabold leading-none text-[#00ff66] opacity-70 select-none pointer-events-none"
        style={{
          textShadow: "0 0 30px #00ff66, 0 0 70px #00ff66, 0 0 130px #00ff66, 0 0 200px rgba(0,255,102,0.8)",
          fontFamily: "var(--font-sans)",
        }}
        animate={{
          y: [60, -60, 60],
          scale: [1, 1.06, 1],
          rotate: [2, -2, 2],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        C
      </motion.div>

      {/* Subtle vignette layer to maintain dark matte center */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,#080808_85%)]" />
    </div>
  );
}
