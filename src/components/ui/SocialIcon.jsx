import { motion } from "framer-motion";

export default function SocialIcon({ href, label, icon: Icon }) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="glass-card flex h-11 w-11 items-center justify-center rounded-full text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
      whileHover={{ scale: 1.15, rotate: 6, boxShadow: "0 0 22px rgba(56,189,248,0.4)" }}
      whileTap={{ scale: 0.92 }}
      transition={{ type: "spring", stiffness: 350, damping: 15 }}
    >
      <Icon className="text-lg" />
    </motion.a>
  );
}
