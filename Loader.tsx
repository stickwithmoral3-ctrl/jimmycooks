import { motion } from "framer-motion";

export function Loader() {
  return (
    <motion.div
      key="loader"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-cream"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.8, ease: [0.65, 0, 0.35, 1] } }}
    >
      <svg width="64" height="58" viewBox="0 0 64 58" fill="none" aria-hidden>
        <motion.path
          d="M32 54C32 54 4 37 4 18.5C4 10 10.5 4 18 4C24 4 29 7.5 32 13C35 7.5 40 4 46 4C53.5 4 60 10 60 18.5C60 37 32 54 32 54Z"
          stroke="var(--color-wine)"
          strokeWidth="1.1"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0.2 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.6, ease: [0.65, 0, 0.35, 1] }}
        />
      </svg>
      <motion.p
        className="eyebrow mt-6"
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
      >
        one moment
      </motion.p>
    </motion.div>
  );
}
