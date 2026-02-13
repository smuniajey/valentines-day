import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const EasterEgg = () => {
  const [typed, setTyped] = useState("");
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      setTyped((prev) => {
        const next = (prev + e.key).slice(-4).toUpperCase();
        if (next === "LOVE") {
          setShow(true);
          setTimeout(() => setShow(false), 4000);
        }
        return next;
      });
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.p
            className="font-cursive text-3xl md:text-5xl text-foreground glow-text text-center px-6"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 1.5, opacity: 0 }}
            transition={{ type: "spring" }}
          >
            I love you more than words can code ❤️
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default EasterEgg;
