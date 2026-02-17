import { motion, useMotionValue, useMotionTemplate, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import Spline from '@splinetool/react-spline';
import HeroScene from "./HeroScene";

const rocketEmojis = ["🚀", "🛸", "✨", "🌟", "☄️", "💫"];

const FlyingRocket = ({ delay, emoji }: { delay: number; emoji: string }) => {
  // Distribute across the entire screen
  const startX = Math.random() * 90 + 5;
  const startY = Math.random() * 85 + 5;
  const endX = Math.random() * 90 + 5;
  const endY = Math.random() * 85 + 5;
  const midX = Math.random() * 90 + 5;
  const midY = Math.random() * 85 + 5;
  const duration = 10 + Math.random() * 8;
  const size = 18 + Math.random() * 10;

  return (
    <motion.div
      className="absolute pointer-events-none select-none"
      style={{ fontSize: `${size}px` }}
      initial={{
        left: `${startX}%`,
        top: `${startY}%`,
        opacity: 0,
      }}
      animate={{
        left: [`${startX}%`, `${midX}%`, `${endX}%`],
        top: [`${startY}%`, `${midY}%`, `${endY}%`],
        opacity: [0, 0.7, 0],
        rotate: [0, 180, 360],
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
    >
      {emoji}
    </motion.div>
  );
};

export default function Hero() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  const { scrollY } = useScroll();
  const yBackground = useTransform(scrollY, [0, 1000], [0, 300]);
  const yText = useTransform(scrollY, [0, 1000], [0, 200]);
  const ySpline = useTransform(scrollY, [0, 1000], [0, 100]);
  const yRockets = useTransform(scrollY, [0, 1000], [0, 400]);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <motion.div style={{ y: yBackground }} className="absolute inset-0 z-0 h-[120%]">
        <HeroScene />
      </motion.div>

      {/* Flying rockets */}
      <motion.div style={{ y: yRockets }} className="absolute inset-0 z-[1] pointer-events-none overflow-hidden">
        {[...Array(4)].map((_, i) => (
          <FlyingRocket
            key={i}
            delay={i * 2}
            emoji={rocketEmojis[i % rocketEmojis.length]}
          />
        ))}
      </motion.div>

      {/* Gradient overlay - now purely transparent for depth, removing 'to-background' */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-transparent pointer-events-none" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

        {/* Left Column: Text Content */}
        <motion.div style={{ y: yText }} className="text-center lg:text-left">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-sm tracking-[0.3em] uppercase text-muted-foreground mb-4 font-medium"
          >
            CSE Engineer
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7 }}
            className="text-5xl md:text-7xl lg:text-8xl font-display font-bold leading-tight mb-6"
          >
            <motion.span
              className="bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-500 bg-clip-text text-transparent inline-block cursor-default"
              whileHover={{
                scale: 1.05,
                textShadow: "0 0 30px rgba(251, 191, 36, 0.4)",
                filter: "brightness(1.2)"
              }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              Sundar
            </motion.span>
            <br />
            <span
              className="relative inline-block cursor-default"
              onMouseMove={handleMouseMove}
            >
              <span className="text-foreground">Kumar Sahu</span>
              <motion.span
                style={{
                  maskImage: useMotionTemplate`radial-gradient(100px circle at ${mouseX}px ${mouseY}px, black, transparent)`,
                  WebkitMaskImage: useMotionTemplate`radial-gradient(100px circle at ${mouseX}px ${mouseY}px, black, transparent)`,
                }}
                className="absolute inset-0 bg-gradient-to-r from-white via-white to-white bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(255,255,255,0.8)] pointer-events-none"
              >
                Kumar Sahu
              </motion.span>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="text-lg text-muted-foreground max-w-lg mx-auto lg:mx-0 mb-10"
          >
            Specializing in Java, Python, and robust software engineering to create impactful digital experiences.
          </motion.p>

          <motion.a
            href="#projects"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="inline-flex items-center gap-2 glass rounded-full px-6 py-3 text-sm font-medium text-foreground hover:bg-primary/10 transition-colors duration-300 glow-border"
          >
            Explore Work
            <ArrowDown className="w-4 h-4 animate-float" />
          </motion.a>
        </motion.div>

        {/* Right Column: Spline 3D Scene */}
        <motion.div
          style={{ y: ySpline }}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="h-[500px] lg:h-[800px] w-full flex items-center justify-center"
        >
          <Spline
            scene="https://prod.spline.design/L3gvNroJH4bQzNxm/scene.splinecode"
            onLoad={(spline) => {
              // Try to locate and hide text objects
              const textObjects = ['Text', 'Front', 'End', 'Type', 'Frontend', 'Backend', 'Front End', 'Back End', 'Text 2', 'Text 3', 'Designer', 'Developer', 'Full Stack'];
              textObjects.forEach(name => {
                const obj = spline.findObjectByName(name);
                if (obj) {
                  obj.visible = false;
                }
              });

              // Also log all object names to console for debugging if needed
              // console.log(spline.findObjectByName('Scene'));
            }}
          />
        </motion.div>

      </div>

      {/* Bottom fade removed to allow seamless transition to dynamic background */}
    </section>
  );
}
