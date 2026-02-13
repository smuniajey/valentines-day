import { motion } from "framer-motion";
import { useState } from "react";

import memory1 from "@/assets/memory-1.mp4";
import memory2 from "@/assets/memory-2.jpeg";
import memory3 from "@/assets/memory-3.jpeg";
import memory4 from "@/assets/memory-4.mp4";
import memory5 from "@/assets/memory-5.jpeg";
import memory6 from "@/assets/memory-6.jpeg";

const photos = [
  { src: memory1, type: "video", rotation: -3, caption: "" },
  { src: memory2, type: "image", rotation: 2, caption: "" },
  { src: memory3, type: "image", rotation: -2, caption: "" },
  { src: memory4, type: "video", rotation: 4, caption: "" },
  { src: memory5, type: "image", rotation: -1, caption: "" },
  { src: memory6, type: "image", rotation: 3, caption: "" },
];

const PolaroidCard = ({ photo, index }: { photo: typeof photos[0]; index: number }) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -10;
    setMousePos({ x, y });
  };

  return (
    <motion.div
      className="bg-foreground/90 p-3 pb-12 rounded-sm shadow-2xl cursor-pointer relative group"
      style={{
        rotate: photo.rotation,
        transformStyle: "preserve-3d",
      }}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{
        scale: 1.08,
        rotateX: mousePos.y,
        rotateY: mousePos.x,
        boxShadow: "0 20px 60px hsl(340 80% 50% / 0.25)",
        zIndex: 10,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setMousePos({ x: 0, y: 0 })}
    >
      {photo.type === "video" ? (
        <video
          src={photo.src}
          className="w-48 h-48 md:w-56 md:h-56 object-cover"
          controls
          loop
          muted
        />
      ) : (
        <img
          src={photo.src}
          alt={photo.caption}
          className="w-48 h-48 md:w-56 md:h-56 object-cover"
        />
      )}
      <p className="absolute bottom-3 left-0 right-0 text-center font-cursive text-sm text-background/80">
        {photo.caption}
      </p>
      {/* Pink glow on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-sm pointer-events-none"
        style={{ boxShadow: "inset 0 0 30px hsl(340 80% 60% / 0.15)" }}
      />
    </motion.div>
  );
};

const MemoryGallery = () => {
  return (
    <section className="py-20 md:py-32 relative overflow-hidden">
      {/* Bokeh background */}
      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 15 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-romantic-pink/10 animate-float"
            style={{
              width: Math.random() * 100 + 30,
              height: Math.random() * 100 + 30,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDuration: `${Math.random() * 6 + 4}s`,
              animationDelay: `${Math.random() * 3}s`,
              filter: "blur(30px)",
            }}
          />
        ))}
      </div>

      <motion.h2
        className="font-cursive text-3xl md:text-5xl text-center text-foreground glow-text mb-16 px-6 relative z-10"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        Our Memories
      </motion.h2>

      <div className="relative z-10 flex flex-wrap justify-center gap-8 md:gap-12 px-6 max-w-5xl mx-auto">
        {photos.map((photo, i) => (
          <PolaroidCard key={i} photo={photo} index={i} />
        ))}
      </div>
    </section>
  );
};

export default MemoryGallery;
