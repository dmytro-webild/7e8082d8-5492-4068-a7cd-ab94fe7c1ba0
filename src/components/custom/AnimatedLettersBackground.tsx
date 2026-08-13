import { motion } from "motion/react";

export default function AnimatedLettersBackground() {
  return (
    <div className="fixed inset-0 -z-10 bg-[#0a0a0a] overflow-hidden pointer-events-none select-none">
      {/* Matte black ambient gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,255,102,0.12),transparent_70%)]" />

      {/* Floating Green Glowing G */}
      <motion.div
        className="absolute left-[5vw] top-[10vh] text-[30vw] font-black leading-none text-[#00ff66] opacity-25 pointer-events-none select-none"
        style={{
          textShadow: "0 0 20px #00ff66, 0 0 50px #00ff66, 0 0 100px rgba(0, 255, 102, 0.8)",
          fontFamily: "var(--font-sans)",
        }}
        animate={{
          y: [-40, 40, -40],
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
        className="absolute right-[5vw] bottom-[10vh] text-[30vw] font-black leading-none text-[#00ff66] opacity-25 pointer-events-none select-none"
        style={{
          textShadow: "0 0 20px #00ff66, 0 0 50px #00ff66, 0 0 100px rgba(0, 255, 102, 0.8)",
          fontFamily: "var(--font-sans)",
        }}
        animate={{
          y: [40, -40, 40],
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

      {/* Green Glowing Banner - Gastineau Coding across background */}
      <div className="absolute top-[45%] -left-[10%] -right-[10%] -rotate-3 bg-[#00ff66]/10 border-y border-[#00ff66]/30 py-4 backdrop-blur-xs flex whitespace-nowrap overflow-hidden opacity-90 shadow-[0_0_30px_rgba(0,255,102,0.15)]">
        <motion.div
          className="flex gap-12 text-[#00ff66] font-black text-2xl md:text-5xl tracking-wider uppercase"
          style={{
            textShadow: "0 0 15px #00ff66, 0 0 30px rgba(0, 255, 102, 0.8)",
          }}
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        >
          {Array.from({ length: 12 }).map((_, i) => (
            <span key={i} className="flex items-center gap-12">
              <span>Gastineau Coding</span>
              <span className="text-xl text-[#00ff66] opacity-70">✦</span>
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
