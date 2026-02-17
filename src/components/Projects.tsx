import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { ExternalLink, Github, Bot, LucideIcon } from "lucide-react";
import { useRef } from "react";

interface Project {
  title: string;
  description: string;
  tags: string[];
  image: string;
  icon?: LucideIcon;
  link?: string;
  github?: string;
  color: string; // Vibrant background color
  textColor: string; // Text color for contrast
}

const projects: Project[] = [
  {
    title: "Bus Reservation System",
    description: "A robust Java-based ticket booking platform with SQL database integration for efficient inter-city travel management.",
    tags: ["Java", "SQL", "JDBC"],
    image: "/bus-reservation.jpg",
    link: "#",
    github: "#",
    color: "#FFB020", // Vibrant Yellow-Orange
    textColor: "#1a1a1a"
  },
  {
    title: "MeetAI Interview Bot",
    description: "An intelligent mock interview assistant using Python and NLP to help students prepare for technical careers.",
    tags: ["Python", "NLP", "AI/ML"],
    image: "/ai-bot-logo.svg",
    icon: Bot,
    link: "#",
    github: "#",
    color: "#14F195", // Vibrant Mint Green
    textColor: "#003322"
  },
  {
    title: "Domain Recommender",
    description: "Machine Learning system to guide first-year CSE students in selecting specializations based on their interests.",
    tags: ["Python", "Scikit-learn", "Data Mining"],
    image: "/confused-student.svg",
    link: "#",
    github: "#",
    color: "#FF4D4D", // Vibrant Red-Orange
    textColor: "#2a0a0a"
  },
  {
    title: "Corporate Matchmaker",
    description: "A full-stack analytics platform connecting BDAs with companies using data-driven matching algorithms.",
    tags: ["React", "Node.js", "Analytics"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    link: "#",
    github: "#",
    color: "#9945FF", // Vibrant Purple
    textColor: "#ffffff"
  },
];

const Card = ({
  project,
  index,
  progress,
  range,
  targetScale
}: {
  project: Project;
  index: number;
  progress: MotionValue<number>;
  range: [number, number];
  targetScale: number;
}) => {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start end', 'start start']
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [2, 1]);
  const scale = useTransform(progress, range, [1, targetScale]);

  return (
    <div ref={container} className="h-screen flex items-center justify-center sticky top-0">
      <motion.div
        style={{
          scale,
          backgroundColor: project.color,
          top: `calc(-5vh + ${index * 50}px)`
        }}
        className="flex flex-col relative w-full h-[90vh] rounded-[2.5rem] p-8 md:p-14 origin-top overflow-hidden shadow-2xl"
      >
        <div className="flex flex-col md:flex-row gap-12 h-full">
          <div className="w-full md:w-[40%] flex flex-col justify-center order-2 md:order-1 relative z-10">
            <div>
              <div className="flex items-center gap-4 mb-8">
                {project.icon && <project.icon className="w-10 h-10" style={{ color: project.textColor }} />}
                <h2 className="text-4xl md:text-5xl font-display font-bold leading-tight" style={{ color: project.textColor }}>
                  {project.title}
                </h2>
              </div>
              <p className="text-lg md:text-xl leading-relaxed mb-10 opacity-90" style={{ color: project.textColor }}>
                {project.description}
              </p>

              <div className="flex flex-wrap gap-3 mb-10">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-4 py-2 rounded-full text-sm font-bold tracking-wide border"
                    style={{
                      backgroundColor: 'rgba(255,255,255,0.2)',
                      color: project.textColor,
                      borderColor: 'rgba(0,0,0,0.05)'
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-6">
              <a href={project.link} className="flex items-center gap-2 text-base font-bold transition-transform hover:scale-105" style={{ color: project.textColor }}>
                <ExternalLink className="w-5 h-5" /> Live Demo
              </a>
              <a href={project.github} className="flex items-center gap-2 text-base font-bold transition-transform hover:scale-105" style={{ color: project.textColor }}>
                <Github className="w-5 h-5" /> Source Code
              </a>
            </div>
          </div>

          <div className="w-full md:w-[60%] h-full rounded-2xl overflow-hidden relative order-1 md:order-2 shadow-inner">
            <motion.div className="w-full h-full" style={{ scale: imageScale }}>
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default function Projects() {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start start', 'end end']
  });

  return (
    <div ref={container} id="projects" className="relative mt-32 mb-32 section-padding px-4 md:px-8 max-w-[1800px] mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-32 text-center"
      >
        <p className="text-sm tracking-[0.3em] uppercase text-primary mb-2">Portfolio</p>
        <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground">
          Selected Work
        </h2>
      </motion.div>

      <div className="flex flex-col">
        {projects.map((project, i) => {
          const targetScale = 1 - ((projects.length - i) * 0.05);
          return (
            <Card
              key={i}
              index={i}
              project={project}
              progress={scrollYProgress}
              range={[i * 0.25, 1]}
              targetScale={targetScale}
            />
          );
        })}
      </div>
    </div>
  );
}
