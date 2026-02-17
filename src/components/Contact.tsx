import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Instagram } from "lucide-react";

const socials = [
  { icon: Github, label: "GitHub", href: "https://github.com/Robo3334000C" },
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/sundar-kumar-sahu-552440281" },
  { icon: Instagram, label: "Instagram", href: "https://www.instagram.com/sundar.sahu.549/" },
];

const FallingText = ({ text, delay = 0, className = "" }: { text: string; delay?: number; className?: string }) => {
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
            delay: delay + index * 0.03, // Stagger effect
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
          <span className="gradient-text">Extraordinary</span>
        </h2>
        <p className="text-muted-foreground mb-10 max-w-md mx-auto">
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
          {socials.map((s, i) => {
            const isMailto = s.href.startsWith("mailto:");
            return (
              <motion.a
                key={s.label}
                href={s.href}
                target={isMailto ? undefined : "_blank"}
                rel={isMailto ? undefined : "noopener noreferrer"}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                className="glass rounded-xl w-12 h-12 flex items-center justify-center hover:bg-primary/10 transition-colors duration-300"
                aria-label={s.label}
              >
                <s.icon className="w-5 h-5 text-muted-foreground hover:text-primary transition-colors" />
              </motion.a>
            );
          })}
        </div>
      </motion.div>

    </section>
  );
}
