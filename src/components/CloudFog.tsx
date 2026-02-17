import { motion } from "framer-motion";

export default function CloudFog() {
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
            {/* 
        This uses SVG filters to generate a realistic cloud texture.
        The feTurbulence creates the noise, and feDisplacementMap distorts it.
      */}
            <svg className="invisible absolute w-0 h-0">
                <defs>
                    <filter id="cloud-filter">
                        <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="4" seed="1" />
                        <feDisplacementMap in="SourceGraphic" scale="180" />
                        <feGaussianBlur stdDeviation="15" />
                        <feColorMatrix type="matrix" values="1 0 0 0 1  0 1 0 0 1  0 0 1 0 1  0 0 0 1 -1" />
                    </filter>
                </defs>
            </svg>

            {/* Fly-through Cloud Layers */}
            {[0, 1, 2, 3].map((i) => (
                <motion.div
                    key={i}
                    initial={{ scale: 0.5, opacity: 0, z: 0 }}
                    animate={{
                        scale: [0.5, 3],
                        opacity: [0, 0.6, 0], // Subtle opacity to not overwpower background
                        z: [0, 500]
                    }}
                    transition={{
                        duration: 20,
                        repeat: Infinity,
                        delay: i * 5,
                        ease: "linear",
                    }}
                    className="absolute inset-0 flex items-center justify-center transform-gpu origin-center"
                    style={{ willChange: "transform, opacity" }}
                >
                    {/* Cloud Shape with Filter - Pure White, No Tint */}
                    <div
                        className="w-[800px] h-[600px] bg-white rounded-full opacity-30 filter blur-xl"
                        style={{
                            boxShadow: "inset 0 0 100px 50px rgba(255,255,255,0.2)",
                            filter: "url(#cloud-filter) blur(20px)",
                            background: "radial-gradient(circle, rgba(255,255,255,0.6) 0%, rgba(255,255,255,0) 70%)"
                        }}
                    />
                </motion.div>
            ))}
        </div>
    );
}
