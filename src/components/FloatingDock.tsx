import { Home, FolderOpen, Briefcase, Mail } from "lucide-react";
import { motion } from "framer-motion";

const navItems = [
  { icon: Home, label: "Home", href: "#home" },
  { icon: FolderOpen, label: "Projects", href: "#projects" },
  { icon: Briefcase, label: "Resume", href: "#resume" },
  { icon: Mail, label: "Contact", href: "#contact" },
];

export default function FloatingDock() {
  return (
    <motion.nav
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1, duration: 0.6, ease: "easeOut" }}
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50"
    >
      <div className="glass-strong rounded-2xl px-2 py-2 flex gap-1 glow-border">
        {navItems.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className="group relative flex items-center justify-center w-12 h-12 rounded-xl transition-all duration-300 hover:bg-primary/10"
          >
            <item.icon className="w-5 h-5 text-muted-foreground transition-colors duration-300 group-hover:text-primary" />
            <span className="absolute -top-10 glass-strong rounded-lg px-3 py-1 text-xs font-medium text-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap">
              {item.label}
            </span>
          </a>
        ))}
      </div>
    </motion.nav>
  );
}
