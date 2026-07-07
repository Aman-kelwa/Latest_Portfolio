import { motion } from "framer-motion";

/**
 * Signature element: every section title renders as a code-editor file tab,
 * e.g. about.jsx / skills.json / projects.jsx — reinforcing the developer identity.
 */
export default function SectionTitle({ filename, label, align = "left" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`mb-10 md:mb-14 flex flex-col ${align === "center" ? "items-center text-center" : "items-start text-left"}`}
    >
      <h2 className="mt-3 font-[var(--font-display)] text-3xl md:text-5xl font-bold tracking-tight">
        {label}
      </h2>
    </motion.div>
  );
}
