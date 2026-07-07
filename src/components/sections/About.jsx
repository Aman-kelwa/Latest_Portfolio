import { motion } from "framer-motion";
import { FiBookOpen, FiMapPin } from "react-icons/fi";
import SectionTitle from "../ui/SectionTitle";
import GlassCard from "../ui/GlassCard";

const infoCards = [
  {
    icon: FiBookOpen,
    title: "Education",
    content: "B.Tech in Information Technology",
  },
  {
    icon: FiMapPin,
    title: "Location",
    content: "Indore, Madhya Pradesh, India",
  },
];

export default function About() {
  return (
    <section id="about" className="relative px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionTitle filename="" label="About Me" />

        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="space-y-4 text-[var(--color-text-secondary)]"
          >
            <p>
              I&apos;m Aman Kelwa, a passionate Full Stack MERN Developer
              currently pursuing B.Tech in Information Technology.
            </p>
            <p>
              I enjoy building scalable web applications, learning modern
              technologies, and solving Data Structures &amp; Algorithms
              problems.
            </p>
            <p>
              I believe in writing clean, efficient, and user-friendly
              applications that solve real-world problems.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {infoCards.map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5, delay: i * 0.15, ease: "easeOut" }}
              >
                <GlassCard className="h-full">
                  <card.icon className="mb-4 text-2xl text-[var(--color-primary)]" />
                  <h3 className="mb-1 font-semibold">{card.title}</h3>
                  <p className="text-sm text-[var(--color-text-secondary)]">
                    {card.content}
                  </p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
