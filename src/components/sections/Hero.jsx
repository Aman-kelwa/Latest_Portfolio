import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { FiDownload, FiArrowRight } from "react-icons/fi";
import { Link } from "react-scroll";
import Button from "../ui/Button";
import heroImg from "../../assets/hero.png"; // Replace this image with your own profile picture.

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center px-6 pt-24 md:pt-0"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 md:grid-cols-2">
        {/* Left */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <p className="mb-3 font-mono text-sm text-[var(--color-primary)]">Hello, I&apos;m</p>
          <h1 className="font-[var(--font-display)] text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
            Aman Kelwa
          </h1>
          <h2 className="mt-3 text-xl font-semibold text-[var(--color-text-secondary)] sm:text-2xl">
            Full Stack MERN Developer
          </h2>

          <div className="mt-4 h-8 font-mono text-lg text-[var(--color-accent)] sm:text-xl">
            <TypeAnimation
              sequence={[
                "MERN Developer", 2000,
                "React Developer", 2000,
                "Backend Developer", 2000,
                "Java Developer", 2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
            />
          </div>

          <p className="mt-6 max-w-md text-[var(--color-text-secondary)]">
            I build scalable, responsive, and modern web applications using the
            MERN Stack. I enjoy creating clean user interfaces and solving
            real-world problems through technology.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="/resume.pdf" icon={FiDownload}>
              Download Resume
            </Button>
            <span className="cursor-hover">
              <Link to="projects" smooth duration={500} offset={-60}>
                <Button variant="outline" icon={FiArrowRight}>
                  View Projects
                </Button>
              </Link>
            </span>
          </div>
        </motion.div>

        {/* Right: profile image with glowing gradient ring */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
          className="relative mx-auto flex h-64 w-64 items-center justify-center sm:h-80 sm:w-80"
        >
          <div className="absolute inset-0 animate-[gradient-shift_8s_ease_infinite] rounded-full bg-[linear-gradient(120deg,var(--color-primary),var(--color-accent),var(--color-primary))] bg-[length:200%_200%] opacity-70 blur-xl" />
          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 6, ease: "easeInOut", repeat: Infinity }}
            className="relative h-56 w-56 overflow-hidden rounded-full border-4 border-[var(--color-bg)] shadow-2xl sm:h-72 sm:w-72"
          >
            <img
              src={heroImg}
              alt="Aman Kelwa"
              className="h-full w-full object-cover"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
