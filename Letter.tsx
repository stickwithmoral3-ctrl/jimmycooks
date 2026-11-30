import { motion } from "framer-motion";
import { content } from "../content";
import { Reveal, SectionHeader, ease } from "./ui";

export function Letter() {
  const { eyebrow, title, greeting, paragraphs, signoff, signature } = content.letter;
  const today = new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

  return (
    <section id="letter" className="relative px-5 py-28 sm:px-8 sm:py-36">
      <SectionHeader eyebrow={eyebrow} title={title} />

      <Reveal y={40} className="mx-auto mt-16 max-w-2xl">
        <article className="relative">
          {/* stacked sheet behind */}
          <div
            aria-hidden
            className="absolute inset-0 translate-y-3 rotate-[1.2deg] rounded-[1.4rem] bg-sand/80 ring-1 ring-ink/[0.04]"
          />
          <div className="paper-lines relative rounded-[1.4rem] bg-paper px-7 pb-14 pt-12 shadow-[0_40px_80px_-50px_rgba(43,33,36,0.45)] ring-1 ring-ink/[0.06] sm:px-14 sm:pb-16 sm:pt-16">
            {/* wax-seal mark */}
            <div className="absolute -top-5 left-1/2 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full bg-wine font-serif text-sm italic text-blush shadow-[0_6px_16px_-6px_rgba(110,34,51,0.7)]">
              F
            </div>

            <p className="text-right font-sans text-[0.65rem] uppercase tracking-[0.25em] text-muted">{today}</p>

            <p className="mt-8 font-serif text-[1.65rem] italic text-wine sm:text-3xl">{greeting}</p>

            <div className="mt-6 space-y-6">
              {paragraphs.map((p, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 1, ease, delay: 0.05 }}
                  className={`font-serif text-[1.22rem] leading-[1.75] text-ink/90 sm:text-[1.32rem] ${
                    i === 0 ? "first-letter:float-left first-letter:mr-2 first-letter:font-serif first-letter:text-[3.6rem] first-letter:leading-[0.85] first-letter:text-wine" : ""
                  }`}
                >
                  {p}
                </motion.p>
              ))}
            </div>

            <Reveal className="mt-12">
              <p className="font-serif text-lg italic text-muted">{signoff}</p>
              <p className="mt-1 font-serif text-[2.1rem] italic text-wine">{signature}</p>
            </Reveal>
          </div>
        </article>
      </Reveal>
    </section>
  );
}
