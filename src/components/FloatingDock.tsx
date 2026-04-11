import { Home, FolderOpen, Briefcase, Mail } from "lucide-react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef, useState } from "react";

const navItems = [
  { icon: Home, label: "Home", href: "#home" },
  { icon: FolderOpen, label: "Projects", href: "#projects" },
  { icon: Briefcase, label: "Resume", href: "#resume" },
  { icon: Mail, label: "Contact", href: "#contact" },
];

function MagneticDockItem({ item }: { item: typeof navItems[0] }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 15, stiffness: 150 };
  const mouseX = useSpring(x, springConfig);
  const mouseY = useSpring(y, springConfig);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;

    // Magnetic pull distance (max displacement)
    const pull = 12;
    x.set((clientX - centerX) / 2.5);
    y.set((clientY - centerY) / 2.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      ref={ref}
      href={item.href}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: mouseX, y: mouseY }}
      className="group relative flex items-center justify-center w-12 h-12 rounded-xl transition-all duration-300"
    >
      <motion.div
        whileHover={{ scale: 1.2 }}
        transition={{ type: "spring", stiffness: 400, damping: 10 }}
      >
        <item.icon className="w-5 h-5 text-muted-foreground transition-all duration-1000 group-hover:text-primary" 
          style={{ color: 'var(--scene-accent)' }}
        />
      </motion.div>
      <span className="absolute -top-10 scale-0 group-hover:scale-100 glass-strong rounded-lg px-3 py-1 text-xs font-medium text-foreground opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none whitespace-nowrap">
        {item.label}
      </span>
    </motion.a>
  );
}

export default function FloatingDock() {
  return (
    <motion.nav
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1, duration: 0.8, ease: "easeOut" }}
      className="fixed bottom-12 md:bottom-8 left-1/2 -translate-x-1/2 z-50 px-4"
    >
      <div className="glass-strong rounded-full px-4 py-2 flex items-center gap-1 md:gap-2 border border-white/20 shadow-2xl backdrop-blur-3xl">
        {navItems.map((item) => (
          <MagneticDockItem key={item.label} item={item} />
        ))}
      </div>
    </motion.nav>
  );
}
