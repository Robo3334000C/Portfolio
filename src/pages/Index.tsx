import { useState, lazy, Suspense } from "react";
import Hero from "@/components/Hero";
import WelcomeScreen from "@/components/WelcomeScreen";
import ScrollSequence from "@/components/ScrollSequence";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";

const AvatarSection = lazy(() => import("@/components/AvatarSection"));
const Projects = lazy(() => import("@/components/Projects"));
const Resume = lazy(() => import("@/components/Resume"));
const Contact = lazy(() => import("@/components/Contact"));
const Footer = lazy(() => import("@/components/Footer"));
const FloatingDock = lazy(() => import("@/components/FloatingDock"));

const Index = () => {
  const [isLoading, setIsLoading] = useState(true);
  const { scrollYProgress } = useScroll();

  // Atmospheric background: fades in once scroll animation takes over
  const backgroundColor = useTransform(
    scrollYProgress,
    [0, 0.3, 0.6, 1],
    ["#000000", "#0f172a", "#1e3a8a", "#172554"]
  );

  return (
    <motion.div
      style={{ backgroundColor }}
      className="min-h-screen text-foreground"
    >
      {/* ── LAYER 0: Fixed WebP scroll-driven canvas background ── */}
      <ScrollSequence />

      <AnimatePresence mode="wait">
        {isLoading && (
          <WelcomeScreen onLoadingComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      <div className={`relative z-20 transition-opacity duration-1000 ${isLoading ? 'opacity-0' : 'opacity-100'}`}>
        <Suspense fallback={null}>
          <FloatingDock />
        </Suspense>
        <Hero />
        <Suspense fallback={<div className="h-screen w-full flex items-center justify-center">Loading Content...</div>}>
          {/* <AvatarSection /> */}
          <Projects />
          <Resume />
          <Contact />
          <Footer />
        </Suspense>
      </div>
    </motion.div>
  );
};

export default Index;
