import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Toaster } from "react-hot-toast";
import AnimatedBackground from "./components/background/AnimatedBackground";
import CustomCursor from "./components/ui/CustomCursor";
import ScrollProgressBar from "./components/ui/ScrollProgressBar";
import BackToTop from "./components/ui/BackToTop";
import Loader from "./components/layout/Loader";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Skills from "./components/sections/Skills";
import Projects from "./components/sections/Projects";
import Resume from "./components/sections/Resume";
import Contact from "./components/sections/Contact";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && <Loader key="loader" />}
      </AnimatePresence>

      {!loading && (
        <>
          <AnimatedBackground />
          <CustomCursor />
          <ScrollProgressBar />
          <Navbar />

          <main>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Resume />
            <Contact />
          </main>

          <Footer />
          <BackToTop />
          <Toaster
            position="bottom-right"
            toastOptions={{
              style: {
                background: "#1E293B",
                color: "#FFFFFF",
                border: "1px solid rgba(148,163,184,0.15)",
              },
            }}
          />
        </>
      )}
    </>
  );
}

export default App;
