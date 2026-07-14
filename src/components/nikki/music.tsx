import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* ─────────────────────────────────────────
   Hook — manages the HTML5 Audio element
───────────────────────────────────────── */
export function useSongPlayer(src: string = "/Song.mp3") {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const audio = new Audio(src);
    audio.loop = true;
    audio.volume = 0.6;
    audio.preload = "auto";
    audioRef.current = audio;

    const onCanPlay = () => setReady(true);
    const onError = (e: Event) => {
      console.error("Audio load error:", e, "src:", src);
      // Still mark as ready so button is clickable
      setReady(true);
    };

    audio.addEventListener("canplaythrough", onCanPlay);
    audio.addEventListener("error", onError);
    // Also trigger ready if metadata loaded
    audio.addEventListener("loadedmetadata", () => setReady(true));

    return () => {
      audio.removeEventListener("canplaythrough", onCanPlay);
      audio.removeEventListener("error", onError);
      audio.pause();
      audio.src = "";
    };
  }, [src]);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => setPlaying(true))
          .catch((err) => {
            console.warn("Autoplay blocked or error:", err);
            setPlaying(false);
          });
      }
    }
  };

  return { playing, ready, toggle };
}

/* ─────────────────────────────────────────
   Floating Music Button — top right corner
───────────────────────────────────────── */
export function MusicButton({ playing, ready, onToggle }: {
  playing: boolean;
  ready: boolean;
  onToggle: () => void;
}) {
  return (
    <motion.div
      className="fixed right-5 top-5 z-50"
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <button
        onClick={onToggle}
        title={playing ? "Pause music" : "Play music"}
        aria-label={playing ? "Pause music" : "Play music"}
        className="relative flex h-14 w-14 items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        style={{
          background: "linear-gradient(135deg, oklch(0.72 0.22 350), oklch(0.60 0.20 310))",
          boxShadow: playing
            ? "0 0 0 4px oklch(0.72 0.22 350 / 35%), 0 8px 32px oklch(0.72 0.22 350 / 50%)"
            : "0 4px 20px oklch(0 0 0 / 40%)",
          transition: "box-shadow 0.4s ease",
        }}
      >
        {/* Spinning vinyl ring when playing */}
        {playing && (
          <motion.span
            className="absolute inset-0 rounded-full"
            style={{
              border: "2px solid oklch(1 0 0 / 30%)",
              borderTopColor: "oklch(1 0 0 / 80%)",
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          />
        )}

        {/* Pulse ring */}
        <AnimatePresence>
          {playing && (
            <motion.span
              key="pulse"
              className="absolute inset-0 rounded-full"
              style={{ background: "oklch(0.72 0.22 350 / 40%)" }}
              initial={{ scale: 1, opacity: 0.6 }}
              animate={{ scale: 1.9, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.4, repeat: Infinity, ease: "easeOut" }}
            />
          )}
        </AnimatePresence>

        {/* Icon */}
        <span className="relative z-10 text-2xl select-none">
          {playing ? "♪" : "♫"}
        </span>
      </button>

      {/* Tooltip */}
      <AnimatePresence>
        {!ready && (
          <motion.span
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="absolute right-0 top-16 whitespace-nowrap rounded-xl bg-black/70 px-3 py-1 text-xs text-white backdrop-blur-sm"
          >
            Loading song...
          </motion.span>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
