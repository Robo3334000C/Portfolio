/**
 * PreloadScreen — Minimalist premium loading overlay.
 * Shows a slim progress bar and percentage while frames load.
 * Fades out smoothly once all frames are ready.
 */

import { useState, useEffect } from "react";

interface PreloadScreenProps {
  loaded: number;
  total: number;
}

export default function PreloadScreen({ loaded, total }: PreloadScreenProps) {
  const [visible, setVisible] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  const pct = total > 0 ? Math.round((loaded / total) * 100) : 0;

  useEffect(() => {
    if (loaded >= total && total > 0) {
      // Start fade-out after a brief moment
      const t1 = setTimeout(() => setFadeOut(true), 300);
      // Remove from DOM after fade completes
      const t2 = setTimeout(() => setVisible(false), 1200);
      return () => { clearTimeout(t1); clearTimeout(t2); };
    }
  }, [loaded, total]);

  if (!visible) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "#0a0a0f",
        transition: "opacity 0.8s ease-out",
        opacity: fadeOut ? 0 : 1,
        pointerEvents: fadeOut ? "none" : "all",
      }}
    >
      {/* Glowing title */}
      <h1
        style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontSize: "1.5rem",
          fontWeight: 700,
          letterSpacing: "0.2em",
          color: "hsl(185, 72%, 52%)",
          textShadow: "0 0 30px hsla(185, 72%, 52%, 0.4)",
          marginBottom: "2.5rem",
          textTransform: "uppercase",
        }}
      >
        Loading Experience
      </h1>

      {/* Slim progress bar */}
      <div
        style={{
          width: "min(320px, 70vw)",
          height: 3,
          borderRadius: 2,
          background: "hsl(220, 16%, 18%)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${pct}%`,
            height: "100%",
            borderRadius: 2,
            background: "linear-gradient(90deg, hsl(185, 72%, 52%), hsl(200, 80%, 60%))",
            boxShadow: "0 0 12px hsla(185, 72%, 52%, 0.5)",
            transition: "width 0.15s linear",
          }}
        />
      </div>

      {/* Percentage text */}
      <span
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: "0.75rem",
          color: "hsl(215, 12%, 55%)",
          marginTop: "1rem",
          letterSpacing: "0.15em",
        }}
      >
        {pct}%
      </span>
    </div>
  );
}
