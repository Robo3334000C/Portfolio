
import { useRef, useEffect, useCallback, useState } from "react";
import { useLenis } from 'lenis/react';

interface SceneConfig {
  readonly folder: string;
  readonly count: number;
  readonly prefix: string;
  readonly accent: string;
}

const SCENES: readonly SceneConfig[] = [
  { folder: "/Scene 1", count: 81, prefix: "video.realesrgan_", accent: "185, 72%, 52%" },
  { folder: "/Scene 2", count: 81, prefix: "Scene 2_", accent: "210, 80%, 55%" },
  { folder: "/Scene 3", count: 81, prefix: "Scene 3_", accent: "160, 70%, 45%" },
  { folder: "/Scene 4", count: 82, prefix: "Scene 4_", accent: "30, 90%, 55%" },
  { folder: "/Scene 5", count: 82, prefix: "Scene 5_", accent: "270, 60%, 55%" },
] as const;

const TOTAL_FRAMES: number = SCENES.reduce((sum, s) => sum + s.count, 0);
const LERP_FACTOR = 0.12;
const LERP_THRESHOLD = 0.1;

// Dynamic virtualization based on device performance
const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
const PRELOAD_WINDOW = isMobile ? 30 : 60; // Half the RAM usage on mobile
const UNLOAD_BUFFER = 30;  // Extra buffer to prevent thrashing

// Pre-compute scene boundaries
const SCENE_BOUNDARIES: { start: number; end: number; accent: string }[] = [];
let _off = 1;
for (const s of SCENES) {
  SCENE_BOUNDARIES.push({ start: _off, end: _off + s.count - 1, accent: s.accent });
  _off += s.count;
}

function getFrameUrl(i: number): string {
  let r = i - 1;
  for (const s of SCENES) {
    if (r < s.count) return `${s.folder}/${s.prefix}${r.toString().padStart(3, "0")}.webp`;
    r -= s.count;
  }
  const last = SCENES[SCENES.length - 1];
  return `${last.folder}/${last.prefix}${(last.count - 1).toString().padStart(3, "0")}.webp`;
}

function getSceneAccent(frame: number): string {
  for (const b of SCENE_BOUNDARIES) {
    if (frame >= b.start && frame <= b.end) return b.accent;
  }
  return SCENE_BOUNDARIES[SCENE_BOUNDARIES.length - 1].accent;
}

