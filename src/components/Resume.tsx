import { motion, useScroll, useTransform } from "framer-motion";
import { Download, Calendar, MapPin } from "lucide-react";
import { useRef } from "react";
import SkillCloud from "./SkillCloud";
import SkillsCarousel from "./SkillsCarousel";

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
    period: "2023",
    location: "Remote / Hybrid",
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

  const spaceshipX = useTransform(scrollYProgress, [0, 1], ["-150%", "200%"]);
  const spaceshipY = useTransform(scrollYProgress, [0, 1], ["50%", "80%"]);
  const spaceshipRotate = useTransform(scrollYProgress, [0, 1], [0, 10]);

  return (
    <section id="resume" ref={containerRef} className="section-padding max-w-7xl mx-auto relative overflow-hidden">
      {/* Spaceship Background Animation */}
      <motion.div
        style={{
          x: spaceshipX,
          y: spaceshipY,
          rotate: spaceshipRotate,
        }}
        className="absolute left-0 top-0 z-0 pointer-events-none w-[800px] md:w-[1500px] opacity-20 md:opacity-30"
      >
        <img
          src="/Shpaceship.png"
          alt="Spaceship"
          className="w-full h-auto drop-shadow-[0_0_30px_rgba(56,189,248,0.3)]"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="flex items-end justify-between mb-16 flex-wrap gap-4 relative z-10"
      >
        <div>
          <p className="text-sm tracking-[0.3em] uppercase text-primary mb-2">Background</p>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground">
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 relative z-10">
        {/* Experience & Education */}
        <div>
          {/* Education */}
          <h3 className="text-lg font-display font-semibold text-foreground mb-6">Education</h3>
          <div className="space-y-6 mb-12">
            {education.map((edu, i) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="glass rounded-xl p-5 glow-border"
              >
                <h4 className="font-display font-semibold text-foreground">{edu.degree}</h4>
                <p className="text-primary text-sm font-medium mt-1">{edu.institution}</p>
                <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" /> {edu.period}
                  </span>
                  <span className="flex items-center gap-1">
                    {edu.status}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          <h3 className="text-lg font-display font-semibold text-foreground mb-6">Experience</h3>
          <div className="space-y-6">
            {experience.map((exp, i) => (
              <motion.div
                key={exp.role}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="glass rounded-xl p-5 glow-border"
              >
                <h4 className="font-display font-semibold text-foreground">{exp.role}</h4>
                <p className="text-primary text-sm font-medium mt-1">{exp.company}</p>
                <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" /> {exp.period}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> {exp.location}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Skills */}
        <div>
          <h3 className="text-lg font-display font-semibold text-foreground mb-6">Technical Skills</h3>
          <div className="space-y-5 mb-10">
            {technicalSkills.map((skill, i) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
              >
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-foreground font-medium">{skill.name}</span>
                  <span className="text-muted-foreground">{skill.level}%</span>
                </div>
                <div className="h-2 rounded-full bg-secondary overflow-hidden">
                  <motion.div
                    className="h-full rounded-full skill-bar"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.08, duration: 0.8, ease: "easeOut" }}
                  />
                </div>
              </motion.div>
            ))}
          </div>

          <h3 className="text-lg font-display font-semibold text-foreground mb-6">Professional Skills</h3>
          <div className="space-y-5 mb-10">
            {softSkills.map((skill, i) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
              >
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-foreground font-medium">{skill.name}</span>
                  <span className="text-muted-foreground">{skill.level}%</span>
                </div>
                <div className="h-2 rounded-full bg-secondary overflow-hidden">
                  <motion.div
                    className="h-full rounded-full bg-indigo-500"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.08, duration: 0.8, ease: "easeOut" }}
                  />
                </div>
              </motion.div>
            ))}
          </div>

          {/* 3D Skill Cloud */}
          <div className="glass rounded-2xl p-4 h-64 glow-border">
            <SkillCloud />
          </div>
        </div>
      </div>

      {/* 3D Rotating Skills Carousel */}
      <SkillsCarousel />
    </section>
  );
}
