import { motion } from "framer-motion";
import type { ReactNode } from "react";

export const ease = [0.22, 1, 0.36, 1] as const;

export function Reveal({
  children,
  delay = 0,
  y = 24,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 1, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

/** Renders a title, putting the last word in italic for an editorial feel. */
export function SectionHeader({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  const words = title.split(" ");
  const last = words.pop();
  return (
    <div className="mx-auto max-w-2xl text-center">
      <Reveal>
        <p className="eyebrow">{eyebrow}</p>
      </Reveal>
      <Reveal delay={0.1}>
        <h2 className="mt-5 font-serif text-[2.6rem] font-light leading-[1.05] tracking-tight text-ink sm:text-6xl">
          {words.join(" ")} <em className="font-normal text-wine">{last}</em>
        </h2>
      </Reveal>
      {sub && (
        <Reveal delay={0.2}>
          <p className="mt-5 font-sans text-sm font-light tracking-wide text-muted">{sub}</p>
        </Reveal>
      )}
      <Reveal delay={0.25}>
        <div className="mx-auto mt-8 flex items-center justify-center gap-3" aria-hidden>
          <span className="h-px w-10 bg-rose/40" />
          <span className="h-1 w-1 rotate-45 bg-rose/60" />
          <span className="h-px w-10 bg-rose/40" />
        </div>
      </Reveal>
    </div>
  );
}
