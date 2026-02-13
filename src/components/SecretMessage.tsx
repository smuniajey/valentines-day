import { motion } from "framer-motion";
import { useState, useEffect } from "react";

const lines = [
  "Every line of love story here was written for you.",
  "And I would write a million more.",
];

const SecretMessage = () => {
  const [displayedLines, setDisplayedLines] = useState<string[]>([]);
  const [currentLine, setCurrentLine] = useState(0);
  const [currentChar, setCurrentChar] = useState(0);
  const [started, setStarted] = useState(false);

  return (
    <section className="py-20 md:py-32 flex items-center justify-center relative">
      <div className="absolute inset-0" style={{ background: "var(--gradient-pink-glow)" }} />

      <motion.div
        className="text-center px-6 relative z-10"
        onViewportEnter={() => setStarted(true)}
        viewport={{ once: true }}
      >
        {started && (
          <TypewriterText lines={lines} />
        )}
      </motion.div>
    </section>
  );
};

const TypewriterText = ({ lines }: { lines: string[] }) => {
  const [displayed, setDisplayed] = useState("");
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [allLines, setAllLines] = useState<string[]>([]);

  useEffect(() => {
    if (lineIndex >= lines.length) return;

    if (charIndex < lines[lineIndex].length) {
      const timeout = setTimeout(() => {
        setDisplayed((prev) => prev + lines[lineIndex][charIndex]);
        setCharIndex((c) => c + 1);
      }, 50);
      return () => clearTimeout(timeout);
    } else {
      const timeout = setTimeout(() => {
        setAllLines((prev) => [...prev, displayed]);
        setDisplayed("");
        setCharIndex(0);
        setLineIndex((l) => l + 1);
      }, 800);
      return () => clearTimeout(timeout);
    }
  }, [charIndex, lineIndex, lines, displayed]);

  return (
    <div className="space-y-6">
      {allLines.map((line, i) => (
        <motion.p
          key={i}
          className="font-cursive text-2xl md:text-4xl text-foreground glow-text"
          initial={{ opacity: 0.7 }}
          animate={{ opacity: 1 }}
        >
          {line}
        </motion.p>
      ))}
      {lineIndex < lines.length && (
        <p className="font-cursive text-2xl md:text-4xl text-foreground glow-text">
          {displayed}
          <span className="inline-block w-0.5 h-8 bg-romantic-pink ml-1 animate-pulse" />
        </p>
      )}
      {lineIndex >= lines.length && (
        <motion.div
          className="h-1 w-48 mx-auto mt-8 rounded-full"
          style={{
            background: "linear-gradient(90deg, transparent, hsl(340 80% 60%), transparent)",
          }}
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: [0, 1, 0.6, 1] }}
          transition={{ duration: 1.5, opacity: { duration: 2, repeat: Infinity } }}
        />
      )}
    </div>
  );
};

export default SecretMessage;
