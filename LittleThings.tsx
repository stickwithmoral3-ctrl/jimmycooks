import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { content } from "../content";
import { Reveal, SectionHeader, ease } from "./ui";

function Card({ index, label, message }: { index: number; label: string; message: string }) {
  const [open, setOpen] = useState(false);
  const num = String(index + 1).padStart(2, "0");

  return (
    <motion.button
      type="button"
      onClick={() => setOpen((o) => !o)}
      aria-expanded={open}
      aria-label={open ? `${label}: ${message}` : `Open: ${label}`}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.5, ease }}
      className={`group relative flex min-h-[15.5rem] w-full flex-col overflow-hidden rounded-[1.4rem] border p-7 text-left transition-colors duration-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose/50 sm:min-h-[17rem] ${
        open
          ? "border-wine/10 bg-wine text-paper shadow-[0_30px_60px_-30px_rgba(110,34,51,0.6)]"
          : "border-ink/[0.07] bg-paper text-ink shadow-[0_20px_50px_-35px_rgba(43,33,36,0.35)] hover:border-rose/30"
      }`}
    >
      <div className="flex items-start justify-between">
        <span className={`font-serif text-lg italic ${open ? "text-blush" : "text-rose"}`}>{num}</span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.5, ease }}
          className={`relative flex h-8 w-8 items-center justify-center rounded-full border ${
            open ? "border-paper/30" : "border-ink/10 group-hover:border-rose/40"
          }`}
          aria-hidden
        >
          <span className="absolute h-px w-3 bg-current" />
          <span className="absolute h-3 w-px bg-current" />
        </motion.span>
      </div>

      <div className="relative mt-auto">
        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.p
              key="msg"
              initial={{ opacity: 0, y: 12, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.6, ease }}
              className="font-serif text-[1.3rem] leading-snug text-paper sm:text-[1.4rem]"
            >
              {message}
            </motion.p>
          ) : (
            <motion.div
              key="label"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.5, ease }}
            >
              <p className="font-serif text-[2rem] font-light leading-tight">{label}</p>
              <p className="mt-3 font-sans text-[0.65rem] uppercase tracking-[0.28em] text-muted transition-colors group-hover:text-rose">
                tap to open
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.button>
  );
}

export function LittleThings() {
  const { eyebrow, title, hint, items } = content.littleThings;
  return (
    <section id="little-things" className="relative px-5 py-28 sm:px-8 sm:py-36">
      <SectionHeader eyebrow={eyebrow} title={title} sub={hint} />
      <div className="mx-auto mt-16 grid max-w-5xl gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
        {items.map((item, i) => (
          <Reveal key={i} delay={(i % 3) * 0.08}>
            <Card index={i} label={item.label} message={item.message} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
