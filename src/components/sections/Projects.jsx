import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import SectionTitle from "../ui/SectionTitle";
import Button from "../ui/Button";
import { projects } from "../../data/projects";

function ProjectCard({ project, index }) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: py * -8, y: px * 10 });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: index * 0.15, ease: "easeOut" }}
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
      }}
      className="glass-card gradient-border group rounded-2xl p-5 shadow-lg shadow-black/20 transition-transform duration-200 will-change-transform"
    >
      <div className="relative mb-5 overflow-hidden rounded-xl">
        <img
          src={project.image}
          alt={`${project.name} preview`}
          className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {/* gradient overlay + shine on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-bg)]/70 via-transparent to-transparent" />
        <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
      </div>

      <h3 className="mb-2 font-[var(--font-display)] text-xl font-bold">
        {project.name}
      </h3>
      <p className="mb-4 text-sm text-[var(--color-text-secondary)]">
        {project.description}
      </p>

      <ul className="mb-4 flex flex-wrap gap-2">
        {project.features.map((f) => (
          <li
            key={f}
            className="rounded-full bg-[var(--color-success)]/10 px-2.5 py-1 text-xs text-[var(--color-success)]"
          >
            {f}
          </li>
        ))}
      </ul>

      <div className="mb-5 flex flex-wrap gap-2">
        {project.techStack.map((t) => (
          <span
            key={t}
            className="rounded-md border border-white/10 px-2 py-1 font-mono text-[11px] text-[var(--color-text-secondary)]"
          >
            {t}
          </span>
        ))}
      </div>

      <div className="flex gap-3">
        <Button
          href={project.github}
          variant="outline"
          icon={FiGithub}
          className="!px-4 !py-2 text-sm"
        >
          GitHub
        </Button>
        <Button
          href={project.demo}
          icon={FiExternalLink}
          className="!px-4 !py-2 text-sm"
        >
          Live Demo
        </Button>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionTitle filename="" label="Projects" />

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
