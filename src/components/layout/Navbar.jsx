import { useEffect, useState } from "react";
import { Link } from "react-scroll";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX } from "react-icons/fi";
import { navLinks } from "../../data/socials";
import { useActiveSection } from "../../hooks/useActiveSection";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeId = useActiveSection(navLinks.map((l) => l.id));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-[var(--color-bg)]/70 backdrop-blur-xl shadow-lg shadow-black/10"
          : "bg-transparent"
      }`}
    >
      <nav className="flex w-full items-center justify-between px-6 py-4 md:px-10 lg:px-16">
        <Link
          to="home"
          smooth
          duration={500}
          className="cursor-pointer font-[var(--font-display)] text-xl font-bold gradient-text cursor-hover"
        >
          AK
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.id} className="relative">
              <Link
                to={link.id}
                smooth
                duration={500}
                offset={-80}
                className={`cursor-pointer cursor-hover text-sm font-medium transition-colors ${
                  activeId === link.id
                    ? "text-[var(--color-primary)]"
                    : "text-[var(--color-text-secondary)] hover:text-[var(--color-text)]"
                }`}
              >
                {link.label}
                {activeId === link.id && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute -bottom-1.5 left-0 h-[2px] w-full bg-[linear-gradient(90deg,var(--color-primary),var(--color-accent))]"
                  />
                )}
              </Link>
            </li>
          ))}
        </ul>

        {/* <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />
        </div> */}

        {/* Mobile controls */}
        <div className="flex items-center gap-3 md:hidden">
          <button
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((o) => !o)}
            className="glass-card flex h-10 w-10 items-center justify-center rounded-full text-[var(--color-text)]"
          >
            {mobileOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden bg-[var(--color-bg)]/95 backdrop-blur-xl md:hidden"
          >
            {navLinks.map((link) => (
              <li key={link.id} className="border-b border-white/5">
                <Link
                  to={link.id}
                  smooth
                  duration={500}
                  offset={-60}
                  onClick={() => setMobileOpen(false)}
                  className={`block cursor-pointer px-6 py-4 text-sm font-medium ${
                    activeId === link.id
                      ? "text-[var(--color-primary)]"
                      : "text-[var(--color-text-secondary)]"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}
