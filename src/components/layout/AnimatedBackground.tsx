import { useMemo } from "react";

interface Particle {
  id: number;
  left: string;
  size: number;
  duration: number;
  delay: number;
}

/**
 * The ambient backdrop of the entire app: two very slow, oversized
 * radial-gradient blobs drifting behind a field of near-invisible
 * particles. Movement is intentionally almost imperceptible — the goal
 * is a background that feels alive on a subconscious level, not one
 * that draws the eye.
 */
export function AnimatedBackground() {
  const particles = useMemo<Particle[]>(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        size: 1 + Math.random() * 2,
        duration: 14 + Math.random() * 18,
        delay: Math.random() * 20,
      })),
    []
  );

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background">
      {/* Aurora blob 1 — blue, top-left origin */}
      <div
        className="absolute -left-1/4 -top-1/3 h-[70vh] w-[70vh] rounded-full opacity-40 animate-aurora-drift"
        style={{
          background:
            "radial-gradient(circle at center, rgba(45,140,255,0.18) 0%, rgba(45,140,255,0.05) 45%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />
      {/* Aurora blob 2 — cooler, bottom-right origin, slower */}
      <div
        className="absolute -right-1/4 -bottom-1/3 h-[75vh] w-[75vh] rounded-full opacity-30 animate-aurora-drift-slow"
        style={{
          background:
            "radial-gradient(circle at center, rgba(73,162,255,0.14) 0%, rgba(0,209,125,0.04) 50%, transparent 70%)",
          filter: "blur(70px)",
        }}
      />

      {/* Fine noise-like particle field */}
      {particles.map((p) => (
        <span
          key={p.id}
          className="absolute bottom-0 rounded-full bg-white animate-particle-float"
          style={{
            left: p.left,
            width: p.size,
            height: p.size,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            opacity: 0.5,
          }}
        />
      ))}

      {/* Base vignette to keep edges near-black, matching the token background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,transparent_0%,#09090B_85%)]" />
    </div>
  );
}