export default function ScrollSequence(): JSX.Element {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>([]);

  const targetFrameRef = useRef<number>(1);
  const currentFrameRef = useRef<number>(1);
  const lastDrawnFrameRef = useRef<number>(-1);
  const lastAccentRef = useRef<string>("");
  const lastManagedFrameRef = useRef<number>(-1);

  const rafIdRef = useRef<number>(0);
  const isRunningRef = useRef<boolean>(false);

  const drawFrame = useCallback((frameIndex: number): void => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const clamped = Math.max(1, Math.min(TOTAL_FRAMES, Math.round(frameIndex)));

    // Find the best available frame (exact or nearest loaded)
    let drawIdx = clamped;
    const img = imagesRef.current[drawIdx];
    if (!img || !img.complete || img.naturalWidth === 0) {
      // Use last drawn frame as fallback
      if (lastDrawnFrameRef.current > 0) {
        drawIdx = lastDrawnFrameRef.current;
      } else {
        return;
      }
    }

    const source = imagesRef.current[drawIdx];
    if (!source || !source.complete || source.naturalWidth === 0) return;

    const cw = canvas.width;
    const ch = canvas.height;
    const iw = source.naturalWidth;
    const ih = source.naturalHeight;
    const scale = Math.max(cw / iw, ch / ih);
    const dw = (iw * scale) | 0;
    const dh = (ih * scale) | 0;
    const dx = ((cw - dw) >> 1);
    const dy = ((ch - dh) >> 1);

    ctx.drawImage(source, dx, dy, dw, dh);
    lastDrawnFrameRef.current = drawIdx;

    // // Scene accent lighting (cheap: only writes on scene change)
    const accent = getSceneAccent(clamped);
    if (accent !== lastAccentRef.current) {
      lastAccentRef.current = accent;
      document.documentElement.style.setProperty('--scene-accent', accent);
    }
  }, []);

  const manageMemory = useCallback((centerFrame: number) => {
    // Only run memory management if we moved enough frames to matter
    if (Math.abs(centerFrame - lastManagedFrameRef.current) < 5) return;
    lastManagedFrameRef.current = centerFrame;

    const start = Math.max(1, centerFrame - PRELOAD_WINDOW);
    const end = Math.min(TOTAL_FRAMES, centerFrame + PRELOAD_WINDOW);

    // Load newly in-range frames
    for (let i = start; i <= end; i++) {
        if (!imagesRef.current[i]) {
            const img = new Image();
            img.src = getFrameUrl(i);
            
            // Synchronously store the image so we don't trigger fetch loops
            imagesRef.current[i] = img;
            
            // Asynchronously decode off the main thread before attempting to draw
            img.decode()
              .then(() => {
                  // If we are parked on this exact frame, trigger an immediate draw once decoded
                  if (Math.round(currentFrameRef.current) === i) {
                      drawFrame(currentFrameRef.current);
                  }
              })
              .catch(() => {
                  // Safely ignore decode aborts when user scrolls fast
              });
        }
    }

    // Unload out-of-range frames to free RAM
    const unloadStart = Math.max(1, start - UNLOAD_BUFFER);
    const unloadEnd = Math.min(TOTAL_FRAMES, end + UNLOAD_BUFFER);

    for (let i = 1; i <= TOTAL_FRAMES; i++) {
        const outOfBounds = i < unloadStart || i > unloadEnd;
        if (outOfBounds && imagesRef.current[i]) {
            imagesRef.current[i]!.src = ""; // Clear src to help Garbage Collection
            imagesRef.current[i] = null;
        }
    }
  }, [drawFrame]);

  const tick = useCallback((): void => {
    const diff = targetFrameRef.current - currentFrameRef.current;

    if (Math.abs(diff) > LERP_THRESHOLD) {
      currentFrameRef.current += diff * LERP_FACTOR;
      
      const roundedFrame = Math.round(currentFrameRef.current);
      drawFrame(currentFrameRef.current);
      manageMemory(roundedFrame);
      
      rafIdRef.current = requestAnimationFrame(tick);
    } else {
      isRunningRef.current = false;
    }
  }, [drawFrame, manageMemory]);

  const startLoop = useCallback((): void => {
    if (!isRunningRef.current) {
      isRunningRef.current = true;
      rafIdRef.current = requestAnimationFrame(tick);
    }
  }, [tick]);

  const resizeCanvas = useCallback((): void => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    // DPR capped at 1.0 for maximum performance
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = w;
    canvas.height = h;
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    drawFrame(currentFrameRef.current);
  }, [drawFrame]);

  // Lenis Integration: Connect directly to the smooth scroll interpolation engine
  useLenis(({ scroll, limit }) => {
    if (limit <= 0) return;
    
    const progress = Math.min(1, Math.max(0, scroll / limit));
    targetFrameRef.current = 1 + progress * (TOTAL_FRAMES - 1);
    startLoop();
  });

  useEffect(() => {
    imagesRef.current = new Array(TOTAL_FRAMES + 1).fill(null);
    
    // Start initial loading
    manageMemory(1);
    resizeCanvas();
    
    window.addEventListener("resize", resizeCanvas, { passive: true });
    
    // Kickstart the loop once to draw initial frame
    startLoop();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(rafIdRef.current);
    };
  }, [resizeCanvas, manageMemory, startLoop]);

  return (
    <div className="fixed inset-0 z-[5] overflow-hidden bg-black select-none pointer-events-none">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-screen h-screen"
        style={{
          display: 'block',
          willChange: 'transform' // GPU Layer hint
        }}
      />
    </div>
  );
}
