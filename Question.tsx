import { AnimatePresence, motion, useInView } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { content } from "../content";
import { Celebration } from "./Celebration";
import { ease } from "./ui";

type Stage = "waiting" | "lead" | "question" | "yes" | "time";

export function Question() {
  const q = content.question;
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const [stage, setStage] = useState<Stage>("waiting");

  // Step 1: when the section scrolls into view, show the lead-in line
  useEffect(() => {
    if (inView) setStage((s) => (s === "waiting" ? "lead" : s));
  }, [inView]);

  // Step 2: after a short pause, reveal the question.
  // (Separate effect so the timer isn't cancelled by the stage change above.)
  useEffect(() => {
    if (stage !== "lead") return;
    const t = window.setTimeout(() => setStage("question"), 3200);
    return () => window.clearTimeout(t);
  }, [stage]);

  const wa = content.contact.whatsapp;
  const waLink = (msg: string) => `https://wa.me/${wa}?text=${encodeURIComponent(msg)}`;

  const [first, ...rest] = q.question.split(", ");

  return (
    <section
      id="question"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-gradient-to-b from-cream via-[#f6ebe5] to-[#f3e2dc] px-6 py-28"
    >
      {/* slow ambient light */}
      <motion.div
        aria-hidden
        className="absolute -left-32 top-10 h-[26rem] w-[26rem] rounded-full bg-blush/60 blur-3xl"
        animate={{ x: [0, 60, 0], y: [0, 40, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="absolute -right-24 bottom-0 h-[24rem] w-[24rem] rounded-full bg-[#e7c3c0]/50 blur-3xl"
        animate={{ x: [0, -50, 0], y: [0, -30, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* faint twinkles */}
      {Array.from({ length: 14 }).map((_, i) => (
        <motion.span
          key={i}
          aria-hidden
          className="absolute h-1 w-1 rounded-full bg-wine/40"
          style={{ left: `${(i * 37) % 100}%`, top: `${(i * 53) % 100}%` }}
          animate={{ opacity: [0, 0.7, 0] }}
          transition={{ duration: 4 + (i % 4), repeat: Infinity, delay: i * 0.6 }}
        />
      ))}

      {stage === "yes" && <Celebration />}

      <div ref={ref} className="relative w-full max-w-3xl text-center">
        <AnimatePresence mode="wait">
          {stage === "lead" && (
            <motion.p
              key="lead"
              initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -14, filter: "blur(6px)" }}
              transition={{ duration: 1.3, ease }}
              onClick={() => setStage("question")}
              className="cursor-default font-serif text-[2rem] font-light italic leading-snug text-ink/80 sm:text-5xl"
            >
              {q.lead}
            </motion.p>
          )}

          {stage === "question" && (
            <motion.div key="question" exit={{ opacity: 0, y: -16, transition: { duration: 0.7 } }}>
              <motion.p
                className="eyebrow"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.1 }}
              >
                {q.lead}
              </motion.p>
              <h2 className="mt-8 font-serif font-light leading-[1.02] tracking-tight text-wine">
                <motion.span
                  className="block text-[2.4rem] italic sm:text-6xl"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1.2, delay: 0.3, ease }}
                >
                  {first},
                </motion.span>
                <motion.span
                  className="mt-2 block text-[3rem] sm:text-7xl md:text-[5.5rem]"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1.3, delay: 0.9, ease }}
                >
                  {rest.join(", ")}
                </motion.span>
              </h2>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 2, ease }}
                className="mx-auto mt-14 grid max-w-md gap-3 sm:max-w-xl sm:grid-cols-2 sm:gap-4"
              >
                <button
                  onClick={() => setStage("yes")}
                  className="group relative overflow-hidden rounded-full bg-wine px-7 py-4 font-sans text-sm tracking-wide text-paper shadow-[0_18px_40px_-18px_rgba(110,34,51,0.7)] transition-all duration-500 hover:-translate-y-0.5 hover:shadow-[0_22px_46px_-16px_rgba(110,34,51,0.75)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
                >
                  <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
                  <span className="relative">{q.yes}</span>
                </button>
                <button
                  onClick={() => setStage("time")}
                  className="rounded-full border border-wine/30 bg-paper/60 px-7 py-4 font-sans text-sm tracking-wide text-wine backdrop-blur transition-all duration-500 hover:-translate-y-0.5 hover:border-wine/50 hover:bg-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
                >
                  {q.time}
                </button>
              </motion.div>
            </motion.div>
          )}

          {(stage === "yes" || stage === "time") && (
            <motion.div
              key={stage}
              initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 1.2, ease, delay: 0.2 }}
              aria-live="polite"
            >
              <p className="eyebrow">{stage === "yes" ? "she said yes" : "no rush, ever"}</p>
              <h2 className="mt-7 font-serif text-[2.4rem] font-light leading-[1.08] tracking-tight text-wine sm:text-6xl">
                {stage === "yes" ? q.yesTitle : q.timeTitle}
              </h2>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, delay: 1.6, ease }}
                className="mx-auto mt-7 max-w-md font-serif text-xl italic text-ink/70 sm:text-2xl"
              >
                {stage === "yes" ? q.yesSub : q.timeSub}
              </motion.p>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 2.6 }}
                className="mt-12 flex flex-col items-center gap-5"
              >
                {wa && (
                  <a
                    href={waLink(stage === "yes" ? content.contact.yesMessage : content.contact.timeMessage)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-wine/25 bg-paper/70 px-6 py-3 font-sans text-xs uppercase tracking-[0.22em] text-wine transition hover:bg-paper"
                  >
                    <MessageCircle className="h-4 w-4" strokeWidth={1.4} />
                    let him know
                  </a>
                )}
                {stage === "time" && (
                  <button
                    onClick={() => setStage("question")}
                    className="font-serif text-base italic text-muted underline decoration-rose/40 underline-offset-4 transition hover:text-wine"
                  >
                    {q.timeBack}
                  </button>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {stage === "waiting" && <div className="h-40" aria-hidden />}
      </div>
    </section>
  );
}
