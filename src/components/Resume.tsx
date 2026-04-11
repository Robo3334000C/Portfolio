import { motion, useScroll } from "framer-motion";

import { Download, Calendar, MapPin, Briefcase } from "lucide-react";
import { useRef } from "react";
import SkillCloud from "./SkillCloud";
const technicalSkills = [
  { name: "Java", level: 90 },
  { name: "Python", level: 85 },
  { name: "SQL", level: 85 },
  { name: "Prompt Engineering", level: 80 },
];

const softSkills = [
  { name: "Effective Communication", level: 95 },
  { name: "Technical Presentation", level: 90 },
  { name: "Team Leadership", level: 85 },
];

const experience = [
  {
    role: "Business Development Intern",
    company: "Mamo Technolabs LLP",
    period: "2026 — Present",
    location: "Vadodara, Gujarat",
  },
  {
    role: "CSE Student",
    company: "Parul University",
    period: "2022 — Present",
    location: "Vadodara, India",
  },
];

const education = [
  {
    degree: "Secondary Education (Class 10)",
    institution: "St. Joseph's School (CISCE)",
    period: "Completed 2020",
    status: "Foundation in Sciences",
  },
  {
    degree: "Higher Secondary (Class 12)",
    institution: "Kendriya Vidyalaya No. 2",
    period: "Completed 2022",
    status: "Major in PCM",
  },
  {
    degree: "B.Tech in Computer Science",
    institution: "Parul University",
    period: "2022 — Present",
    status: "Full Stack Specialization",
  }
];

export default function Resume() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });




  return (
    <section id="resume" ref={containerRef} className="section-padding max-w-7xl mx-auto relative overflow-hidden">

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="flex items-end justify-between mb-16 flex-wrap gap-4 relative z-10"
      >
        <div>
          <p className="text-sm tracking-[0.3em] uppercase text-primary mb-2">Background</p>
          <h2 className="display-fluid">
            Resume
          </h2>
        </div>
        <a
          href="/Sundar Kumar Sahu tcs.pdf"
          download="Sundar_Kumar_Sahu_Resume.pdf"
          className="glass rounded-xl px-5 py-3 flex items-center gap-2 text-sm font-medium text-foreground hover:bg-primary/10 transition-colors glow-border"
        >
          <Download className="w-4 h-4 text-primary" />
          Download PDF
        </a>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-fr relative z-10">
        {/* Experience - Large Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="md:col-span-8 glass rounded-3xl p-8 glow-border flex flex-col justify-between"
        >
          <div>
            <h3 className="text-xl font-display font-bold text-foreground mb-8 flex items-center gap-3">
              <Briefcase className="w-6 h-6 text-primary" /> Experience
            </h3>
            <div className="space-y-8">
              {experience.map((exp, i) => (
                <div key={exp.role} className="relative pl-6 border-l border-primary/20">
                  <div className="absolute left-[-5px] top-2 w-[9px] h-[9px] rounded-full bg-primary transition-colors duration-1000" style={{ backgroundColor: 'hsl(var(--scene-accent))' }} />
                  <h3 className="text-xl font-bold mb-1 text-white contrast-text">{exp.role}</h3>
                  <p className="text-primary font-bold mb-3 transition-colors duration-1000" style={{ color: 'hsl(var(--scene-accent))' }}>{exp.company}</p>
                  <div className="flex items-center gap-4 mt-2 text-sm text-white/70 contrast-text">
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {exp.period}</span>
                    <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {exp.location}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Professional Skills - Smaller Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="md:col-span-4 glass rounded-3xl p-8 glow-border"
        >
          <h3 className="text-xl font-display font-bold text-foreground mb-8">Professional</h3>
          <div className="space-y-6">
            {softSkills.map((skill) => (
              <div key={skill.name}>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-white font-bold contrast-text">{skill.name}</span>
                  <span className="text-white/80 font-bold">{skill.level}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-secondary/30 overflow-hidden backdrop-blur-md">
                  <motion.div
                    className="h-full rounded-full transition-all duration-1000 shadow-[0_0_15px_rgba(var(--scene-accent),0.4)]"
                    style={{ backgroundColor: 'hsl(var(--scene-accent))' }}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: "easeOut" }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Technical Skills - Medium Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="md:col-span-5 glass rounded-3xl p-8 glow-border"
        >
          <h3 className="text-xl font-display font-bold text-foreground mb-8">Technical Stack</h3>
          <div className="space-y-6">
            {technicalSkills.map((skill) => (
              <div key={skill.name}>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-white font-bold contrast-text">{skill.name}</span>
                  <span className="text-white/80 font-bold">{skill.level}%</span>
                </div>
                <div className="h-2 rounded-full bg-secondary overflow-hidden">
                  <motion.div
                    className="h-full rounded-full bg-primary/60"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: "easeOut" }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Education - Medium Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="md:col-span-7 glass rounded-3xl p-8 glow-border"
        >
          <h3 className="text-xl font-display font-bold text-foreground mb-8 flex items-center gap-3">
            <Calendar className="w-6 h-6 text-primary" /> Education
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {education.map((edu) => (
              <div key={edu.degree} className="space-y-1">
                <h4 className="font-display font-bold text-white leading-tight contrast-text">{edu.degree}</h4>
                <p className="text-primary text-sm">{edu.institution}</p>
                <p className="text-xs text-white/60 contrast-text">{edu.period}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Skill Cloud - Decorative Bottom Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="md:col-span-12 glass rounded-[2.5rem] p-8 h-80 glow-border overflow-hidden"
        >
          <div className="flex flex-col md:flex-row h-full items-center gap-8">
            <div className="md:w-1/3">
              <h3 className="text-2xl font-display font-bold text-foreground mb-2 text-center md:text-left">Tech Universe</h3>
              <p className="text-muted-foreground text-sm text-center md:text-left">A 3D visualization of the core languages and frameworks in my current rotation.</p>
            </div>
            <div className="md:w-2/3 h-full w-full">
              <SkillCloud />
            </div>
          </div>
        </motion.div>
      </div>


    </section>
  );
}
