import { motion, useScroll, useSpring } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { content } from "../content";
import { useMusic } from "../hooks/useMusic";

export function TopBar() {
  const { playing, toggle, usingFallback } = useMusic(content.music);
  const { title, artist } = content.music;
  const label = playing && !usingFallback ? `${title} · ${artist}` : "music";
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <motion.header
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8, duration: 1 }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div className="flex items-center justify-between bg-cream/75 px-5 py-3.5 backdrop-blur-md sm:px-8">
        <a href="#top" className="font-serif text-lg italic text-wine">
          for {content.name.toLowerCase()}
        </a>
        <button
          onClick={toggle}
          aria-label={playing ? "Pause music" : "Play music"}
          aria-pressed={playing}
          className="group flex items-center gap-2.5 rounded-full border border-wine/15 bg-paper/70 py-1.5 pl-2 pr-3.5 text-wine transition hover:border-wine/35"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-wine text-paper">
            {playing ? <Pause className="h-3 w-3" fill="currentColor" /> : <Play className="ml-0.5 h-3 w-3" fill="currentColor" />}
          </span>
          {/* tiny equaliser */}
          <span className="flex h-3 items-end gap-[2px]" aria-hidden>
            {[0, 1, 2, 3].map((i) => (
              <motion.span
                key={i}
                className="w-[2px] rounded-full bg-wine/70"
                animate={playing ? { height: ["30%", "100%", "45%", "80%", "30%"] } : { height: "30%" }}
                transition={playing ? { duration: 1.4, repeat: Infinity, delay: i * 0.18, ease: "easeInOut" } : { duration: 0.4 }}
              />
            ))}
          </span>
          <span className="max-w-[9.5rem] truncate font-sans text-[0.6rem] uppercase tracking-[0.22em]">{label}</span>
        </button>
      </div>
      <motion.div className="h-px origin-left bg-rose/50" style={{ scaleX: progress }} />
    </motion.header>
  );
}
