import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useState } from "react";
import { content } from "../content";
import { ease } from "./ui";

export function Footer() {
  const [found, setFound] = useState(false);

  return (
    <footer className="relative bg-cream px-6 pb-12 pt-20 text-center">
      <div className="mx-auto mb-10 h-px w-16 bg-rose/30" aria-hidden />
      <p className="font-serif text-lg italic text-muted">
        {content.footer}
        {/* The hidden message: a tiny heart that's easy to miss */}
        <button
          onClick={() => setFound(true)}
          aria-label="A little secret"
          className="ml-1.5 inline-block align-middle text-rose/60 transition hover:scale-125 hover:text-wine focus-visible:outline-none focus-visible:text-wine"
        >
          <motion.svg
            width="11"
            height="11"
            viewBox="0 0 24 24"
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          >
            <path
              d="M12 21s-7.5-4.6-9.5-9.3C1.1 8.3 3.2 4.5 7 4.5c2.1 0 3.6 1.2 5 3 1.4-1.8 2.9-3 5-3 3.8 0 5.9 3.8 4.5 7.2C19.5 16.4 12 21 12 21z"
              fill="currentColor"
            />
          </motion.svg>
        </button>
      </p>
      <p className="mt-3 font-sans text-[0.6rem] uppercase tracking-[0.3em] text-muted/70">for {content.name.toLowerCase()}</p>

      <AnimatePresence>
        {found && (
          <motion.div
            className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/40 p-6 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setFound(false)}
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ y: 24, opacity: 0, rotate: -1.5 }}
              animate={{ y: 0, opacity: 1, rotate: -1 }}
              exit={{ y: 12, opacity: 0 }}
              transition={{ duration: 0.7, ease }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-sm rounded-2xl bg-paper px-8 pb-10 pt-12 text-left shadow-2xl ring-1 ring-ink/5"
            >
              <button
                onClick={() => setFound(false)}
                className="absolute right-4 top-4 rounded-full p-1.5 text-muted transition hover:text-wine"
                aria-label="Close"
              >
                <X className="h-4 w-4" strokeWidth={1.4} />
              </button>
              <p className="eyebrow">psst</p>
              <h3 className="mt-4 font-serif text-3xl italic text-wine">{content.hiddenNote.title}</h3>
              <p className="mt-4 font-serif text-lg leading-relaxed text-ink/80">{content.hiddenNote.body}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
