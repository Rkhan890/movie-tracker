
import { useEffect, useRef, useState } from "react";
import {
  Volume2,
  VolumeX,
  Music2,
} from "lucide-react";

import "./BackgroundMusic.css";

function BackgroundMusic() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) return;

    audio.volume = 0.35;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    const handleEnded = () => setIsPlaying(false);

    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);
    audio.addEventListener("ended", handleEnded);

    const tryPlay = async () => {
      try {
        await audio.play();
      } catch {
        setIsPlaying(false);
      }
    };

    // Attempt autoplay
    tryPlay();

    // Browser autoplay fallback
    const startOnInteraction = () => {
      if (audio.paused) {
        tryPlay();
      }

      window.removeEventListener(
        "pointerdown",
        startOnInteraction
      );

      window.removeEventListener(
        "keydown",
        startOnInteraction
      );

      window.removeEventListener(
        "touchstart",
        startOnInteraction
      );
    };

    window.addEventListener(
      "pointerdown",
      startOnInteraction,
      { once: true }
    );

    window.addEventListener(
      "keydown",
      startOnInteraction,
      { once: true }
    );

    window.addEventListener(
      "touchstart",
      startOnInteraction,
      { once: true, passive: true }
    );

    return () => {
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
      audio.removeEventListener("ended", handleEnded);

      window.removeEventListener(
        "pointerdown",
        startOnInteraction
      );

      window.removeEventListener(
        "keydown",
        startOnInteraction
      );

      window.removeEventListener(
        "touchstart",
        startOnInteraction
      );
    };
  }, []);

  const toggleMusic = async () => {
    const audio = audioRef.current;

    if (!audio) return;

    if (!audio.paused) {
      audio.pause();
      return;
    }

    try {
      await audio.play();
    } catch {
      setIsPlaying(false);
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src="/audio/king-bgm.mp3"
        loop
        preload="metadata"
      />

      <button
        type="button"
        className={`bgm-button ${
          isPlaying ? "playing" : ""
        }`}
        onClick={toggleMusic}
        aria-label={
          isPlaying
            ? "Turn background music off"
            : "Turn background music on"
        }
        aria-pressed={isPlaying}
        title={
          isPlaying
            ? "Turn music off"
            : "Play KING background music"
        }
      >
        {/* OUTER RING */}

        <span className="bgm-ring" />

        {/* ICON */}

        <span className="bgm-icon">
          {isPlaying ? (
            <Volume2 size={19} strokeWidth={1.7} />
          ) : (
            <VolumeX size={19} strokeWidth={1.7} />
          )}
        </span>

        {/* LABEL */}

        <span className="bgm-label">
          {isPlaying ? "SOUND ON" : "SOUND OFF"}
        </span>

        {/* MUSIC INDICATOR */}

        <span className="bgm-equalizer">
          <span />
          <span />
          <span />
          <span />
        </span>

        {/* MUSIC SYMBOL */}

        <Music2
          size={13}
          className="bgm-music-symbol"
        />

      </button>
    </>
  );
}

export default BackgroundMusic;
