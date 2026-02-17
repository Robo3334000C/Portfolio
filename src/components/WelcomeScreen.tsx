import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const greetings = [
    { text: "नमस्ते", lang: "Hindi" },
    { text: "নমস্কার", lang: "Bengali" },
    { text: "કેમ છો", lang: "Gujarati" },
    { text: "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ", lang: "Punjabi" },
    { text: "नमस्कार", lang: "Marathi" },
    { text: "Vanakkam", lang: "Tamil" },
    { text: "Welcome", lang: "English" },
];

const rocketEmojis = ["🚀", "🛸", "✨", "🌟", "☄️", "💫", "🪐", "⭐"];

interface WelcomeScreenProps {
    onLoadingComplete: () => void;
}

const FlyingObject = ({ delay, emoji }: { delay: number; emoji: string }) => {
    const startX = Math.random() * 90 + 5;
    const startY = Math.random() * 85 + 5;
    const endX = Math.random() * 90 + 5;
    const endY = Math.random() * 85 + 5;
    const midX = Math.random() * 90 + 5;
    const midY = Math.random() * 85 + 5;
    const mid2X = Math.random() * 90 + 5;
    const mid2Y = Math.random() * 85 + 5;
    const duration = 5 + Math.random() * 3;
    const size = 20 + Math.random() * 16;

    return (
        <motion.div
            className="absolute pointer-events-none select-none"
            style={{ fontSize: `${size}px`, filter: "drop-shadow(0 0 6px rgba(255,255,255,0.4))" }}
            initial={{
                left: `${startX}%`,
                top: `${startY}%`,
                opacity: 0,
                scale: 0.3,
            }}
            animate={{
                left: [`${startX}%`, `${midX}%`, `${mid2X}%`, `${endX}%`],
                top: [`${startY}%`, `${midY}%`, `${mid2Y}%`, `${endY}%`],
                opacity: [0, 0.9, 0.9, 0],
                scale: [0.3, 1.2, 0.8, 1.1],
                rotate: [0, 120, 240, 360],
            }}
            transition={{
                duration,
                repeat: Infinity,
                ease: "easeInOut",
                delay,
            }}
        >
            {emoji}
        </motion.div>
    );
};

export default function WelcomeScreen({ onLoadingComplete }: WelcomeScreenProps) {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        // Show each greeting for a short duration
        const interval = setInterval(() => {
            setIndex((prev) => {
                if (prev === greetings.length - 1) {
                    clearInterval(interval);
                    setTimeout(onLoadingComplete, 1000); // Wait a bit after last greeting before finishing
                    return prev;
                }
                return prev + 1;
            });
        }, 800); // Duration per greeting

        return () => clearInterval(interval);
    }, [onLoadingComplete]);

    return (
        <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black overflow-hidden"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
        >
            {/* Background gradient layer (bottom) */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-neutral-800/20 via-black to-black pointer-events-none z-0" />

            {/* Flying rockets (middle) */}
            <div className="absolute inset-0 pointer-events-none z-[1]">
                {[...Array(8)].map((_, i) => (
                    <FlyingObject key={i} delay={i * 0.5} emoji={rocketEmojis[i % rocketEmojis.length]} />
                ))}
            </div>

            {/* Greeting text (top) */}
            <AnimatePresence mode="wait">
                <motion.h1
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                    className="text-4xl md:text-6xl font-bold text-white font-display relative z-10"
                >
                    {greetings[index].text}
                </motion.h1>
            </AnimatePresence>
        </motion.div>
    );
}
