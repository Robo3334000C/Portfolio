import { motion, useScroll, useTransform, useMotionValue, MotionValue, useSpring, useInView } from "framer-motion";
import { ExternalLink, Github, Bot, LucideIcon } from "lucide-react";
import { useRef, useEffect } from "react";
interface Project {
  title: string;
  description: string;
  tags: string[];
  image: string;
  icon?: LucideIcon;
  link?: string;
  github?: string;
}

const projects: Project[] = [
  {
    title: "Bus Reservation System",
    description: "A robust Java-based ticket booking platform with SQL database integration for efficient inter-city travel management.",
    tags: ["Java", "SQL", "JDBC"],
    image: "/Bus-reservation.mp4",
    link: "#",
    github: "#"
  },
  {
    title: "MeetAI Interview Bot",
    description: "An intelligent mock interview assistant using Python and NLP to help students prepare for technical careers.",
    tags: ["Python", "NLP", "AI/ML"],
    image: "/Interview-prep.mp4",
    icon: Bot,
    link: "#",
    github: "#"
  },
  {
    title: "Domain Recommender",
    description: "Machine Learning system to guide first-year CSE students in selecting specializations based on their interests.",
    tags: ["Python", "Scikit-learn", "Data Mining"],
    image: "/Confused-student.mp4",
    link: "#",
    github: "#"
  },
  {
    title: "Corporate Matchmaker",
    description: "A full-stack analytics platform connecting BDAs with companies using data-driven matching algorithms.",
    tags: ["React", "Node.js", "Analytics"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    link: "#",
    github: "#"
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
  const container = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const videoSrcRef = useRef<string>(project.image); // Store original src
  const isVideoInView = useInView(container, { margin: "100px 0px 100px 0px" });

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    
    if (isVideoInView) {
      // Restore src if it was released, then play
      if (!video.src || video.src === '') {
        video.src = videoSrcRef.current;
      }
      video.play().catch(() => {});
    } else {
      // Aggressively release video buffers to free RAM & GPU
      video.pause();
      video.removeAttribute('src');
      video.load(); // Forces the browser to release all internal buffers
    }
  }, [isVideoInView]);

  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start end', 'start start']
  });

  // Smooth spring physics for buttery fluidity
  const springConfig = { stiffness: 40, damping: 20, mass: 1, restDelta: 0.001 };

  const rawImageScale = useTransform(scrollYProgress, [0, 1], [1.5, 1]);
  const imageScale = useSpring(rawImageScale, springConfig);

  const rawScale = useTransform(progress, range, [1, targetScale]);
  const scale = useSpring(rawScale, springConfig);

  // Tilt Logic - Disabled on mobile for performance and touch friendliness
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  
  const rotateX = useSpring(useTransform(y, [0, 1], [6, -6]), { stiffness: 60, damping: 25 });
  const rotateY = useSpring(useTransform(x, [0, 1], [-6, 6]), { stiffness: 60, damping: 25 });

  function handleMouseMove(e: React.MouseEvent) {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width);
    y.set((e.clientY - rect.top) / rect.height);
  }

  function handleMouseLeave() {
    x.set(0.5);
    y.set(0.5);
  }

  const rawYParallax = useTransform(scrollYProgress, [0, 1], [30, -30]);
  const yParallax = useSpring(rawYParallax, springConfig);

  return (
    <div ref={container} className="min-h-[100dvh] w-full flex items-center justify-center sticky top-0 py-4 md:py-0 px-4 md:px-8">
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="flex flex-col relative w-full max-w-7xl mx-auto h-[85dvh] max-h-[850px] md:h-[70vh] rounded-[2rem] md:rounded-[3rem] p-6 md:p-14 overflow-hidden shadow-2xl glass group/card"
        style={{
          scale,
          top: `calc(-2dvh + ${index * 20}px)`,
          rotateX: typeof window !== 'undefined' && window.innerWidth > 768 ? rotateX : 0,
          rotateY: typeof window !== 'undefined' && window.innerWidth > 768 ? rotateY : 0,
          perspective: 1200,
          willChange: "transform, opacity", // Fixed GPU Hint
        }}
      >
        <div className="flex flex-col md:flex-row gap-6 md:gap-12 h-full">
          <div className="w-full md:w-[45%] flex flex-col justify-center order-2 md:order-1 relative z-10 overflow-y-auto md:overflow-visible pr-2">
            <motion.div style={{ y: typeof window !== 'undefined' && window.innerWidth > 768 ? yParallax : 0 }}>
              <div className="flex items-center gap-3 md:gap-4 mb-4 md:mb-6">
                {project.icon && <project.icon className="w-6 h-6 md:w-8 md:h-8 text-foreground" />}
                <h2 className="text-2xl md:text-5xl font-display font-bold text-white space-heading">
                  {project.title}
                </h2>
              </div>
              <p className="text-base md:text-xl leading-relaxed mb-6 md:mb-8 text-white/90 font-medium contrast-text tracking-wide">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-8">
                {project.tags.map(tag => (
                  <span key={tag} className="px-3 py-1 rounded-full text-xs font-bold border border-white/10 bg-white/5 text-white transition-colors duration-1000"
                    style={{ borderColor: 'hsla(var(--scene-accent), 0.2)' }}>
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-6">
                <a href={project.github} className="flex items-center gap-2 font-bold hover:scale-110 transition-transform text-foreground hover:text-primary">
                  <Github className="w-5 h-5" /> Code
                </a>
                <a href={project.link} className="flex items-center gap-2 font-bold hover:scale-110 transition-transform text-foreground hover:text-primary">
                  <ExternalLink className="w-5 h-5" /> Live
                </a>
              </div>
            </motion.div>
          </div>
          <div className="w-full md:w-[55%] h-full rounded-2xl overflow-hidden relative order-1 md:order-2 bg-black/20">
            <motion.div className="w-full h-full" style={{ scale: imageScale }}>
              {project.image.endsWith('.mp4') ? (
                <video 
                  ref={videoRef}
                  preload="none"
                  src={project.image} 
                  loop 
                  muted 
                  playsInline
                  disablePictureInPicture
                  disableRemotePlayback
                  className="w-full h-full object-cover"
                  style={{ maxWidth: '720px', maxHeight: '480px', width: '100%', height: '100%' }}
                />
              ) : (
                <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
              )}
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default function Projects() {
  const container = useRef(null);
  const isInView = useInView(container, { amount: 0.1, once: false });
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start start', 'end end']
  });

  return (
    <div ref={container} id="projects" className="relative mt-32 px-4 overflow-hidden">
      <div className="relative z-10 mb-20 text-center max-w-7xl mx-auto">
        <p className="text-sm tracking-[0.3em] uppercase text-primary mb-2">Featured</p>
        <h2 className="display-fluid normal-case">Selected Works</h2>
      </div>
      <div>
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
