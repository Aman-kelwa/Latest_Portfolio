import { motion } from "framer-motion";

/**
 * Base glass card used by Skills, Projects, and About info cards.
 * `hoverLift` adds the upward-lift + glow interaction.
 */
export default function GlassCard({ children, className = "", hoverLift = true, as = "div" }) {
  const Component = motion[as] || motion.div;

  return (
    <Component
      className={`glass-card gradient-border rounded-2xl p-6 shadow-lg shadow-black/20 ${className}`}
      whileHover={
        hoverLift
          ? {
              y: -8,
              boxShadow: "0 20px 40px -12px rgba(56, 189, 248, 0.25)",
              transition: { type: "spring", stiffness: 300, damping: 20 },
            }
          : undefined
      }
    >
      {children}
    </Component>
  );
}
