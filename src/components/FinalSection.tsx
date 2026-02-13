import { motion } from "framer-motion";

const FinalSection = () => {
  return (
    <section className="py-20 md:py-32 min-h-[60vh] flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0" style={{ background: "var(--gradient-pink-glow)" }} />

      {/* Floating hearts */}
      {Array.from({ length: 10 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-romantic-pink/20 text-4xl pointer-events-none"
          style={{ left: `${Math.random() * 100}%`, bottom: "-10%" }}
          animate={{
            y: [0, -800],
            opacity: [0.6, 0],
            rotate: [0, Math.random() > 0.5 ? 30 : -30],
          }}
          transition={{
            duration: Math.random() * 5 + 5,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: "easeOut",
          }}
        >
          ♥
        </motion.div>
      ))}

      <motion.div
        className="text-center px-6 relative z-10"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2 }}
      >
        <p className="font-cursive text-2xl md:text-4xl text-foreground glow-text leading-relaxed max-w-3xl mx-auto">
          "You are my favorite notification, my favorite hello,
          <br />
          and my hardest goodbye."
        </p>

        <motion.div
          className="mt-12 text-5xl"
          animate={{ scale: [1, 1.15, 1], rotate: [0, 5, -5, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          💕
        </motion.div>
      </motion.div>
    </section>
  );
};

export default FinalSection;
