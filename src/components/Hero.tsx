import { useState } from "react";
import { motion, useMotionValue, useMotionTemplate, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";


const rocketEmojis = ["🚀", "🛸","🌟", "☄️", "💫"];



export default function Hero() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  const { scrollY } = useScroll();
  const yText = useTransform(scrollY, [0, 1000], [0, 200]);
  const yRockets = useTransform(scrollY, [0, 1000], [0, 400]);

  // Fade out hero content as user scrolls into Scene 1 range
  const heroOpacity = useTransform(scrollY, [0, 600, 1200], [1, 1, 0]);

  // Dynamic font class based on background environment
  const fontClass = useTransform(
    scrollY,
    [0, 300, 800, 1200],
    ["font-space", "font-space", "font-cloud", "font-display"]
  );

  return (
    <motion.div
      style={{ opacity: heroOpacity }}
      className="relative min-h-screen w-full flex items-center justify-center z-10"
    >
      {/* Nebulous Backdrop Glow */}
      <div className="absolute inset-x-0 top-0 h-[70vh] w-full transition-all duration-1000 opacity-50 blur-[120px] pointer-events-none z-0"
        style={{ background: 'var(--gradient-hero)' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 md:pt-32 pb-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center pointer-events-auto">

        {/* Left Column: Text Content */}
        <motion.div style={{ y: yText }} className="text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 mb-6 backdrop-blur-[2px] transition-colors duration-1000"
            style={{ 
              borderColor: 'hsla(var(--scene-accent), 0.3)',
              backgroundColor: 'hsla(var(--scene-accent), 0.05)'
            }}
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-primary transition-colors duration-1000">
              Open to Opportunities
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-sm tracking-[0.3em] uppercase mb-4 font-medium text-white/70"
          >
            CSE Engineer
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7 }}
            className="display-fluid mb-6"
          >
            <motion.span
              className={`inline-block cursor-default transition-all duration-500 gold-glow h-full`}
            >
              <motion.span
                className={fontClass as any}
                style={{ display: "inline-block" }}
              >
                Sundar
              </motion.span>
            </motion.span>
            <br />
            <motion.span 
              className={`relative inline-block cursor-default h-full`}
            >
              <motion.span 
                className={`${fontClass} text-white`}
                style={{ display: "inline-block" }}
              >
                Kumar Sahu
              </motion.span>
            </motion.span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="text-lg max-w-lg mx-auto lg:mx-0 mb-10 text-white/80 leading-relaxed font-normal"
          >
            Specializing in Java, Python, and robust software engineering to create impactful digital experiences.
          </motion.p>

          <motion.a
            href="#projects"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="inline-flex items-center gap-2 glass rounded-full px-6 py-3 text-sm font-medium text-foreground hover:bg-primary/10 transition-colors duration-300 glow-border group"
          >
            Explore Work
            <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform duration-300" />
          </motion.a>
        </motion.div>

        {/* Right column grid spacer on lg */}
        <div className="hidden lg:block" />
      </div>


    </motion.div>
  );
}
