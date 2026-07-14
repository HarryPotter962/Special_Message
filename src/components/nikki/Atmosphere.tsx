import { useEffect, useMemo, useState } from "react";

type Star = { id: number; x: number; y: number; size: number; delay: number };
type Particle = { id: number; x: number; size: number; duration: number; delay: number; color: string };
type Firefly = { id: number; x: number; y: number; delay: number };

export function NightSky({ shootingStars = true }: { shootingStars?: boolean }) {
  const stars: Star[] = useMemo(
    () =>
      Array.from({ length: 80 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 2 + 0.5,
        delay: Math.random() * 4,
      })),
    []
  );
  const particles: Particle[] = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        size: Math.random() * 3 + 1.5,
        duration: 18 + Math.random() * 24,
        delay: Math.random() * 15,
        color: Math.random() > 0.5 ? "oklch(0.75 0.20 340 / 60%)" : "oklch(0.75 0.18 300 / 60%)",
      })),
    []
  );
  const fireflies: Firefly[] = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: 40 + Math.random() * 55,
        delay: Math.random() * 6,
      })),
    []
  );

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{ contain: "strict" }}
    >
      {/* Glow blobs */}
      <div className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full opacity-30 blur-3xl"
           style={{ background: "radial-gradient(circle, oklch(0.68 0.20 310) 0%, transparent 70%)" }} />
      <div className="absolute -bottom-40 -right-40 h-[600px] w-[600px] rounded-full opacity-25 blur-3xl"
           style={{ background: "radial-gradient(circle, oklch(0.72 0.22 350) 0%, transparent 70%)" }} />

      {/* Stars */}
      {stars.map((s) => (
        <span
          key={s.id}
          className="absolute animate-twinkle rounded-full bg-white"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            animationDelay: `${s.delay}s`,
            boxShadow: `0 0 ${s.size * 3}px oklch(1 0 0 / 60%)`,
          }}
        />
      ))}

      {/* Floating particles */}
      {particles.map((p) => (
        <span
          key={p.id}
          className="absolute animate-float-up rounded-full blur-[1px]"
          style={{
            left: `${p.x}%`,
            bottom: `-10vh`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            background: p.color,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            boxShadow: `0 0 10px ${p.color}`,
          }}
        />
      ))}

      {/* Fireflies */}
      {fireflies.map((f) => (
        <span
          key={f.id}
          className="absolute animate-firefly rounded-full"
          style={{
            left: `${f.x}%`,
            top: `${f.y}%`,
            width: "4px",
            height: "4px",
            background: "oklch(0.90 0.15 90)",
            boxShadow: "0 0 12px oklch(0.90 0.15 90 / 80%), 0 0 24px oklch(0.90 0.15 90 / 40%)",
            animationDelay: `${f.delay}s`,
          }}
        />
      ))}

      {/* Shooting stars */}
      {shootingStars && <ShootingStars />}
    </div>
  );
}

function ShootingStars() {
  const [stars, setStars] = useState<{ id: number; top: number; left: number }[]>([]);
  useEffect(() => {
    const t = setInterval(() => {
      setStars((prev) => [
        ...prev.slice(-3),
        { id: Date.now(), top: Math.random() * 40, left: 60 + Math.random() * 40 },
      ]);
    }, 6000);
    return () => clearInterval(t);
  }, []);
  return (
    <>
      {stars.map((s) => (
        <span
          key={s.id}
          className="animate-shooting-star absolute"
          style={{ top: `${s.top}%`, left: `${s.left}%` }}
        >
          <span
            className="block h-[2px] w-[120px] rounded-full"
            style={{
              background: "linear-gradient(90deg, transparent, oklch(1 0 0 / 90%), transparent)",
              boxShadow: "0 0 10px oklch(1 0 0 / 80%)",
            }}
          />
        </span>
      ))}
    </>
  );
}

export function CursorSparkles() {
  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const handler = (e: MouseEvent) => {
      const el = document.createElement("span");
      el.className = "pointer-events-none fixed z-[9999] rounded-full";
      const size = 4 + Math.random() * 4;
      el.style.width = `${size}px`;
      el.style.height = `${size}px`;
      el.style.left = `${e.clientX}px`;
      el.style.top = `${e.clientY}px`;
      el.style.background = Math.random() > 0.5 ? "oklch(0.85 0.18 340)" : "oklch(0.85 0.15 300)";
      el.style.boxShadow = "0 0 10px currentColor";
      el.style.transition = "transform 700ms ease, opacity 700ms ease";
      el.style.transform = "translate(-50%, -50%) scale(1)";
      document.body.appendChild(el);
      requestAnimationFrame(() => {
        el.style.transform = `translate(-50%, -50%) translate(${(Math.random() - 0.5) * 40}px, ${20 + Math.random() * 30}px) scale(0)`;
        el.style.opacity = "0";
      });
      setTimeout(() => el.remove(), 800);
    };
    let last = 0;
    const throttled = (e: MouseEvent) => {
      const now = Date.now();
      if (now - last < 60) return;
      last = now;
      handler(e);
    };
    window.addEventListener("mousemove", throttled);
    return () => window.removeEventListener("mousemove", throttled);
  }, []);
  return null;
}
