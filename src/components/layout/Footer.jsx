import { motion } from "framer-motion";
import { socials } from "../../data/socials";
import SocialIcon from "../ui/SocialIcon";

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.6 }}
      className="relative border-t border-white/5 px-6 py-10"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 text-center">
        <div className="flex gap-4">
          {socials.map((s) => (
            <SocialIcon key={s.id} href={s.href} label={s.label} icon={s.icon} />
          ))}
        </div>
        <div className="space-y-1">
          <p className="text-sm text-[var(--color-text-secondary)]">
            Designed &amp; Developed by <span className="text-[var(--color-text)]">Aman Kelwa</span>
          </p>
          <p className="font-mono text-xs text-[var(--color-text-secondary)]/70">
            © 2026 All Rights Reserved.
          </p>
        </div>
      </div>
    </motion.footer>
  );
}
