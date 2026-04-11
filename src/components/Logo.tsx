import { motion } from "framer-motion";

export default function Logo() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-8 left-8 z-50 flex items-center gap-3 group cursor-pointer"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      <div className="relative">
        <div className="absolute -inset-2 bg-primary/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <img
          src="/3d gen.png"
          alt="Portfolio Logo"
          className="w-12 h-12 md:w-16 md:h-16 object-contain relative z-10 drop-shadow-[0_0_10px_rgba(255,255,255,0.3)] group-hover:scale-110 transition-transform duration-500"
        />
      </div>
      <div className="flex flex-col">
        <span className="text-sm font-display font-bold tracking-tighter text-white contrast-text">
          SUNDAR
        </span>
        <span className="text-[10px] tracking-[0.3em] text-muted-foreground/60 uppercase">
          Engineer
        </span>
      </div>
    </motion.div>
  );
}
