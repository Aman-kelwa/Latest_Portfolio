import { motion } from "framer-motion";
import { FiDownload } from "react-icons/fi";
import SectionTitle from "../ui/SectionTitle";
import Button from "../ui/Button";

export default function Resume() {
  return (
    <section id="resume" className="relative px-6 py-24 md:py-32">
      <div className="mx-auto max-w-3xl text-center">
        <SectionTitle filename="" label="Resume" align="center" />

        <motion.p
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mx-auto mb-10 max-w-md text-[var(--color-text-secondary)]"
        >
          Download my latest resume to know more about my education, skills, and
          projects.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
        >
          <Button
            href="/resume.pdf"
            icon={FiDownload}
            className="!px-8 !py-4 text-base"
          >
            Download Resume
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
