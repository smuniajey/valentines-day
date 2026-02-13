import { motion, AnimatePresence } from "framer-motion";
import { useState, useCallback } from "react";

const ProposalSection = () => {
  const [answered, setAnswered] = useState(false);
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [noAttempts, setNoAttempts] = useState(0);
  const [showHearts, setShowHearts] = useState(false);
  const [confetti, setConfetti] = useState<Array<{ id: number; x: number; color: string; delay: number }>>([]);

  const handleYes = () => {
    setAnswered(true);
    setShowHearts(true);
    // Generate confetti
    setConfetti(
      Array.from({ length: 50 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        color: ["#ffb6c1", "#ff6b8a", "#ff1744", "#e91e63", "#f48fb1", "#ffffff"][Math.floor(Math.random() * 6)],
        delay: Math.random() * 1.5,
      }))
    );
  };

  const handleNoHover = useCallback(() => {
    setNoAttempts((prev) => prev + 1);
    const maxOffset = 250;
    setNoPos({
      x: (Math.random() - 0.5) * maxOffset * 2,
      y: (Math.random() - 0.5) * maxOffset * 2,
    });
  }, []);

  return (
    <section className="py-20 md:py-32 min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Celebration background */}
      <AnimatePresence>
        {answered && (
          <motion.div
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{ background: "var(--gradient-celebration)" }}
            transition={{ duration: 2 }}
          />
        )}
      </AnimatePresence>

      {/* Confetti */}
      {confetti.map((c) => (
        <motion.div
          key={c.id}
          className="absolute top-0 w-3 h-3 rounded-full"
          style={{ left: `${c.x}%`, backgroundColor: c.color }}
          initial={{ y: -20 }}
          animate={{ y: "110vh", rotate: 720, opacity: [1, 1, 0] }}
          transition={{ duration: 3, delay: c.delay, ease: "linear" }}
        />
      ))}

      {/* Raining hearts */}
      {showHearts &&
        Array.from({ length: 25 }).map((_, i) => (
          <motion.div
            key={`heart-${i}`}
            className="absolute text-2xl pointer-events-none"
            style={{ left: `${Math.random() * 100}%` }}
            initial={{ y: -50 }}
            animate={{ y: "110vh", rotate: [0, 30, -30, 0] }}
            transition={{
              duration: Math.random() * 3 + 3,
              delay: Math.random() * 3,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            ❤️
          </motion.div>
        ))}

      <div className="relative z-10 text-center px-6">
        <AnimatePresence mode="wait">
          {!answered ? (
            <motion.div
              key="question"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              transition={{ duration: 0.6 }}
            >
              <motion.h2
                className="font-display text-4xl md:text-6xl lg:text-7xl text-foreground glow-text mb-12"
                animate={{ scale: [1, 1.02, 1] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                Will You Be My Valentine?
              </motion.h2>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-6 relative min-h-[120px]">
                {/* YES button */}
                <motion.button
                  onClick={handleYes}
                  className="px-12 py-4 rounded-2xl font-display text-xl text-primary-foreground animate-pulse-glow cursor-pointer"
                  style={{ background: "var(--gradient-button-yes)" }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  YES 💖
                </motion.button>

                {/* NO button */}
                <motion.button
                  onMouseEnter={handleNoHover}
                  onTouchStart={handleNoHover}
                  className="px-12 py-4 rounded-2xl font-display text-xl border border-muted-foreground/30 text-muted-foreground cursor-pointer"
                  animate={{
                    x: noPos.x,
                    y: noPos.y,
                    rotate: noAttempts * 15,
                  }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  NO 🙃
                </motion.button>
              </div>

              {/* Funny messages */}
              <AnimatePresence>
                {noAttempts >= 1 && noAttempts < 5 && (
                  <motion.p
                    className="mt-8 font-cursive text-xl text-romantic-pink"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                  >
                    Nice try 😜
                  </motion.p>
                )}
                {noAttempts >= 5 && (
                  <motion.p
                    className="mt-8 font-cursive text-xl text-romantic-pink"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    You don't really mean that… do you? 🥺
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div
              key="answer"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, type: "spring" }}
              className="space-y-6"
            >
              <motion.div
                className="text-8xl md:text-9xl"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                ❤️
              </motion.div>
              <h2 className="font-display text-3xl md:text-5xl text-foreground glow-text">
                Best decision ever ❤️
              </h2>
              <p className="font-cursive text-xl md:text-2xl text-romantic-pink">
                You just made me the happiest person alive.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default ProposalSection;
