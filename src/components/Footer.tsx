export default function Footer() {
    return (
        <footer className="relative w-full py-16 bg-black z-10">
            {/* Top Shadow transition to avoid harsh cut */}
            <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-transparent to-black -translate-y-[99%] pointer-events-none" />

            <div className="relative z-10 w-full text-center">
                <div className="max-w-3xl mx-auto px-6">
                    <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent mb-10 opacity-20" />
                    <p className="text-[10px] tracking-[0.6em] text-muted-foreground/30 font-medium">
                        © 2026 Sundar Kumar Sahu • All Rights Reserved
                    </p>
                </div>
            </div>
        </footer>
    );
}
