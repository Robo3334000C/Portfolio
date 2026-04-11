import { motion, useMotionValue, useSpring } from "framer-motion";
import { Mail, Github, Linkedin, Instagram } from "lucide-react";
import { useRef } from "react";

const socials = [
  { icon: Github, label: "GitHub", href: "https://github.com/Robo3334000C" },
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/sundar-kumar-sahu-552440281" },
  { icon: Instagram, label: "Instagram", href: "https://www.instagram.com/sundar.sahu.549/" },
];

function MagneticSocialLink({ s }: { s: typeof socials[0] }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 150, damping: 15 });
  const springY = useSpring(y, { stiffness: 150, damping: 15 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    x.set((clientX - centerX) / 2);
    y.set((clientY - centerY) / 2);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      ref={ref}
      href={s.href}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      target="_blank"
      rel="noopener noreferrer"
      className="glass rounded-xl w-12 h-12 flex items-center justify-center hover:bg-primary/10 transition-colors duration-300"
      aria-label={s.label}
    >
      <s.icon className="w-5 h-5 text-muted-foreground hover:text-primary transition-colors" />
    </motion.a>
  );
}

const FallingText = ({ text, delay = 0, className = "" }: { text: string; delay?: number; className?: string }) => {
  // ... existing FallingText code ...
  return (
    <div className={`flex flex-wrap justify-center ${className}`}>
      {text.split("").map((char, index) => (
        <motion.span
          key={index}
          initial={{ y: -20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.5,
            delay: delay + index * 0.03,
            ease: "easeOut",
          }}
          className="inline-block"
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </div>
  );
};

export default function Contact() {
  return (
    <section id="contact" className="section-padding max-w-3xl mx-auto text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className="text-sm tracking-[0.3em] uppercase text-primary mb-2">Get in Touch</p>
        <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-6">
          Let's Create Something
          <br />
          <span className="gold-glow">Extraordinary</span>
        </h2>
        <p className="text-xl text-white/80 max-w-2xl mx-auto mb-12 contrast-text">
          Have a project in mind or just want to chat? I'm always open to new opportunities and collaborations.
        </p>

        <a
          href="mailto:sundarkumarsahu2004@gmail.com"
          className="inline-flex items-center gap-2 glass rounded-xl px-8 py-4 text-foreground font-medium hover:bg-primary/10 transition-all duration-300 glow-border mb-12"
        >
          <Mail className="w-5 h-5 text-primary" />
          sundarkumarsahu2004@gmail.com
        </a>

        <div className="flex justify-center gap-4">
          {socials.map((s) => (
            <MagneticSocialLink key={s.label} s={s} />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
