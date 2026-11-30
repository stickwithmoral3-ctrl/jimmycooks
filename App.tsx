import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { content } from "./content";
import { Footer } from "./components/Footer";
import { Gallery } from "./components/Gallery";
import { Intro } from "./components/Intro";
import { Letter } from "./components/Letter";
import { LittleThings } from "./components/LittleThings";
import { Loader } from "./components/Loader";
import { Question } from "./components/Question";
import { TopBar } from "./components/TopBar";
import { ease } from "./components/ui";

type Phase = "loading" | "intro" | "open";

function Welcome() {
  return (
    <section id="top" className="relative flex min-h-[88svh] flex-col items-center justify-center px-6 pt-20 text-center">
      <motion.p
        className="eyebrow"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 1, ease }}
      >
        Something for my love
      </motion.p>
      <motion.h2
        className="mt-6 max-w-xl font-serif text-[2.5rem] font-light leading-[1.08] tracking-tight text-ink sm:text-6xl"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 1.2, ease }}
      >
        A few things I've been <em className="text-wine">meaning</em> to tell you, {content.name}.
      </motion.h2>
      <motion.p
        className="mt-6 max-w-sm font-sans text-sm font-light leading-relaxed text-muted"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 1 }}
      >
        Take your time with it. Scroll slowly.
      </motion.p>

      <motion.a
        href="#little-things"
        aria-label="Scroll down"
        className="absolute bottom-10 flex flex-col items-center gap-3 text-rose"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
      >
        <span className="font-sans text-[0.6rem] uppercase tracking-[0.3em]">scroll</span>
        <span className="relative h-10 w-px overflow-hidden bg-rose/20">
          <motion.span
            className="absolute left-0 top-0 h-4 w-px bg-rose"
            animate={{ y: [-16, 40] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.a>
    </section>
  );
}

export default function App() {
  const [phase, setPhase] = useState<Phase>("loading");

  useEffect(() => {
    const t = window.setTimeout(() => setPhase("intro"), 1900);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    document.body.style.overflow = phase === "open" ? "" : "hidden";
    if (phase === "open") window.scrollTo(0, 0);
  }, [phase]);

  return (
    <div className="grain min-h-screen bg-cream">
      <AnimatePresence mode="wait">
        {phase === "loading" && <Loader key="loader" />}
        {phase === "intro" && <Intro key="intro" onOpen={() => setPhase("open")} />}
      </AnimatePresence>

      {phase === "open" && (
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.3 }}
        >
          <TopBar />
          <Welcome />
          <LittleThings />
          <Gallery />
          <Letter />
          <Question />
          <Footer />
        </motion.main>
      )}
    </div>
  );
}
