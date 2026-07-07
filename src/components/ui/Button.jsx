import { motion } from "framer-motion";

/**
 * Reusable button used across Hero, Resume, and Contact.
 * variant="solid" -> gradient fill (primary actions)
 * variant="outline" -> glass border (secondary actions)
 */
export default function Button({
  children,
  onClick,
  href,
  type = "button",
  variant = "solid",
  icon: Icon,
  className = "",
  ...props
}) {
  const base =
    "relative inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full font-medium text-sm md:text-base overflow-hidden transition-shadow duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg)]";

  const variants = {
    solid:
      "text-white bg-[linear-gradient(90deg,var(--color-primary),var(--color-accent))] shadow-[0_0_20px_rgba(56,189,248,0.25)] hover:shadow-[0_0_32px_rgba(139,92,246,0.45)]",
    outline:
      "text-[var(--color-text)] glass-card hover:border-[var(--color-primary)]/50",
  };

  const Component = href ? motion.a : motion.button;
  const extraProps = href ? { href, target: "_blank", rel: "noopener noreferrer" } : { type, onClick };

  return (
    <Component
      whileHover={{ scale: 1.045 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: "spring", stiffness: 400, damping: 20 }}
      className={`${base} ${variants[variant]} ${className}`}
      {...extraProps}
      {...props}
    >
      {Icon && <Icon className="text-lg" />}
      <span>{children}</span>
    </Component>
  );
}
