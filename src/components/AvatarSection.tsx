import { motion } from "framer-motion";

export default function AvatarSection() {
    return (
        <section className="min-h-screen w-full flex items-center justify-center overflow-hidden relative">
            <div className="w-full h-full absolute inset-0 flex items-center justify-center">
                <motion.div
                    className="relative w-full h-full flex items-center justify-center"
                >
                    {/* Avatar Container - Full screen no boundaries */}
                    <div
                        className="relative w-full h-full flex items-center justify-center"
                    >
                        {/* User's 3D Avatar Video with Background Blending */}
                        <video
                            src="/sundar_welcome.mp4"
                            autoPlay
                            loop
                            muted
                            playsInline
                            className="w-full h-full object-contain mix-blend-screen"
                            style={{
                                maskImage: 'radial-gradient(circle at center, black 40%, transparent 85%)',
                                WebkitMaskImage: 'radial-gradient(circle at center, black 40%, transparent 85%)'
                            }}
                        />
                    </div>

                    {/* Floating Badge */}
                    <motion.div
                        className="absolute bottom-20 glass px-6 py-3 rounded-full text-sm font-semibold text-white border border-white/10 shadow-lg"
                    >
                        CSE Engineer
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
