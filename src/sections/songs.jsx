
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {
  Play,
  Music2,
  AudioWaveform,
  Pause,
  Disc3,
  Headphones,
  ExternalLink,
} from "lucide-react";

import { songs } from "../data/songs";
import "./songs.css";

export default function Songs() {
  const [activeSong, setActiveSong] = useState(songs[0] || null);
  const [playing, setPlaying] = useState(false);

  const playSong = (song) => {
    if (activeSong?.id === song.id) {
      setPlaying((previous) => !previous);
      return;
    }

    setActiveSong(song);
    setPlaying(true);
  };

  const openOnYouTube = () => {
    if (!activeSong?.id) return;

    window.open(
      `https://www.youtube.com/watch?v=${activeSong.id}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section
      className="songs-section section-padding"
      id="songs"
    >
      <div className="songs-container">

        {/* BACKGROUND ATMOSPHERE */}

        <div className="songs-orb songs-orb-one" />

        <div className="songs-orb songs-orb-two" />

        {/* SECTION HEADING */}

        <motion.div
          className="songs-heading"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <span className="songs-eyebrow">
            <Music2 size={16} />

            KING / MUSIC COLLECTION

            <span className="songs-eyebrow-dot" />
          </span>

          <h2>
            THE SOUND OF <span>KING</span>
          </h2>

          <p>
            Explore the music and audio releases associated
            with Shah Rukh Khan&apos;s KING.
          </p>

          <div className="songs-heading-bottom">
            <span>ORIGINAL SOUNDTRACK</span>

            <span>
              {String(songs.length).padStart(2, "0")} TRACKS
            </span>
          </div>
        </motion.div>

        {/* MUSIC PLAYER */}

        <motion.div
          className="music-player"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
        >

          {/* PLAYER SCREEN */}

          <div className="music-player-screen">

            <AnimatePresence mode="wait">
              {playing && activeSong?.id ? (
                <motion.iframe
                  key={activeSong.id}
                  className="music-iframe"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  src={`https://www.youtube.com/embed/${activeSong.id}?autoplay=1&rel=0`}
                  title={activeSong.title}
                  allow="autoplay; encrypted-media; picture-in-picture"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              ) : (
                <motion.div
                  key="music-placeholder"
                  className="music-placeholder"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >

                  {/* ANIMATED BACKGROUND */}

                  <div className="music-placeholder-glow" />

                  <div className="music-placeholder-ring ring-one" />

                  <div className="music-placeholder-ring ring-two" />

                  {/* DISC */}

                  <motion.div
                    className="music-icon"
                    animate={{
                      rotate: playing ? 360 : 0,
                    }}
                    transition={{
                      duration: 12,
                      repeat: playing ? Infinity : 0,
                      ease: "linear",
                    }}
                  >
                    <Disc3 size={43} strokeWidth={1.2} />
                  </motion.div>

                  <span className="music-screen-label">
                    THE KING SOUNDTRACK EXPERIENCE
                  </span>

                  <h3>
                    {activeSong?.title || "SELECT A TRACK"}
                  </h3>

                  <p>
                    Choose a track from the collection
                    to begin listening.
                  </p>

                  <motion.button
                    onClick={() => setPlaying(true)}
                    disabled={!activeSong?.id}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                  >
                    <Play size={17} fill="currentColor" />

                    PLAY TRACK
                  </motion.button>

                </motion.div>
              )}
            </AnimatePresence>

            {/* SCREEN CORNER DECORATION */}

            <div className="music-screen-corner corner-tl" />

            <div className="music-screen-corner corner-tr" />

            <div className="music-screen-corner corner-bl" />

            <div className="music-screen-corner corner-br" />

          </div>

          {/* PLAYER INFORMATION */}

          <div className="music-player-info">

            <div className="music-track-info">
              <span className="music-label">
                NOW SELECTED
              </span>

              <h3>
                {activeSong?.title || "No track selected"}
              </h3>

              <p>
                {activeSong?.subtitle ||
                  "KING MUSIC COLLECTION"}
              </p>
            </div>

            <div className="music-player-actions">

              {/* STATUS */}

              <div className="music-status">
                <span
                  className={
                    playing
                      ? "playing-dot active"
                      : "playing-dot"
                  }
                />

                {playing ? "PLAYING" : "READY"}
              </div>

              {/* PLAY / PAUSE */}

              <motion.button
                className="music-toggle-btn"
                onClick={() =>
                  setPlaying((previous) => !previous)
                }
                disabled={!activeSong?.id}
                aria-label={
                  playing ? "Stop track" : "Play track"
                }
                title={playing ? "Stop track" : "Play track"}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
              >
                {playing ? (
                  <Pause size={17} />
                ) : (
                  <Play size={17} fill="currentColor" />
                )}
              </motion.button>

              {/* YOUTUBE */}

              <motion.button
                className="music-youtube-btn"
                onClick={openOnYouTube}
                disabled={!activeSong?.id}
                aria-label="Open selected track on YouTube"
                title="Open on YouTube"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
              >
                <ExternalLink size={17} />
              </motion.button>

            </div>
          </div>

          {/* PLAYLIST */}

          <div className="music-playlist">

            {/* PLAYLIST HEADING */}

            <div className="playlist-heading">
              <div>
                <Headphones size={17} />

                <h3>TRACKLIST</h3>
              </div>

              <span>
                {String(songs.length).padStart(2, "0")} TRACKS
              </span>
            </div>

            {/* SONGS */}

            {songs.length > 0 ? (
              <div className="playlist-tracks">
                {songs.map((song, index) => {
                  const isSelected =
                    activeSong?.id === song.id;

                  return (
                    <motion.button
                      className={`track-item ${
                        isSelected ? "selected" : ""
                      }`}
                      key={song.id}
                      onClick={() => playSong(song)}
                      aria-label={`Play ${song.title}`}
                      aria-pressed={isSelected}
                      whileTap={{ scale: 0.99 }}
                    >

                      {/* NUMBER */}

                      <span className="track-number">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      {/* TRACK INFO */}

                      <span className="track-details">
                        <strong>{song.title}</strong>

                        <small>{song.type}</small>
                      </span>

                      {/* PLAY ICON */}

                      <span className="track-play">
                        {isSelected && playing ? (
                          <AudioWaveform size={19} />
                        ) : (
                          <Play size={17} />
                        )}
                      </span>

                      {/* ACTIVE INDICATOR */}

                      {isSelected && (
                        <motion.span
                          className="track-active-line"
                          layoutId="active-track-line"
                        />
                      )}

                    </motion.button>
                  );
                })}
              </div>
            ) : (
              <div className="playlist-empty">
                <Music2 size={22} />

                <p>No tracks are available yet.</p>
              </div>
            )}

          </div>

          {/* PLAYER FOOTER */}

          <div className="music-player-footer">
            <Music2 size={15} />

            <span>LISTEN TO THE KING COLLECTION</span>

            <span className="music-footer-line" />

            <span className="music-footer-tag">
              KING / 2026
            </span>
          </div>

        </motion.div>

        {/* BOTTOM DECORATION */}

        <motion.div
          className="songs-bottom-note"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <span className="songs-bottom-line" />

          <span>
            MUSIC / EMOTION / CINEMA
          </span>

          <span className="songs-bottom-line" />
        </motion.div>

      </div>
    </section>
  );
}
