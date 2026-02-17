import { motion, AnimatePresence, useInView } from "framer-motion";
import { useEffect, useState, useCallback, useRef } from "react";
import { RotateCcw, Play } from "lucide-react";
import CloudFog from "./CloudFog";

const skills = [
    {
        name: "Java",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
        level: 90,
        color: "#f89820",
    },
    {
        name: "Python",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
        level: 85,
        color: "#3776ab",
    },
    {
        name: "SQL",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
        level: 85,
        color: "#00758f",
    },
    {
        name: "Prompt Engineering",
        icon: "https://api.iconify.design/carbon/machine-learning-model.svg?color=%2338bdf8",
        level: 80,
        color: "#38bdf8",
    },
];

type Phase = "idle" | "slideshow" | "cards";

export default function SkillsCarousel() {
    const [phase, setPhase] = useState<Phase>("idle");
    const [currentSlide, setCurrentSlide] = useState(0);
    const containerRef = useRef(null);
    const isInView = useInView(containerRef, { amount: 0.3, once: false });

    // Auto-start slideshow when in view
    useEffect(() => {
        if (isInView) {
            setCurrentSlide(0);
            setPhase("slideshow");
        } else {
            setPhase("idle");
        }
    }, [isInView]);

    // Auto-advance slides
    useEffect(() => {
        if (phase !== "slideshow") return;

        if (currentSlide >= skills.length) {
            // All slides shown, transition to cards
            const timer = setTimeout(() => setPhase("cards"), 600);
            return () => clearTimeout(timer);
        }

        const timer = setTimeout(() => {
            setCurrentSlide((prev) => prev + 1);
        }, 1200);

        return () => clearTimeout(timer);
    }, [phase, currentSlide]);

    return (
        <div ref={containerRef} className="w-full py-12">
            <div className="text-center mb-8">
                <p className="text-primary font-display italic text-2xl md:text-3xl font-semibold">
                    My Skills
                </p>
                <p className="text-muted-foreground text-sm mt-1">
                    Modern Applications | Modern Technologies
                </p>
            </div>

            {/* Background Fog */}
            <CloudFog />

            {/* Slideshow / Cards container */}
            <div className="relative mx-auto max-w-3xl z-10" style={{ minHeight: "220px" }}>

                {/* PHASE: Slideshow - show skills one by one */}
                {phase === "slideshow" && currentSlide < skills.length && (
                    <div className="flex items-center justify-center" style={{ minHeight: "220px" }}>
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={currentSlide}
                                initial={{ opacity: 0, scale: 0.5, y: 40 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.8, y: -30 }}
                                transition={{ duration: 0.5, ease: "easeOut" }}
                                className="flex flex-col items-center gap-4"
                            >
                                <motion.div
                                    className="w-24 h-24 md:w-28 md:h-28 rounded-2xl flex items-center justify-center p-4"
                                    style={{
                                        background: `linear-gradient(135deg, ${skills[currentSlide].color}20, ${skills[currentSlide].color}10)`,
                                        border: `2px solid ${skills[currentSlide].color}40`,
                                        boxShadow: `0 0 30px ${skills[currentSlide].color}20`,
                                    }}
                                    animate={{
                                        boxShadow: [
                                            `0 0 20px ${skills[currentSlide].color}20`,
                                            `0 0 40px ${skills[currentSlide].color}40`,
                                            `0 0 20px ${skills[currentSlide].color}20`,
                                        ],
                                    }}
                                    transition={{ duration: 1.5, repeat: Infinity }}
                                >
                                    <img
                                        src={skills[currentSlide].icon}
                                        alt={skills[currentSlide].name}
                                        className="w-16 h-16 md:w-20 md:h-20 object-contain"
                                    />
                                </motion.div>
                                <motion.p
                                    className="text-xl md:text-2xl font-display font-bold text-foreground"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.2 }}
                                >
                                    {skills[currentSlide].name}
                                </motion.p>
                                <motion.div
                                    className="h-1.5 rounded-full bg-secondary overflow-hidden w-40"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.3 }}
                                >
                                    <motion.div
                                        className="h-full rounded-full"
                                        style={{ backgroundColor: skills[currentSlide].color }}
                                        initial={{ width: 0 }}
                                        animate={{ width: `${skills[currentSlide].level}%` }}
                                        transition={{ delay: 0.4, duration: 0.6, ease: "easeOut" }}
                                    />
                                </motion.div>
                                <motion.p
                                    className="text-sm text-muted-foreground"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.5 }}
                                >
                                    {skills[currentSlide].level}% Proficiency
                                </motion.p>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                )}

                {/* PHASE: Cards - all skills in a grid */}
                {(phase === "cards") && (
                    <motion.div
                        className="relative h-[400px] w-full flex items-center justify-center mt-10 perspective-[1000px]"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5 }}
                    >
                        {skills.map((skill, i) => {
                            const rotation = (i - (skills.length - 1) / 2) * 10; // Fan out by 10 degrees
                            const xOffset = (i - (skills.length - 1) / 2) * 40; // Spread horizontally

                            return (
                                <motion.div
                                    key={skill.name}
                                    className="absolute w-56 h-72 glass rounded-2xl p-6 flex flex-col items-center justify-between glow-border cursor-pointer shadow-2xl origin-bottom"
                                    initial={{
                                        opacity: 0,
                                        y: 100,
                                        rotate: rotation,
                                        x: xOffset,
                                        scale: 0.8
                                    }}
                                    animate={{
                                        opacity: 1,
                                        y: 0,
                                        rotate: rotation,
                                        x: xOffset,
                                        scale: 1
                                    }}
                                    transition={{
                                        delay: i * 0.1,
                                        duration: 0.6,
                                        type: "spring",
                                        stiffness: 150,
                                        damping: 15
                                    }}
                                    whileHover={{
                                        scale: 1.1,
                                        y: -40,
                                        rotate: 0,
                                        zIndex: 10,
                                        transition: { duration: 0.3 }
                                    }}
                                    style={{
                                        background: `linear-gradient(135deg, ${skill.color}15, ${skill.color}05)`,
                                        border: `1px solid ${skill.color}40`,
                                        zIndex: i,
                                    }}
                                >
                                    <div className="absolute top-2 right-3 text-xs opacity-50 font-mono">
                                        {i + 1}
                                    </div>

                                    <div
                                        className="w-20 h-20 rounded-xl flex items-center justify-center p-3 mt-4"
                                        style={{
                                            background: `linear-gradient(135deg, ${skill.color}20, ${skill.color}10)`,
                                            border: `1px solid ${skill.color}30`,
                                            boxShadow: `0 0 20px ${skill.color}10`,
                                        }}
                                    >
                                        <img
                                            src={skill.icon}
                                            alt={skill.name}
                                            className="w-12 h-12 object-contain"
                                        />
                                    </div>

                                    <div className="text-center w-full">
                                        <p className="text-lg font-bold text-foreground mb-1">{skill.name}</p>
                                        <p className="text-xs text-muted-foreground mb-3">{skill.level}% Mastery</p>

                                        <div className="w-full h-1.5 rounded-full bg-secondary overflow-hidden">
                                            <motion.div
                                                className="h-full rounded-full"
                                                style={{ backgroundColor: skill.color }}
                                                initial={{ width: 0 }}
                                                animate={{ width: `${skill.level}%` }}
                                                transition={{ delay: 0.5 + i * 0.1, duration: 0.6 }}
                                            />
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </motion.div>
                )}
            </div>
        </div>
    );
}
