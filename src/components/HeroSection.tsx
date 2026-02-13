import { motion } from "framer-motion";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      <div className="absolute inset-0 gradient-hero-bg opacity-60" />
      <div
        className="absolute inset-0"
        style={{ background: "var(--gradient-pink-glow)" }}
      />

      {/* Animated Heart */}
      <motion.div
        className="absolute text-romantic-pink drop-shadow-2xl"
        animate={{
          y: [0, -15, 0],
          rotateY: [0, 360],
          scale: [1, 1.05, 1],
        }}
        transition={{
          y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
          rotateY: { duration: 8, repeat: Infinity, ease: "linear" },
          scale: { duration: 3, repeat: Infinity, ease: "easeInOut" },
        }}
        style={{
          filter: "drop-shadow(0 0 40px hsl(340 80% 60% / 0.6))",
          fontSize: "8rem",
        }}
      >
        ❤️
      </motion.div>

      {/* Text Content */}
      <div className="relative z-20 text-center px-6 mt-32">
        <motion.h1
          className="font-cursive text-4xl md:text-6xl lg:text-7xl text-foreground glow-text mb-6"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.5 }}
        >
          From the day I met you…
          <br />
          everything changed ❤️
        </motion.h1>

        <motion.p
          className="font-display text-xl md:text-2xl text-muted-foreground"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
        >
          This is our story.
        </motion.p>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        <span className="text-sm text-muted-foreground font-body tracking-widest uppercase">
          Scroll to begin
        </span>
        <motion.div
          className="w-5 h-8 border-2 border-romantic-pink/50 rounded-full flex items-start justify-center p-1"
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-1.5 h-1.5 rounded-full bg-romantic-pink animate-scroll-bounce" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
