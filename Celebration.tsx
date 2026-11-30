import { motion } from "framer-motion";
import { useMemo } from "react";

const Heart = ({ size, color }: { size: number; color: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
    <path
      d="M12 21s-7.5-4.6-9.5-9.3C1.1 8.3 3.2 4.5 7 4.5c2.1 0 3.6 1.2 5 3 1.4-1.8 2.9-3 5-3 3.8 0 5.9 3.8 4.5 7.2C19.5 16.4 12 21 12 21z"
      fill={color}
    />
  </svg>
);

/** A soft, delicate celebration: a light bloom, a few rising hearts, and drifting specks. */
export function Celebration() {
  const hearts = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => ({
        id: i,
        left: 6 + Math.random() * 88,
        size: 10 + Math.random() * 14,
        delay: Math.random() * 2.2,
        duration: 6 + Math.random() * 4,
        drift: (Math.random() - 0.5) * 80,
        color: ["#d9aaa3", "#b9767a", "#ecd3cd", "#6e2233"][i % 4],
        opacity: 0.35 + Math.random() * 0.45,
      })),
    []
  );

  const specks = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        id: i,
        angle: (i / 24) * Math.PI * 2,
        dist: 90 + Math.random() * 120,
        size: 2 + Math.random() * 3,
      })),
    []
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {/* bloom */}
      <motion.div
        className="absolute left-1/2 top-1/2 h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ background: "radial-gradient(circle, rgba(217,170,163,0.45) 0%, rgba(250,246,240,0) 60%)" }}
        initial={{ scale: 0.3, opacity: 0 }}
        animate={{ scale: 1.2, opacity: [0, 1, 0.6] }}
        transition={{ duration: 2.4, ease: "easeOut" }}
      />

      {/* burst of specks */}
      <div className="absolute left-1/2 top-1/2">
        {specks.map((s) => (
          <motion.span
            key={s.id}
            className="absolute rounded-full bg-rose"
            style={{ width: s.size, height: s.size }}
            initial={{ x: 0, y: 0, opacity: 0 }}
            animate={{
              x: Math.cos(s.angle) * s.dist,
              y: Math.sin(s.angle) * s.dist,
              opacity: [0, 0.8, 0],
            }}
            transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
          />
        ))}
      </div>

      {/* rising hearts */}
      {hearts.map((h) => (
        <motion.div
          key={h.id}
          className="absolute bottom-0"
          style={{ left: `${h.left}%` }}
          initial={{ y: 40, x: 0, opacity: 0, rotate: -10 }}
          animate={{ y: "-110vh", x: h.drift, opacity: [0, h.opacity, h.opacity, 0], rotate: 10 }}
          transition={{ duration: h.duration, delay: h.delay, ease: "easeOut", repeat: Infinity, repeatDelay: 1.5 }}
        >
          <Heart size={h.size} color={h.color} />
        </motion.div>
      ))}
    </div>
  );
}
