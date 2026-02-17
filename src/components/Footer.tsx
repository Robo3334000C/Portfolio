import { motion } from "framer-motion";

export default function Footer() {
    return (
        <footer className="relative w-full pt-20 pb-0 overflow-hidden">
            <div className="relative z-10 border-t border-white/10 text-center py-8">
                <p className="text-xs text-blue-200/60">
                    © 2026 Portfolio. All rights reserved.
                </p>
            </div>

            {/* Ocean Waves Animation */}
            <div className="absolute bottom-0 left-0 right-0 h-48 overflow-hidden pointer-events-none z-0">
                {/* Back Wave */}
                <motion.div
                    animate={{ x: [-100, 0] }}
                    transition={{ ease: "linear", duration: 20, repeat: Infinity }}
                    className="absolute bottom-0 left-0 w-[200%] h-full opacity-60"
                >
                    <svg viewBox="0 0 1440 320" className="w-full h-full text-[#1e40af] fill-current transform scale-y-75 origin-bottom">
                        <path d="M0,192L48,197.3C96,203,192,213,288,229.3C384,245,480,267,576,250.7C672,235,768,181,864,181.3C960,181,1056,235,1152,234.7C1248,235,1344,181,1392,154.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
                    </svg>
                </motion.div>

                {/* Front Wave */}
                <motion.div
                    animate={{ x: [0, -100] }}
                    transition={{ ease: "linear", duration: 15, repeat: Infinity }}
                    className="absolute bottom-0 left-0 w-[200%] h-full opacity-80"
                >
                    <svg viewBox="0 0 1440 320" className="w-full h-full text-[#172554] fill-current ">
                        <path d="M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,224C672,245,768,267,864,261.3C960,256,1056,224,1152,197.3C1248,171,1344,149,1392,138.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
                    </svg>
                </motion.div>
            </div>

            {/* Ground Vegetation - Grass & Swamps */}
            <div className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none z-[1]">
                <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="w-full h-full absolute bottom-0">
                    {/* Background Static Swamp Mounds */}
                    <ellipse cx="15%" cy="120" rx="180" ry="40" fill="#1e293b" className="opacity-90" />
                    <ellipse cx="40%" cy="125" rx="150" ry="35" fill="#334155" className="opacity-80" />
                    <ellipse cx="65%" cy="120" rx="220" ry="50" fill="#1e293b" className="opacity-90" />
                    <ellipse cx="90%" cy="125" rx="160" ry="40" fill="#334155" className="opacity-80" />

                    {/* Dynamic Element Generation: Grass + Moving Swamps */}
                    {Array.from({ length: 180 }).map((_, i) => {
                        const x = Math.random() * 1440;
                        // 15% chance to be a small moving swamp/bush
                        const isSwamp = Math.random() > 0.85;
                        const delay = Math.random() * 2;
                        const duration = 3 + Math.random() * 4;
                        const swayType = ["animate-sway-slow", "animate-sway-medium", "animate-sway-fast"][Math.floor(Math.random() * 3)];

                        if (isSwamp) {
                            // Small Moving Swamp Mound / Bush
                            const size = 15 + Math.random() * 20; // Varied size
                            const color = ["#1e293b", "#334155", "#0f172a"][Math.floor(Math.random() * 3)];
                            return (
                                <g key={i} transform={`translate(${x}, 120)`}>
                                    {/* Semi-circle / Mound shape */}
                                    <path
                                        d={`M-${size},0 Q0,-${size * 1.2} ${size},0 Z`}
                                        fill={color}
                                        className={`${swayType} origin-bottom opacity-90`}
                                        style={{
                                            animationDelay: `${delay}s`,
                                            animationDuration: `${duration * 1.5}s`, // Move slower than grass
                                            transformOrigin: '0px 0px'
                                        }}
                                    />
                                </g>
                            );
                        } else {
                            // Grass Blade
                            const height = 30 + Math.random() * 50;
                            const width = 4 + Math.random() * 3;
                            const curve = (Math.random() - 0.5) * 20;
                            const color = ["#22c55e", "#16a34a", "#4ade80", "#15803d"][Math.floor(Math.random() * 4)];

                            return (
                                <g key={i} transform={`translate(${x}, 120)`}>
                                    <path
                                        d={`M-${width / 2},0 Q${curve},-${height / 2} 0,-${height} Q${-curve},-${height / 2} ${width / 2},0 Z`}
                                        fill={color}
                                        className={`${swayType} origin-bottom opacity-80`}
                                        style={{
                                            animationDelay: `${delay}s`,
                                            animationDuration: `${duration}s`,
                                            transformOrigin: '0px 0px'
                                        }}
                                    />
                                </g>
                            );
                        }
                    })}
                </svg>
            </div>

            {/* Flying Herons */}
            {[0, 1, 2].map((i) => (
                <motion.div
                    key={i}
                    initial={{ x: "-10vw", y: 0, opacity: 0 }}
                    animate={{
                        x: "110vw",
                        y: [0, -20, 0, 15, 0],
                        opacity: [0, 0.8, 0.8, 0.8, 0], // Fade in/out at edges
                    }}
                    transition={{
                        x: {
                            duration: 20 + Math.random() * 10,
                            repeat: Infinity,
                            ease: "linear",
                            delay: i * 8, // Staggered start
                        },
                        y: {
                            duration: 4 + Math.random() * 2,
                            repeat: Infinity,
                            ease: "easeInOut"
                        },
                        opacity: {
                            duration: 20 + Math.random() * 10,
                            repeat: Infinity,
                            ease: "linear",
                            delay: i * 8,
                            times: [0, 0.1, 0.5, 0.9, 1]
                        }
                    }}
                    className="absolute z-[1] pointer-events-none opacity-80"
                    style={{
                        top: `${10 + i * 15}%`, // Different heights
                        width: `${80 + i * 20}px`, // Slight size variation
                        height: `${80 + i * 20}px`
                    }}
                >
                    <svg viewBox="0 0 100 100" className="w-full h-full text-white/40 fill-current">
                        {/* Body */}
                        <path d="M10,50 Q30,40 50,50 T90,50 L80,60 L50,55 L20,60 Z" />

                        {/* Wing - Flapping Animation */}
                        <motion.path
                            d="M50,50 Q60,30 80,20 L85,25 L70,40 Z" // Up state
                            animate={{
                                d: [
                                    "M50,50 Q60,30 80,20 L85,25 L70,40 Z", // Up
                                    "M50,50 Q60,60 80,80 L85,75 L70,60 Z", // Down
                                    "M50,50 Q60,30 80,20 L85,25 L70,40 Z"  // Up
                                ]
                            }}
                            transition={{
                                duration: 0.6 + Math.random() * 0.2, // Random flap speed
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                        />
                    </svg>
                </motion.div>
            ))}

            {/* Coconut Tree - Simple SVG Illustration */}
            <motion.div
                initial={{ rotate: -5, opacity: 0 }}
                whileInView={{ rotate: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 2, ease: "easeOut" }}
                className="absolute bottom-0 right-0 md:right-10 w-64 md:w-80 h-auto z-[1] pointer-events-none origin-bottom-center"
            >
                <svg viewBox="0 0 200 300" className="w-full h-full drop-shadow-2xl" id="palm-tree">
                    <defs>
                        <filter id="glow">
                            <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
                            <feMerge>
                                <feMergeNode in="coloredBlur" />
                                <feMergeNode in="SourceGraphic" />
                            </feMerge>
                        </filter>
                    </defs>
                    {/* Trunk - lighter brown */}
                    <path d="M100,300 Q120,200 80,100" stroke="#8d6e63" strokeWidth="14" fill="none" strokeLinecap="round" />

                    {/* Leaves - lighter green with glow */}
                    <g transform="translate(80,100)" filter="url(#glow)">
                        <path d="M0,0 Q-30,-30 -60,0" stroke="#4ade80" strokeWidth="8" fill="none" className="animate-sway-slow opacity-90" />
                        <path d="M0,0 Q-20,-40 -40,-60" stroke="#22c55e" strokeWidth="8" fill="none" className="animate-sway-medium opacity-90" />
                        <path d="M0,0 Q20,-40 50,-50" stroke="#16a34a" strokeWidth="8" fill="none" className="animate-sway-fast opacity-90" />
                        <path d="M0,0 Q40,-20 70,10" stroke="#4ade80" strokeWidth="8" fill="none" className="animate-sway-medium opacity-90" />
                        <path d="M0,0 Q10,10 0,30" stroke="#22c55e" strokeWidth="8" fill="none" />
                        <path d="M0,0 Q-10,10 -30,20" stroke="#16a34a" strokeWidth="8" fill="none" />
                    </g>

                    {/* Coconuts - lighter brown */}
                    <circle cx="75" cy="105" r="5" fill="#a1887f" />
                    <circle cx="85" cy="105" r="5" fill="#8d6e63" />
                    <circle cx="80" cy="112" r="5" fill="#6d4c41" />
                </svg>
            </motion.div>
        </footer>
    );
}
