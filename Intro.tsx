import { motion } from "framer-motion";
import { content } from "../content";

const ease = [0.22, 1, 0.36, 1] as const;

export function Intro({ onOpen }: { onOpen: () => void }) {
  const { title, subtitle, button } = content.intro;

  return (
    <motion.section
      key="intro"
      className="fixed inset-0 z-40 flex items-center justify-center overflow-hidden bg-cream px-6"
      exit={{ opacity: 0, scale: 1.03, filter: "blur(6px)", transition: { duration: 1, ease } }}
    >
      {/* soft breathing glow */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[70vmax] w-[70vmax] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ background: "radial-gradient(circle, rgba(236,211,205,0.65) 0%, rgba(250,246,240,0) 62%)" }}
        animate={{ scale: [1, 1.08, 1], opacity: [0.8, 1, 0.8] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* fine corner marks for an editorial frame */}
      <div aria-hidden className="pointer-events-none absolute inset-5 sm:inset-8">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 1.2 }}
          className="h-full w-full"
        >
          <span className="absolute left-0 top-0 h-6 w-6 border-l border-t border-rose/40" />
          <span className="absolute right-0 top-0 h-6 w-6 border-r border-t border-rose/40" />
          <span className="absolute bottom-0 left-0 h-6 w-6 border-b border-l border-rose/40" />
          <span className="absolute bottom-0 right-0 h-6 w-6 border-b border-r border-rose/40" />
        </motion.div>
      </div>

      <div className="relative text-center">
        <motion.p
          className="eyebrow mb-8"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 1, ease }}
        >
          for you
        </motion.p>

        <h1 className="font-serif text-[3.4rem] font-light leading-[0.95] tracking-tight text-wine sm:text-7xl md:text-8xl">
          {title.split(" ").map((word, i) => (
            <span key={i} className="inline-block overflow-hidden pb-2 align-bottom">
              <motion.span
                className={`inline-block ${i === 1 ? "italic" : ""}`}
                initial={{ y: "105%" }}
                animate={{ y: 0 }}
                transition={{ delay: 0.35 + i * 0.18, duration: 1.1, ease }}
              >
                {word}
                {i === 0 ? "\u00A0" : ""}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          className="mt-6 font-sans text-[0.95rem] font-light tracking-wide text-muted sm:text-base"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.15, duration: 1, ease }}
        >
          {subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 1, ease }}
          className="mt-12"
        >
          <button
            onClick={onOpen}
            className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-wine/25 bg-paper/70 px-9 py-4 font-sans text-[0.72rem] uppercase tracking-[0.3em] text-wine shadow-[0_10px_40px_-18px_rgba(110,34,51,0.45)] backdrop-blur transition-colors duration-500 hover:text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose/50"
          >
            <span className="absolute inset-0 origin-bottom scale-y-0 bg-wine transition-transform duration-500 ease-out group-hover:scale-y-100" />
            <span className="relative">{button}</span>
            <span className="relative h-px w-5 bg-current transition-all duration-500 group-hover:w-8" />
          </button>
        </motion.div>
      </div>
    </motion.section>
  );
}
