import { motion } from "framer-motion";

export default function Loader() {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-6 bg-[var(--color-bg)]"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
    >
      <motion.div
        className="font-[var(--font-display)] text-5xl font-bold gradient-text"
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        AK
      </motion.div>

      <div className="h-1 w-40 overflow-hidden rounded-full bg-white/10">
        <motion.div
          className="h-full bg-[linear-gradient(90deg,var(--color-primary),var(--color-accent))]"
          initial={{ x: "-100%" }}
          animate={{ x: "0%" }}
          transition={{ duration: 1.4, ease: "easeInOut" }}
        />
      </div>

      <p className="font-mono text-xs tracking-[0.3em] text-[var(--color-text-secondary)]">
        LOADING PORTFOLIO
      </p>
    </motion.div>
  );
}
